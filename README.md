# Run Fuel Coach Backend + OpenAI

Questa versione collega davvero `/api/coach` a OpenAI tramite il server-side SDK JavaScript ufficiale. OpenAI raccomanda di usare l SDK ufficiale sul server e di tenere la chiave API solo lato server, non nell app mobile. Inoltre l API usa chiavi segrete via header Bearer e il codice client non deve esporle. 

La route coach usa la Responses API, che OpenAI descrive come l interfaccia più avanzata e futura per generare risposte, con input testuali strutturati e `response.output_text` per leggere facilmente l output.

## Cosa include
- registrazione utente
- login
- profilo utente protetto con JWT
- `/api/coach` con OpenAI reale
- fallback automatico se OpenAI non risponde
- database JSON starter

## Avvio
```bash
cd run_fuel_coach_backend_openai
npm install
cp .env.example .env
```

Apri `.env` e imposta:
```bash
PORT=3001
JWT_SECRET=change-me-in-production
OPENAI_API_KEY=la_tua_chiave
OPENAI_MODEL=gpt-5.4
OPENAI_SYSTEM_LANGUAGE_DEFAULT=it
```

Poi:
```bash
npm run dev
```

## Test rapido
```bash
curl http://localhost:3001/health
```

## Collegamento app Expo
Nell app imposta:
```bash
http://IP-DEL-TUO-MAC:3001/api
```

## Nota
Per un prodotto vendibile conviene poi passare da `db.json` a PostgreSQL o Supabase, aggiungere rate limiting, reset password, refresh token e log delle conversazioni.
# run-fuel-coach-backend
# run-fuel-coach-backend
# run-fuel-coach-backend
# run-fuel-coach-backend
# run-fuel-coach-backend
