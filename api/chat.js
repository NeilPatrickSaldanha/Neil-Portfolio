// Portfolio chatbot. Replaces the n8n "Personal Brand AI Assistant" workflow.
const { chatCompletion, isFlagged } = require('./_openai');
const { CHAT_SYSTEM_PROMPT } = require('./_prompts');
const guard = require('../src/data/chat-guard.json');
const { chatbot, contact } = require('../src/data/content.json');

const MAX_INPUT_CHARS = 1000;
const MAX_HISTORY = 10;
const fill = (s) => s.replace(/\{email\}/g, contact.email);
const refusal = (kind) => fill(chatbot.refusals?.[kind] || chatbot.refusal);

// The same guardrails the chat widget checks, so a request sent straight to this endpoint can't skip them.
const rules = (list = []) => list.map((p) => new RegExp(p, 'i'));
const BLOCK = { abuse: rules(guard.abuse), probing: rules(guard.probing), personal: rules(guard.personal), task: rules(guard.task) };
const OFF_TOPIC = rules(guard.offTopic);
const ON_TOPIC = new RegExp(guard.onTopic, 'i');
// Returns the guardrail a message breaks ('abuse', 'probing', 'personal', 'task', 'offTopic'), or null.
const breaksGuard = (text) => {
  const t = text.toLowerCase();
  for (const [kind, list] of Object.entries(BLOCK)) if (list.some((r) => r.test(t))) return kind;
  return OFF_TOPIC.some((r) => r.test(t)) && !ON_TOPIC.test(t) ? 'offTopic' : null;
};

// House style, enforced even if the model slips: no markdown emphasis, no emojis, no em dashes
const clean = (text) =>
  text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\p{Extended_Pictographic}️?/gu, '')
    .replace(/\s*—\s*/g, ', ')
    .replace(/ {2,}/g, ' ')
    .replace(/ +([.,!?])/g, '$1')
    .trim();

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

  // Guardrail hits get a fixed reply and never reach the model
  const kind = breaksGuard(chatInput);
  if (kind) {
    return res.status(200).json({ text: refusal(kind), timestamp: new Date().toISOString() });
  }

  try {
    if (await isFlagged(chatInput)) {
      return res.status(200).json({ text: refusal('abuse'), timestamp: new Date().toISOString() });
    }

    const reply = await chatCompletion({
      messages: [
        { role: 'system', content: CHAT_SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: chatInput },
      ],
      maxTokens: 260,
      temperature: 0.3,
    });

    res.status(200).json({ text: clean(reply), timestamp: new Date().toISOString() });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: 'AI service unavailable' });
  }
};
