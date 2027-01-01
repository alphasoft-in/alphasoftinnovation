export const prerender = false;

export async function GET({ url }) {
  const doc = (url.searchParams.get('doc') || '').trim();
  if (!/^\d{8}$|^\d{11}$/.test(doc)) {
    return new Response(JSON.stringify({ error: 'Ingresa un DNI (8 dígitos) o RUC (11 dígitos).' }), { status: 400 });
  }

  const token = process.env.APIS_NET_PE_TOKEN || '';
  const isDni = doc.length === 8;
  const endpoint = isDni
    ? `https://api.apis.net.pe/v2/reniec/dni?numero=${doc}`
    : `https://api.apis.net.pe/v2/sunat/ruc?numero=${doc}`;

  try {
    const headers = { Accept: 'application/json' };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(endpoint, { headers });
    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: 'No se pudo consultar RENIEC/SUNAT. Verifica el número o APIS_NET_PE_TOKEN.' }),
        { status: res.status }
      );
    }

    const data = await res.json();
    const name = isDni
      ? [data.nombres, data.apellidoPaterno, data.apellidoMaterno].filter(Boolean).join(' ')
      : data.razonSocial || data.nombre || '';

    return new Response(JSON.stringify({ ok: true, doc, name: name.trim(), raw: data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Lookup Doc Error:', err);
    return new Response(JSON.stringify({ error: 'Error consultando RENIEC/SUNAT.' }), { status: 500 });
  }
}
