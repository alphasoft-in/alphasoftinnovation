import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { and, desc, eq, gt } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { clients, clientOtps } from '../../../db/schema.js';

export const prerender = false;

const SESSION_SECRET = process.env.PORTAL_SESSION_SECRET || process.env.ADMIN_SECRET || 'alphasoft-portal-secret-key';

export function signSession(clientId, email) {
  const payload = Buffer.from(JSON.stringify({ clientId, email, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySession(cookieHeader) {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/portal_session=([^;]+)/);
  if (!match) return null;
  const [payload, sig] = match[1].split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export async function POST({ request }) {
  try {
    const body = await request.json();
    const { action, email, code } = body;
    const db = getDb();
    if (!db) {
      return new Response(JSON.stringify({ error: 'Base de datos no disponible' }), { status: 500 });
    }

    if (action === 'logout') {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
          'Set-Cookie': 'portal_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0',
          'Content-Type': 'application/json',
        },
      });
    }

    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return new Response(JSON.stringify({ error: 'Ingresa un correo electrónico válido.' }), { status: 400 });
    }

    if (action === 'send_otp') {
      let [client] = await db.select().from(clients).where(eq(clients.email, cleanEmail)).limit(1);
      if (!client) {
        const defaultName = cleanEmail.split('@')[0];
        const [inserted] = await db
          .insert(clients)
          .values({ name: defaultName, email: cleanEmail })
          .returning();
        client = inserted;
      }

      const otpCode = String(crypto.randomInt(100000, 999999));
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos

      await db.insert(clientOtps).values({
        email: cleanEmail,
        code: otpCode,
        expiresAt,
        used: false,
      });

      const smtpUser = process.env.SMTP_USER || 'hola@alphasoftinnovation.com';
      const smtpPass = process.env.SMTP_PASS;
      if (smtpPass) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.zoho.com',
          port: Number(process.env.SMTP_PORT || 465),
          secure: true,
          auth: { user: smtpUser, pass: smtpPass },
        });

        await transporter.sendMail({
          from: `"AlphaSoft Innovation" <${smtpUser}>`,
          to: cleanEmail,
          subject: `Tu código de acceso al Portal: ${otpCode}`,
          html: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #E4E4E7; border-radius: 12px;">
              <h2 style="color: #111113; margin-top: 0;">Código de Acceso</h2>
              <p style="color: #52525B; font-size: 14px;">Hola <strong>${client.name}</strong>, usa este código para ingresar al Portal de Clientes de AlphaSoft Innovation:</p>
              <div style="font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #EA580C; background: #F7F6F2; padding: 16px; text-align: center; border-radius: 8px; margin: 20px 0;">
                ${otpCode}
              </div>
              <p style="color: #71717A; font-size: 12px;">Este código expira en 10 minutos. Si no solicitaste este acceso, puedes ignorar este correo.</p>
            </div>
          `,
        });
      }

      return new Response(JSON.stringify({ ok: true, message: 'Código enviado a tu correo.' }), { status: 200 });
    }

    if (action === 'verify_otp') {
      const cleanCode = (code || '').trim();
      if (!cleanCode) {
        return new Response(JSON.stringify({ error: 'Ingresa el código de 6 dígitos.' }), { status: 400 });
      }

      const [otp] = await db
        .select()
        .from(clientOtps)
        .where(
          and(
            eq(clientOtps.email, cleanEmail),
            eq(clientOtps.code, cleanCode),
            eq(clientOtps.used, false),
            gt(clientOtps.expiresAt, new Date())
          )
        )
        .orderBy(desc(clientOtps.createdAt))
        .limit(1);

      if (!otp) {
        return new Response(JSON.stringify({ error: 'Código inválido o expirado.' }), { status: 401 });
      }

      await db.update(clientOtps).set({ used: true }).where(eq(clientOtps.id, otp.id));

      const [client] = await db.select().from(clients).where(eq(clients.email, cleanEmail)).limit(1);
      if (!client) {
        return new Response(JSON.stringify({ error: 'Cliente no encontrado.' }), { status: 404 });
      }

      const token = signSession(client.id, client.email);
      return new Response(JSON.stringify({ ok: true, client: { id: client.id, name: client.name, email: client.email } }), {
        status: 200,
        headers: {
          'Set-Cookie': `portal_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`,
          'Content-Type': 'application/json',
        },
      });
    }

    return new Response(JSON.stringify({ error: 'Acción no válida' }), { status: 400 });
  } catch (err) {
    console.error('Portal Auth Error:', err);
    return new Response(JSON.stringify({ error: 'Error interno de autenticación' }), { status: 500 });
  }
}
