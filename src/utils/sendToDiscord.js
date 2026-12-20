export const sendToDiscord = async ({ title, color = 16743001, fields = [], footer }) => {
  const payload = {
    embeds: [
      {
        title,
        color,
        fields: fields.map((f) => ({
          name: f.name,
          value: String(f.value || 'Nevyplněno').slice(0, 1024), // Discord limit
          inline: Boolean(f.inline),
        })),
        ...(footer ? { footer: { text: footer } } : {}),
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