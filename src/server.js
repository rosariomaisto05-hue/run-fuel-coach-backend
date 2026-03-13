import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import coachRoutes from './routes/coach.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'run-fuel-coach-backend-openai',
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', coachRoutes);

const port = process.env.PORT || 3001;

app.listen(port, '0.0.0.0', () => {
  console.log(`Run Fuel Coach backend listening on http://0.0.0.0:${port}`);
});