# SilaiSaathi (`silaisaathi-voice-prototype`)

A mobile-first, voice-first web prototype that helps independent tailors and home-based stitchers in India capture a custom garment order by speaking, confirm structured details before saving, and ask what is due next.

> For a deep dive into the internal architecture, state machine, parser, and storage fallback, see [`silasathi.md`](./silasathi.md).

**Live Demo:** _Add your deployed Vercel / Netlify URL here_

---

## Project Directory Structure

```text
silaisaathi-voice-prototype/
├── docs/
│   ├── DEMO_SCRIPT.md          # 3-minute YouTube demo storyboard & script
│   └── PITCH_DECK.md           # 8-slide competition pitch deck outline
├── supabase/
│   └── schema.sql              # Optional Postgres schema + RLS policy for Supabase
├── src/
│   ├── components/
│   │   ├── HomeView.tsx        # Primary mic CTA, due-tomorrow button, upcoming orders
│   │   ├── VoiceCaptureSheet.tsx # Listening orb, slot-filling, safe recovery & demo chips
│   │   ├── OrderReviewCard.tsx # Editable structured confirmation form + balance math
│   │   └── DueTomorrowView.tsx # Tomorrow's delivery list & pending balance summary
│   ├── data/
│   │   └── seedOrders.ts       # Fictional sample orders anchored to today/tomorrow
│   ├── services/
│   │   └── orderRepository.ts  # Hybrid Supabase Postgres + localStorage fallback
│   ├── styles/
│   │   └── app.css             # Mobile-first CSS, 3D tactile buttons & animations
│   ├── types/
│   │   └── order.ts            # TailoringOrder, MicState, and VoiceParseResult types
│   ├── utils/
│   │   ├── dateResolver.ts     # English/Hindi/Hinglish relative & calendar date parser
│   │   ├── speechService.ts    # Web Speech API + speechSynthesis wrapper
│   │   ├── voiceParser.ts      # Deterministic order extraction & safe recovery rules
│   │   └── voiceParser.test.ts # Vitest unit tests
│   ├── App.tsx                 # Top-level screen router & state orchestration
│   ├── main.tsx                # React entry point
│   └── vite-env.d.ts           # Vite client env type definitions
├── .env.example                # Optional Supabase env vars (not needed locally)
├── index.html                  # App shell & mobile viewport meta
├── LICENSE                     # MIT License
├── package.json                # Dependencies & npm scripts
├── silasathi.md                # Detailed internal workings documentation
├── tsconfig.json               # Strict TypeScript config
└── vite.config.ts              # Vite + Vitest configuration
```

---

## Setup Steps & Run Commands

Any developer or reviewer can clone and run the prototype locally with **zero secret keys, sign-in, or database setup**:

```bash
# 1. Enter the project directory
cd silaisaathi-voice-prototype

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

### Other Useful Commands

| Command | Purpose |
| :--- | :--- |
| `npm test` | Run Vitest unit tests (`src/utils/voiceParser.test.ts`) |
| `npm run build` | Type-check (`tsc -b`) and build static bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## Optional Cloud Persistence (Supabase Postgres)

To enable cloud persistence on a live deployment (Vercel / Netlify):
1. Create a free [Supabase](https://supabase.com/) project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env` (or add these in your hosting provider's Environment Variables):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Orders are automatically scoped by an anonymous `demo_session_id` so concurrent visitors never collide. If env vars are omitted or unreachable, the app falls back to browser `localStorage` automatically.

---

## Special Version & Package Considerations

* **Node.js**: Tested with **Node v22.23.5** and **npm 10.9.9** (Node 18+ recommended for Vite 6).
* **React 19 (`^19.0.0`) & TypeScript (`~5.7.2`)**: Strict TypeScript (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) is enabled in `tsconfig.json`.
* **Vite 6 (`^6.1.0`) & Vitest 3 (`^3.0.5`)**: `vite.config.ts` imports `defineConfig` from `vitest/config` and runs unit tests in the `node` environment (no `jsdom` dependency required).
* **UI Icons (`lucide-react ^0.475.0`)**: Lightweight tree-shaken icons paired with visible text labels.
* **Cloud Client (`@supabase/supabase-js ^2.49.1`)**: Used only when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are defined; safe to leave unconfigured locally.
* **Browser Speech API Support**: Live microphone recognition (`SpeechRecognition` / `webkitSpeechRecognition`) works best in Chromium browsers (Chrome, Edge, Android Chrome). In browsers without Web Speech API support (or incognito without mic permission), the built-in **Demo Utterance Simulator** chips and **text fallback** keep 100% of flows testable.

---

## Supported Demo Utterances

| Scenario | Sample Utterance |
| :--- | :--- |
| **New order (English)** | `New blouse order for Meena, delivery Friday, 500 advance` |
| **New order (Hinglish)** | `Meena ka blouse Friday tak chahiye, paanch sau advance` |
| **Slot completion** | `boat neck, sleeve 10 inches, total 1,500` |
| **Due tomorrow query** | `What is due tomorrow?` / `Kal kya dena hai?` |
| **Noisy input recovery** | `[noise]` (prompts repeat/type instead of guessing) |
| **Low-confidence name** | `New blouse order for Mina, delivery Friday, 500 advance` |

---

## Known Limitations

* **Scoped NLU**: The parser is a deterministic rule-based prototype for the documented English, Hindi, and Hinglish tailoring examples—not general-purpose multilingual speech intelligence.
* **Round 2 Scope Boundaries**: Live UPI payments, invoicing, fabric inventory, multi-user shop roles, and customer marketplaces are intentionally excluded.
