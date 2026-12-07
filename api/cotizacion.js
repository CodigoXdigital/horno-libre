export default async function handler(req, res) {
  try {
    const response = await fetch('https://dolarapi.com/v1/dolares/oficial', {
      headers: { accept: 'application/json' }
    });
    if (!response.ok) throw new Error('quote unavailable');
    const data = await response.json();
    const venta = Number(data && data.venta);
    if (!venta || venta < 100) throw new Error('invalid quote');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ venta, fechaActualizacion: data.fechaActualizacion || null });
  } catch (error) {
    return res.status(503).json({ error: 'quote unavailable' });
  }
}
