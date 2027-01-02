import { desc, eq, sql } from 'drizzle-orm';
import { getDb } from '../../../db/index.js';
import { catalogItems } from '../../../db/schema.js';

export const prerender = false;

async function ensureCatalogTable(db) {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS catalog_items (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Software',
      description TEXT,
      default_plan VARCHAR(50) NOT NULL DEFAULT 'Mensual',
      default_price_cents INTEGER NOT NULL,
      active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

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

  try {
    await ensureCatalogTable(db);
    const items = await db.select().from(catalogItems).orderBy(desc(catalogItems.createdAt));
    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Catalog GET Error:', err);
    return new Response(JSON.stringify({ items: [], error: 'Error cargando catálogo' }), { status: 200 });
  }
}

export async function POST({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const { name, category, description, defaultPlan, defaultPriceSoles } = await request.json();
    if (!name || defaultPriceSoles === undefined || defaultPriceSoles === '') {
      return new Response(JSON.stringify({ error: 'Nombre y precio son obligatorios.' }), { status: 400 });
    }

    const db = getDb();
    await ensureCatalogTable(db);
    const [created] = await db
      .insert(catalogItems)
      .values({
        name: name.trim(),
        category: (category || 'Software').trim(),
        description: (description || '').trim() || null,
        defaultPlan: defaultPlan || 'Mensual',
        defaultPriceCents: Math.round(Number(defaultPriceSoles) * 100),
        active: true,
      })
      .returning();

    return new Response(JSON.stringify({ ok: true, item: created }), { status: 200 });
  } catch (err) {
    console.error('Catalog POST Error:', err);
    return new Response(JSON.stringify({ error: 'Error al crear producto/servicio' }), { status: 500 });
  }
}

export async function PUT({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const { id, name, category, description, defaultPlan, defaultPriceSoles, active } = await request.json();
    if (!id) {
      return new Response(JSON.stringify({ error: 'ID requerido' }), { status: 400 });
    }

    const db = getDb();
    const [updated] = await db
      .update(catalogItems)
      .set({
        ...(name !== undefined ? { name: name.trim() } : {}),
        ...(category !== undefined ? { category: category.trim() } : {}),
        ...(description !== undefined ? { description: description.trim() || null } : {}),
        ...(defaultPlan !== undefined ? { defaultPlan } : {}),
        ...(defaultPriceSoles !== undefined ? { defaultPriceCents: Math.round(Number(defaultPriceSoles) * 100) } : {}),
        ...(active !== undefined ? { active: Boolean(active) } : {}),
      })
      .where(eq(catalogItems.id, Number(id)))
      .returning();

    return new Response(JSON.stringify({ ok: true, item: updated }), { status: 200 });
  } catch (err) {
    console.error('Catalog PUT Error:', err);
    return new Response(JSON.stringify({ error: 'Error al actualizar producto/servicio' }), { status: 500 });
  }
}

export async function DELETE({ request }) {
  if (!isAuthorized(request)) {
    return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (!id) {
      return new Response(JSON.stringify({ error: 'ID requerido' }), { status: 400 });
    }

    const db = getDb();
    await db.delete(catalogItems).where(eq(catalogItems.id, Number(id)));
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error('Catalog DELETE Error:', err);
    return new Response(JSON.stringify({ error: 'Error al eliminar producto/servicio' }), { status: 500 });
  }
}
