export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(503).json({
      error: 'server_not_configured',
      pesan: 'Server reservasi belum terhubung. Tambahkan Environment Variable N8N_WEBHOOK_URL di Vercel.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  const { nama, email, no_hp, paket, harga, uang_masuk, kembalian, waktu } = body || {};

  if (!nama || !email || !no_hp || !paket || !Number.isFinite(Number(harga)) || !Number.isFinite(Number(uang_masuk))) {
    return res.status(400).json({
      error: 'invalid_input',
      pesan: 'Data reservasi tidak lengkap.',
    });
  }

  const headers = { 'Content-Type': 'application/json' };
  if (process.env.N8N_WEBHOOK_SECRET) {
    headers['X-Webhook-Secret'] = process.env.N8N_WEBHOOK_SECRET;
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        nama: String(nama).trim(),
        email: String(email).trim(),
        no_hp: String(no_hp).trim(),
        paket: String(paket).trim(),
        harga: Number(harga),
        uang_masuk: Number(uang_masuk),
        kembalian: Math.max(0, Number(kembalian ?? Number(uang_masuk) - Number(harga))),
        waktu: String(waktu || ''),
      }),
    });

    const rawText = await upstream.text();
    let data;
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = { pesan: rawText };
    }

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: 'upstream_error',
        pesan: data?.message || data?.pesan || `Webhook n8n merespons HTTP ${upstream.status}.`,
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({
      error: 'gateway_error',
      pesan: err instanceof Error ? err.message : 'Gagal menghubungi server verifikasi pembayaran.',
    });
  }
}
