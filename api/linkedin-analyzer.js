// LinkedIn post analyzer. Replaces the n8n "Linkedin Content Performance Predictor" workflow.
const { chatCompletion } = require('./_openai');
const { LINKEDIN_SYSTEM_PROMPT, linkedinUserPrompt } = require('./_prompts');

const MAX_POST_CHARS = 5000;
const field = (value, max = 200) => String(value || '').slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const post = field(body.post_content, MAX_POST_CHARS).trim();
  if (!post) {
    return res.status(400).json({ error: 'post_content is required' });
  }

  try {
    const reply = await chatCompletion({
      messages: [
        { role: 'system', content: LINKEDIN_SYSTEM_PROMPT },
        {
          role: 'user',
          content: linkedinUserPrompt({
            post,
            industry: field(body.industry),
            audience: field(body.target_audience),
            timezone: field(body.timezone),
          }),
        },
      ],
      maxTokens: 1500,
      temperature: 0,
    });

    const analysis = JSON.parse(reply.replace(/```json\n?/g, '').replace(/\n?```/g, '').trim());

    res.status(200).json({
      success: true,
      overall_score: analysis.overall_score || 0,
      ai_analysis: analysis,
      original_post: post,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(502).json({ success: false, error: 'Analysis failed' });
  }
};
