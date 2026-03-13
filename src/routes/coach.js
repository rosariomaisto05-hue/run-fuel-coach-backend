import express from 'express';
import { requireAuth } from '../utils/auth.js';
import { readDb } from '../utils/db.js';
import { buildFallbackCoachAnswer } from '../utils/fallbackCoach.js';
import { getOpenAIClient } from '../utils/openaiClient.js';
import { buildCoachSystemPrompt, buildCoachUserInput } from '../utils/coachPrompt.js';

const router = express.Router();

router.post('/coach', requireAuth, async (req, res) => {
  const { question, language } = req.body || {};
  if (!question) return res.status(400).json({ error: 'Missing question' });

  const db = readDb();
  const user = db.users.find((u) => u.id === req.auth.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const finalLanguage = language || user.language || process.env.OPENAI_SYSTEM_LANGUAGE_DEFAULT || 'it';

  try {
    const client = getOpenAIClient();
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.4',
      input: [
        {
          role: 'system',
          content: [{ type: 'input_text', text: buildCoachSystemPrompt(finalLanguage) }]
        },
        {
          role: 'user',
          content: [{ type: 'input_text', text: buildCoachUserInput({ question, user }) }]
        }
      ]
    });

    const answer = response.output_text?.trim();
    if (!answer) throw new Error('Empty model answer');

    return res.json({ answer, source: 'openai' });
  } catch (error) {
    const fallback = buildFallbackCoachAnswer({ question, profile: user, language: finalLanguage });
    return res.json({ answer: fallback, source: 'fallback-backend', warning: 'OpenAI call failed, fallback used' });
  }
});

export default router;
