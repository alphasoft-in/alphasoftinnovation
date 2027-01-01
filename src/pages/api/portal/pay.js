import { and, eq } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { clients, clientServices, clientPayments } from '../../../db/schema.js';
import { verifySession } from './auth.js';

export const prerender = false;

export async function POST({ request }) {
  const session = verifySession(request.headers.get('cookie'));
  if (!session) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const { serviceId, token } = await request.json();
    if (!serviceId || !token) {
      return new Response(JSON.stringify({ error: 'Faltan datos del pago (serviceId o token Culqi).' }), { status: 400 });
    }

    const culqiSecretKey = process.env.CULQI_SECRET_KEY;
    if (!culqiSecretKey) {
      return new Response(
        JSON.stringify({ error: 'Pasarela Culqi pendiente de configuración (CULQI_SECRET_KEY).' }),
        { status: 503 }
      );
    }

    const db = getDb();
    const [client] = await db.select().from(clients).where(eq(clients.id, session.clientId)).limit(1);
    const [service] = await db
      .select()
      .from(clientServices)
      .where(and(eq(clientServices.id, Number(serviceId)), eq(clientServices.clientId, session.clientId)))
      .limit(1);

    if (!client || !service) {
      return new Response(JSON.stringify({ error: 'Servicio o cliente no encontrado.' }), { status: 404 });
    }

    const culqiRes = await fetch('https://api.culqi.com/v2/charges', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${culqiSecretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: service.amountCents,
        currency_code: service.currency || 'PEN',
        email: client.email,
        source_id: token,
        description: `Renovación ${service.serviceName} (${service.planType})`,
      }),
    });

    const culqiData = await culqiRes.json();
    if (!culqiRes.ok) {
      return new Response(
        JSON.stringify({ error: culqiData.user_message || culqiData.merchant_message || 'No se pudo procesar el cobro en Culqi.' }),
        { status: 402 }
      );
    }

    // Registrar pago
    await db.insert(clientPayments).values({
      clientId: client.id,
      serviceId: service.id,
      amountCents: service.amountCents,
      currency: service.currency || 'PEN',
      culqiChargeId: culqiData.id || null,
      status: 'paid',
    });

    // Avanzar próxima fecha de renovación
    const nextDate = new Date(service.nextRenewalDate || Date.now());
    if ((service.planType || '').toLowerCase().includes('anual')) {
      nextDate.setFullYear(nextDate.getFullYear() + 1);
    } else {
      nextDate.setMonth(nextDate.getMonth() + 1);
    }

    await db
      .update(clientServices)
      .set({ status: 'active', nextRenewalDate: nextDate })
      .where(eq(clientServices.id, service.id));

    return new Response(JSON.stringify({ ok: true, chargeId: culqiData.id, nextRenewalDate: nextDate }), { status: 200 });
  } catch (err) {
    console.error('Culqi Pay Error:', err);
    return new Response(JSON.stringify({ error: 'Error procesando el pago' }), { status: 500 });
  }
}
