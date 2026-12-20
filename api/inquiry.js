/* eslint-env node */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Chybí DISCORD_WEBHOOK_URL v environment variables.');
    return res.status(500).json({ ok: false, error: 'Server configuration error' });
  }

  if (!req.body || !Array.isArray(req.body.embeds)) {
    return res.status(400).json({ ok: false, error: 'Invalid payload' });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      return res.status(502).json({ ok: false, error: 'Discord webhook error' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Discord fetch error:', error);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
}