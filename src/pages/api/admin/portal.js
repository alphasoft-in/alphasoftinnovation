import { desc, eq } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { clients, clientServices } from '../../../db/schema.js';

export const prerender = false;

function isAuthorized(request) {
  const authHeader = request.headers.get('authorization') || '';
  return authHeader.startsWith('Bearer ') && authHeader.slice(7).trim().length > 10;
}

export async function GET({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return new Response(JSON.stringify({ error: 'Base de datos no disponible' }), { status: 500 });
  }

  const allClients = await db.select().from(clients).orderBy(desc(clients.createdAt));
  const allServices = await db.select().from(clientServices).orderBy(desc(clientServices.createdAt));

  return new Response(JSON.stringify({ clients: allClients, services: allServices }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const { email, clientName, documentNumber, serviceName, planType, amountSoles, nextRenewalDate, status } = await request.json();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !serviceName || !amountSoles) {
      return new Response(JSON.stringify({ error: 'Correo, nombre del servicio y monto son obligatorios.' }), { status: 400 });
    }

    const db = getDb();
    let [client] = await db.select().from(clients).where(eq(clients.email, cleanEmail)).limit(1);
    if (!client) {
      const [inserted] = await db
        .insert(clients)
        .values({
          name: (clientName || cleanEmail.split('@')[0]).trim(),
          email: cleanEmail,
          ruc: (documentNumber || '').trim() || null,
        })
        .returning();
      client = inserted;
    } else if (documentNumber && !client.ruc) {
      await db.update(clients).set({ ruc: documentNumber.trim() }).where(eq(clients.id, client.id));
    }

    const amountCents = Math.round(Number(amountSoles) * 100);
    const renewal = nextRenewalDate ? new Date(nextRenewalDate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const [created] = await db
      .insert(clientServices)
      .values({
        clientId: client.id,
        serviceName: serviceName.trim(),
        planType: planType || 'Mensual',
        amountCents,
        currency: 'PEN',
        status: status || 'active',
        nextRenewalDate: renewal,
        autoRenew: false,
      })
      .returning();

    return new Response(JSON.stringify({ ok: true, client, service: created }), { status: 200 });
  } catch (err) {
    console.error('Admin Portal POST Error:', err);
    return new Response(JSON.stringify({ error: 'Error al asignar servicio' }), { status: 500 });
  }
}
