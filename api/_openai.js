// Minimal OpenAI calls. OPENAI_API_KEY is set in Vercel env vars (or a local .env).
const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
});

exports.chatCompletion = async ({ messages, maxTokens, temperature }) => {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: maxTokens,
      temperature,
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  }

  const data = await res.json();
  return data.choices[0].message.content || '';
};

// Free moderation check. Returns true when the text is flagged.
// Fails open (returns false) so a moderation outage doesn't take the chat down;
// the system prompt still handles abuse on its own.
exports.isFlagged = async (input) => {
  try {
    const res = await fetch('https://api.openai.com/v1/moderations', {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ model: 'omni-moderation-latest', input }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data.results && data.results[0] && data.results[0].flagged);
  } catch (error) {
    return false;
  }
};
