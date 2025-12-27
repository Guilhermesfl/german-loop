## German Loop — MVP

Anonymous, mobile-friendly drill app for German cases and articles. Deterministic templates power zero-cost question generation; optional paraphrasing via OpenAI (off by default). Minimal, CLS-safe ads gated by consent.

### Quick start

```bash
npm install
npm run dev
# visit http://localhost:3000
```

### Environment

Copy `.env.example` to `.env.local` and add `OPENAI_API_KEY` if you enable paraphrasing (`src/lib/flags.ts`).

### Key files

- App shell & layout: `src/app/layout.tsx`
- Home/setup screen: `src/app/page.tsx`
- Drill session: `src/app/drill/page.tsx`
- Question templates: `src/lib/questions.ts`
- Feature flags: `src/lib/flags.ts`
- Paraphrase stub: `src/lib/ai/paraphrase.ts` (off by default)
- Consent + ads placeholders: `src/components/consent/ConsentProvider.tsx`, `src/components/ad/AdSlot.tsx`

### Build

```bash
npm run lint
npm run build
```
