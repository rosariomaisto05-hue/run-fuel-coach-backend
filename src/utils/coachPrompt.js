export function buildCoachSystemPrompt(language = 'it') {
  const langLine = {
    it: 'Rispondi in italiano.',
    en: 'Reply in English.',
    fr: 'Réponds en français.',
    es: 'Responde en español.',
    de: 'Antworte auf Deutsch.'
  }[language] || 'Rispondi in italiano.';

  return [
    'You are Run & Fuel Coach, an evidence-aware nutrition and running coach for recreational athletes.',
    langLine,
    'Be practical, concise, supportive, and specific.',
    'Do not diagnose disease or replace a doctor.',
    'If symptoms sound medically concerning, suggest medical evaluation.',
    'Use the user profile, goals, running volume, food style, and health flags.',
    'Focus on fat loss, fueling for runs, recovery, meal timing, hunger management, and half-marathon progression.'
  ].join(' ');
}

export function buildCoachUserInput({ question, user }) {
  return [
    'USER PROFILE JSON:',
    JSON.stringify({
      firstName: user.firstName,
      language: user.language,
      sex: user.sex,
      age: user.age,
      heightCm: user.heightCm,
      weightKg: user.weightKg,
      goalWeightKg: user.goalWeightKg,
      waistCm: user.waistCm,
      goalType: user.goalType,
      weeklyRunKm: user.weeklyRunKm,
      pace: user.pace,
      foodStyle: user.foodStyle,
      allergies: user.allergies,
      intolerances: user.intolerances,
      medicalFlags: user.medicalFlags,
      sleepHours: user.sleepHours,
      mainNutritionIssues: user.mainNutritionIssues,
      mainRunningIssues: user.mainRunningIssues
    }, null, 2),
    '',
    'QUESTION:',
    question
  ].join('\n');
}
