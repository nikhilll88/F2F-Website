import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'fitless-2-fitness' });
  });

  // Optional Gemini enhancement for the deterministic 7-day planner.
  // Always responds 200 JSON so the client seamlessly keeps the local plan without console errors.
  app.post('/api/coach/enhance', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.json({ enhanced: false, summaryNote: null });
      return;
    }

    const { goal, level, daysPerWeek, diet } = req.body ?? {};
    const safeGoal = typeof goal === 'string' && goal.trim() ? goal.trim().slice(0, 80) : 'General Fitness';
    const safeLevel = typeof level === 'string' && level.trim() ? level.trim().slice(0, 40) : 'Beginner';
    const safeDays = Number(daysPerWeek) >= 3 && Number(daysPerWeek) <= 6 ? Number(daysPerWeek) : 4;
    const safeDiet = typeof diet === 'string' && diet.trim() ? diet.trim().slice(0, 40) : 'Vegetarian';

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Write a crisp 2-sentence encouraging coaching note (max 45 words) for a ${safeLevel} member at Fitless 2 Fitness in Dayalbagh, Agra aiming for ${safeGoal} (${safeDays} days/week, ${safeDiet} Indian diet). Focus on consistency and form.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const note = response.text?.trim() || null;
      res.json({ enhanced: Boolean(note), summaryNote: note });
    } catch {
      res.json({ enhanced: false, summaryNote: null });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Fitless 2 Fitness server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
