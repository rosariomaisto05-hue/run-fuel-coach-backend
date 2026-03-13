import express from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { readDb, writeDb } from '../utils/db.js';
import { createToken, requireAuth } from '../utils/auth.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const {
    firstName, lastName = '', email, password, language = 'it', country = '', sex = '',
    age = null, heightCm = null, weightKg = null, goalWeightKg = null, waistCm = null,
    goalType = '', weeklyRunKm = null, pace = '', foodStyle = '', allergies = '',
    intolerances = '', medicalFlags = '', sleepHours = '', mainNutritionIssues = '',
    mainRunningIssues = '', privacyConsent = false
  } = req.body || {};

  if (!firstName || !email || !password || !privacyConsent) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const db = readDb();
  const existing = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: uuidv4(), firstName, lastName, email: String(email).toLowerCase(), passwordHash,
    language, country, sex, age, heightCm, weightKg, goalWeightKg, waistCm, goalType,
    weeklyRunKm, pace, foodStyle, allergies, intolerances, medicalFlags, sleepHours,
    mainNutritionIssues, mainRunningIssues, privacyConsent,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };

  db.users.push(user);
  writeDb(db);

  const token = createToken(user);
  return res.status(201).json({ token, user: sanitizeUser(user) });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' });

  const db = readDb();
  const user = db.users.find((u) => u.email === String(email).toLowerCase());
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = createToken(user);
  return res.json({ token, user: sanitizeUser(user) });
});

router.get('/me', requireAuth, (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.auth.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json({ user: sanitizeUser(user) });
});

function sanitizeUser(user) {
  const { passwordHash, ...safe } = user;
  return safe;
}

export default router;
