# EksamensLab (Frontend MVP)

EksamensLab er en norsk-first SaaS MVP for eksamensforberedelse. Appen tilbyr live- og fixturebaserte makrodata, rubrikkstyrt AI-feedback og progresjonssporing i en desktop-first opplevelse.

## Funksjoner

- Landing med live-data preview og tydelig verdiforslag.
- Dashboard med modulselektor, progresjon, ukens challenge og freemium-status.
- Oppgaveflyt med makrodata, 5000 tegns svarfelt og AI-vurdering.
- Feedback med rubrikk, logikk-sammenligning, A-tips og kildeliste.
- Freemium gate (5 oppgaver) + oppgraderings-CTA.

## Kom i gang

```bash
npm install
npm run dev
```

### Tester

```bash
npm run test
```

## API-kontrakter (frontend)

- `GET /api/data/snapshot?moduleId=...`
- `POST /api/tasks/generate`
- `POST /api/grade`
- `GET /api/progress/:studentId`

Alle kontrakter er mockede i frontend for MVP.
