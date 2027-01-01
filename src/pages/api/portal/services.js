import { and, desc, eq } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { clients, clientServices, clientPayments } from '../../../db/schema.js';
import { verifySession } from './auth.js';

export const prerender = false;

export async function GET({ request }) {
  const session = verifySession(request.headers.get('cookie'));
  if (!session) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return new Response(JSON.stringify({ error: 'Base de datos no disponible' }), { status: 500 });
  }

  const [client] = await db.select().from(clients).where(eq(clients.id, session.clientId)).limit(1);
  if (!client) {
    return new Response(JSON.stringify({ error: 'Cliente no encontrado' }), { status: 404 });
  }

  const services = await db
    .select()
    .from(clientServices)
    .where(eq(clientServices.clientId, client.id))
    .orderBy(desc(clientServices.createdAt));

  const payments = await db
    .select()
    .from(clientPayments)
    .where(eq(clientPayments.clientId, client.id))
    .orderBy(desc(clientPayments.paidAt));

  return new Response(
    JSON.stringify({
      client: { id: client.id, name: client.name, email: client.email, ruc: client.ruc },
      services,
      payments,
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}

export async function PATCH({ request }) {
  const session = verifySession(request.headers.get('cookie'));
  if (!session) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  const db = getDb();
  const body = await request.json();
  const { serviceId, autoRenew } = body;

  if (!serviceId || typeof autoRenew !== 'boolean') {
    return new Response(JSON.stringify({ error: 'Parámetros inválidos' }), { status: 400 });
  }

  await db
    .update(clientServices)
    .set({ autoRenew })
    .where(and(eq(clientServices.id, Number(serviceId)), eq(clientServices.clientId, session.clientId)));

  return new Response(JSON.stringify({ ok: true, autoRenew }), { status: 200 });
}
