import { desc, eq } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { clients, clientServices, clientPayments } from '../../../db/schema.js';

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
  const allPayments = await db.select().from(clientPayments).orderBy(desc(clientPayments.paidAt));

  return new Response(JSON.stringify({ clients: allClients, services: allServices, payments: allPayments }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const body = await request.json();
    const db = getDb();

    if (body.action === 'register_payment') {
      const { serviceId, amountSoles, reference } = body;
      if (!serviceId || !amountSoles) {
        return new Response(JSON.stringify({ error: 'Servicio y monto son obligatorios.' }), { status: 400 });
      }
      const [svc] = await db.select().from(clientServices).where(eq(clientServices.id, Number(serviceId))).limit(1);
      if (!svc) {
        return new Response(JSON.stringify({ error: 'Servicio no encontrado.' }), { status: 404 });
      }

      const amountCents = Math.round(Number(amountSoles) * 100);
      const [payment] = await db
        .insert(clientPayments)
        .values({
          clientId: svc.clientId,
          serviceId: svc.id,
          amountCents,
          currency: svc.currency || 'PEN',
          culqiChargeId: (reference || 'PAGO-MANUAL').trim(),
          status: 'paid',
        })
        .returning();

      const baseDate = svc.nextRenewalDate ? new Date(svc.nextRenewalDate) : new Date();
      const nextDate = new Date(baseDate.getTime());
      if (svc.planType === 'Anual') {
        nextDate.setFullYear(nextDate.getFullYear() + 1);
      } else if (svc.planType === 'Mensual') {
        nextDate.setMonth(nextDate.getMonth() + 1);
      }

      await db
        .update(clientServices)
        .set({ status: 'active', nextRenewalDate: nextDate })
        .where(eq(clientServices.id, svc.id));

      return new Response(JSON.stringify({ ok: true, payment }), { status: 200 });
    }

    const { email, clientName, documentNumber, serviceName, planType, amountSoles, nextRenewalDate, status } = body;
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !serviceName || !amountSoles) {
      return new Response(JSON.stringify({ error: 'Correo, nombre del servicio y monto son obligatorios.' }), { status: 400 });
    }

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

export async function PATCH({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const { serviceId, status, autoRenew, nextRenewalDate } = await request.json();
    if (!serviceId) {
      return new Response(JSON.stringify({ error: 'serviceId requerido' }), { status: 400 });
    }

    const db = getDb();
    const [updated] = await db
      .update(clientServices)
      .set({
        ...(status !== undefined ? { status } : {}),
        ...(autoRenew !== undefined ? { autoRenew: Boolean(autoRenew) } : {}),
        ...(nextRenewalDate !== undefined ? { nextRenewalDate: new Date(nextRenewalDate) } : {}),
      })
      .where(eq(clientServices.id, Number(serviceId)))
      .returning();

    return new Response(JSON.stringify({ ok: true, service: updated }), { status: 200 });
  } catch (err) {
    console.error('Admin Portal PATCH Error:', err);
    return new Response(JSON.stringify({ error: 'Error al actualizar servicio' }), { status: 500 });
  }
}
