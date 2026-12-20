/* eslint-env node */

const ALLOWED_ORIGINS = [
  'https://martinhabenicht.cz',
  'https://www.martinhabenicht.cz',
];

const rateLimitMap = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function isSafeHttpsUrl(value) {
  try {
    const parsed = new URL(String(value));
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  // 1. Povolí jen tvou doménu (a localhost pro vývoj)
  const origin = req.headers.origin || '';
  const isLocalhost = origin.startsWith('http://localhost:');
  if (origin && !isLocalhost && !ALLOWED_ORIGINS.includes(origin)) {
    return res.status(403).json({ ok: false, error: 'Forbidden origin' });
  }

  // 2. Jednoduchá ochrana proti zahlcení
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({ ok: false, error: 'Too many requests' });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Chybí DISCORD_WEBHOOK_URL');
    return res.status(500).json({ ok: false, error: 'Server configuration error' });
  }

  // 3. Honeypot: pokud bot vyplní skryté pole, tváříme se, že se povedlo
  if (req.body?.honeypot) {
    return res.status(200).json({ ok: true });
  }

  // 4. Validace a bezpečné oříznutí obsahu + zákaz pingů
  const rawEmbed = req.body?.embeds?.[0];
  if (!rawEmbed || !Array.isArray(rawEmbed.fields)) {
    return res.status(400).json({ ok: false, error: 'Invalid payload' });
  }

  const safeAuthor = rawEmbed.author?.name
    ? {
        name: String(rawEmbed.author.name).slice(0, 256),
        ...(isSafeHttpsUrl(rawEmbed.author.url) ? { url: rawEmbed.author.url } : {}),
        ...(isSafeHttpsUrl(rawEmbed.author.icon_url)
          ? { icon_url: rawEmbed.author.icon_url }
          : {}),
      }
    : undefined;

  const safeFooter = rawEmbed.footer?.text
    ? {
        text: String(rawEmbed.footer.text).slice(0, 256),
        ...(isSafeHttpsUrl(rawEmbed.footer.icon_url)
          ? { icon_url: rawEmbed.footer.icon_url }
          : {}),
      }
    : undefined;

  const safePayload = {
    allowed_mentions: { parse: [] },
    embeds: [
      {
        ...(safeAuthor ? { author: safeAuthor } : {}),
        title: String(rawEmbed.title || 'Nová poptávka').slice(0, 256),
        ...(rawEmbed.description
          ? { description: String(rawEmbed.description).slice(0, 4096) }
          : {}),
        color: Number.isInteger(rawEmbed.color) ? rawEmbed.color : 16743001,
        ...(isSafeHttpsUrl(rawEmbed.thumbnail?.url)
          ? { thumbnail: { url: rawEmbed.thumbnail.url } }
          : {}),
        fields: rawEmbed.fields.slice(0, 10).map((f) => ({
          name: String(f.name || 'Pole').slice(0, 256),
          value: String(f.value || 'Nevyplněno').slice(0, 1024),
          inline: Boolean(f.inline),
        })),
        ...(safeFooter ? { footer: safeFooter } : {}),
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(safePayload),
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