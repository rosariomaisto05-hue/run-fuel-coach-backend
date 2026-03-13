export function buildFallbackCoachAnswer({ question, profile, language = 'it' }) {
  const q = (question || '').toLowerCase();
  const km = profile?.weeklyRunKm || 0;

  const copy = {
    it: {
      pre: 'Per evitare giramenti, non correre scarico. Inserisci carboidrati semplici prima della corsa e non tagliare troppo nei giorni run.',
      cal: `Con ${km} km a settimana, meglio un deficit moderato: più prudente nei giorni di corsa, più deciso nei giorni di riposo.`,
      hunger: 'Se hai fame serale, sposta più carboidrati e proteine nel post-corsa e mantieni una cena completa ma controllata.',
      def: 'Parti da volume di corsa, fame, sonno e recupero per regolare calorie e carboidrati.'
    },
    en: {
      pre: 'To avoid dizziness, do not run underfueled. Add simple carbs before running and avoid cutting too hard on run days.',
      cal: `With ${km} km per week, use a moderate deficit: more conservative on run days, stronger on rest days.`,
      hunger: 'If evening hunger is strong, move more carbs and protein into the post-run meal and keep dinner complete but controlled.',
      def: 'Start from running volume, hunger, sleep and recovery to adjust calories and carbs.'
    }
  };

  const c = copy[language] || copy.it;
  if (q.includes('prima') || q.includes('before')) return c.pre;
  if (q.includes('calorie') || q.includes('calories')) return c.cal;
  if (q.includes('fame') || q.includes('hunger')) return c.hunger;
  return c.def;
}
