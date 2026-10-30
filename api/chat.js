// Portfolio chatbot. Replaces the n8n "Personal Brand AI Assistant" workflow.
const { chatCompletion } = require('./_openai');
const { CHAT_SYSTEM_PROMPT } = require('./_prompts');

const MAX_INPUT_CHARS = 1000;
const MAX_HISTORY = 10;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const chatInput = String(req.body?.chatInput || '').slice(0, MAX_INPUT_CHARS).trim();
  if (!chatInput) {
    return res.status(400).json({ error: 'chatInput is required' });
  }

  const history = (Array.isArray(req.body?.conversationHistory) ? req.body.conversationHistory : [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_INPUT_CHARS) }));

  try {
    const reply = await chatCompletion({
      messages: [
        { role: 'system', content: CHAT_SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: chatInput },
      ],
      maxTokens: 250,
      temperature: 0.7,
    });

    // Strip markdown bold/italic, same as the old n8n Code node
    const text = reply.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').trim();

    res.status(200).json({ text, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: 'AI service unavailable' });
  }
};
