const BRAND_ICON = 'https://martinhabenicht.cz/apple-touch-icon.png'; // pokud máš jiný soubor v /public (např. favicon.png), změň název

export const sendToDiscord = async ({
  title,
  color = 16743001,
  fields = [],
  footer,
  thumbnail = BRAND_ICON,
  description,
}) => {
  const payload = {
    embeds: [
      {
        author: {
          name: 'Martin Habenicht • Portfolio',
          icon_url: BRAND_ICON,
          url: 'https://martinhabenicht.cz',
        },
        title,
        ...(description ? { description: String(description).slice(0, 4096) } : {}),
        color,
        ...(thumbnail ? { thumbnail: { url: thumbnail } } : {}),
        fields: fields.map((f) => ({
          name: f.name,
          value: String(f.value || 'Nevyplněno').slice(0, 1024),
          inline: Boolean(f.inline),
        })),
        footer: {
          text: footer || 'Tactile Ember • Web Inquiry',
          icon_url: BRAND_ICON,
        },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const response = await fetch('/api/inquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Chyba při odesílání na server (${response.status})`);
  }

  return response.json();
};