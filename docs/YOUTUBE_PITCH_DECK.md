# SilaiSaathi — YouTube Pitch Deck
### WisprFlow × Scaler Hackathon — Round 2 Submission

> This document is the full narrative for the YouTube video description, pinned comment, and any supplementary slide deck exported for the submission portal.  
> All market statistics are sourced from **MoSPI ASUSE 2023–24** and are cited as sector-level indicators, not as direct customer counts.

---

## 📌 YouTube Video Description (copy-paste ready)

```
SilaiSaathi — Voice-First Order Capture for Indian Tailors
WisprFlow × Scaler Hackathon | Round 2 Submission

🎙️ What is SilaiSaathi?
A mobile-web prototype that lets a tailor capture a full garment order — customer name, 
garment type, design notes, measurements, delivery date, advance paid — by speaking naturally 
in English, Hindi, or Hinglish, right after measuring the customer.

🧵 The Problem
India has ~89 lakh unincorporated wearing-apparel establishments (MoSPI ASUSE 2023–24). 
Independent tailors work alone, hands occupied with fabric and tape. Order details get written 
on paper scraps or forgotten — leading to wrong deliveries, missed payment collection, and 
awkward reconfirmation calls.

✅ What It Does (3-min walkthrough in this video)
→ Speak the order → structured fields extracted in real time
→ Ambiguous details (e.g. "which Friday?") surfaced for confirmation — never silently guessed
→ Hindi speech auto-detected; app switches to Hindi mode automatically
→ Review & confirm by voice or tap — no form filling
→ "What is due tomorrow?" — one query retrieves all pending orders and balances
→ Supabase cloud sync for live deployment; localStorage fallback for zero-key local run

🛠️ Tech Stack
React 19 · TypeScript 5.7 · Vite 6 · Web Speech API (en-IN / hi-IN)
Supabase Postgres (optional cloud sync) · localStorage (zero-key fallback)
15/15 unit tests passing · tsc -b clean · MIT licence

📂 GitHub: github.com/[your-handle]/silaisaathi
🚀 Live Demo: [your-deployment-url]

⏱️ Timestamps
0:00 Title
0:05 The Problem
0:22 Home Screen
0:40 Voice Capture (Hindi utterance)
1:05 Ambiguous Date Recovery
1:28 Slot Fill — Adding Details
1:50 Review Card & Hands-Free Edit
2:12 Due Tomorrow View
2:30 Safe Recovery (Noise & Name Mismatch)
2:45 Closing & Next Steps

#SilaiSaathi #WisprFlow #Hackathon #VoiceFirst #IndianStartup #React #Supabase
```

---

## 🖼️ Slide Deck Content (8 Slides — for Submission Portal PDF)

Export as **16:9 PDF** using Canva, Google Slides, or Figma. Insert annotated prototype screenshots in Slide 6.

---

### Slide 1 — Cover

| Element | Content |
|---|---|
| **App name** | SilaiSaathi (सिलाई साथी) |
| **Tagline** | Voice-first order capture for India's independent tailors |
| **Sub-tagline** | Speak the order right after measuring. Confirm in seconds. Never lose a delivery date or balance. |
| **Event badge** | WisprFlow × Scaler Hackathon · Round 2 · November 2026 |
| **Visual** | Screenshot: Home screen with 4–5 orders and colored status borders |

---

### Slide 2 — The Problem

| Element | Content |
|---|---|
| **Headline** | The moment that breaks the workflow |
| **Scene** | A tailor is measuring a customer. Hands: fabric, tape measure, chalk. Another customer is waiting. |
| **What must be remembered** | Customer name · Garment type · Design (neck, sleeve, closure) · Measurements · Delivery date · Advance paid · Total amount |
| **What goes wrong** | Paper scraps get lost · Delivery dates are misremembered · Advance payment isn't tracked · Reconfirmation calls embarrass both sides |
| **Visual** | Illustration or photo of a busy tailor shop; annotated with the 7 data points above |

---

### Slide 3 — Market Context

| Stat | Source |
|---|---|
| ~89.3 lakh unincorporated wearing-apparel establishments in India | MoSPI ASUSE 2023–24 (12.17% of 7.34 cr non-agricultural establishments) |
| 6.34 crore own-account establishments (owner-operated, no staff) | MoSPI ASUSE 2023–24 |
| 17.9% rural / 37.0% urban use internet for entrepreneurial work | MoSPI ASUSE 2023–24 |
| Typing friction on small phones | Addressable by voice-first UX |

> *Sector-level indicators. Not a claim that every establishment is a custom-tailoring customer.*

**Key insight:** Digital readiness is growing but form-based apps create friction for hands-busy solo workers. Voice + structured confirmation is the right interaction model.

---

### Slide 4 — The Core Flow (4 Steps)

```
SPEAK → RESOLVE → CONFIRM → RETRIEVE
```

| Step | What happens | Example |
|---|---|---|
| **1. Speak** | Tailor speaks naturally after measuring | *"Meena ka blouse Friday tak chahiye, 500 advance"* |
| **2. Resolve** | App asks only for what's missing or ambiguous | *"Which Friday — 5 December?"* → Tap to confirm |
| **3. Confirm** | Full structured review card; edit by voice | *"change total to 1800"* → auto-updates |
| **4. Retrieve** | Ask what's due tomorrow — instant list | *"What is due tomorrow?"* → all pending orders + balances |

**Visual:** 4-panel screenshot strip (Voice Capture → Recovery Card → Review Card → Due Tomorrow)

---

### Slide 5 — Why Voice-First

| Traditional Form App | SilaiSaathi |
|---|---|
| Tailor stops measuring to open app | Measurement continues; speaks after |
| Types on small keyboard with fabric-dusted fingers | Speaks naturally; hands free |
| Silently saves even if details are missing | Surfaces every ambiguity before saving |
| English-only UI | Auto-detects Hindi/Hinglish; full bilingual UI |
| Generic form fields | Understands 19 garment types, 44 design terms, 13 body-part measurements in Hindi |
| Cloud-only; breaks offline | localStorage fallback; works without any API key |

---

### Slide 6 — Prototype Screenshots

**Caption each screenshot with an arrow + label**

| Screenshot | Label |
|---|---|
| `01_home_orders.png` | Home screen — live order register with payment summary |
| `02_voice_capture.png` | Voice capture — mic active, transcript building live |
| `03_hindi_banner.png` | Auto language detection — switches to Hindi on Devanagari speech |
| `04_recovery_date.png` | Ambiguous date recovery — never silently guesses |
| `07_review_card.png` | Structured review card — edit by voice or tap |
| `08_due_tomorrow.png` | Due tomorrow — one-query operational snapshot |

> *All screens run in mobile viewport (iPhone 14 Pro, 393 × 852 px). No server required for local run.*

---

### Slide 7 — Technical Architecture

```
Browser (mobile-web PWA shell)
│
├── Voice Input Layer
│     Web Speech API  ──  continuous: true, maxAlternatives: 3
│     Langs: en-IN / hi-IN  ──  auto-restart on browser onend
│     detectTranscriptLanguage()  ──  Devanagari ≥20% → switch to hi
│
├── Voice Parser (deterministic, zero-AI-API)
│     19 garment types (Hindi + English + Hinglish)
│     44 design patterns (neck · sleeve · closure · embellishment)
│     13 body-part measurements (Hindi terms: आस्तीन, कमर, सीना…)
│     17 Hindi number words (paanch sau → 500, do hazaar → 2000)
│     Date resolver (aaj · kal · weekday names · ISO dates)
│
├── Safe Recovery Engine
│     ambiguous_date · low_confidence_name · duplicate_name · noise
│     Never saves without explicit user confirmation
│
├── Data Layer
│     Supabase Postgres (demo_session_id scoped, RLS anon policy)
│     localStorage fallback (auto, zero-key, no .env needed)
│
└── UI (React 19 + TypeScript)
      3D tactile buttons · voice wave bars · screen-enter transitions
      Full Hindi labels when lang = hi
```

**Tech:** React 19 · TypeScript 5.7 · Vite 6 · Vitest 3 · Supabase JS v2 · MIT

---

### Slide 8 — Discovery Pilot Plan & Honest Limits

#### What this prototype does
- ✅ Voice order capture (English / Hindi / Hinglish)
- ✅ Structured slot fill with bilingual prompts
- ✅ Safe recovery for 4 ambiguity types
- ✅ Hands-free review and confirmation by voice
- ✅ Due-tomorrow retrieval
- ✅ Cloud sync (Supabase) + offline fallback (localStorage)
- ✅ 15/15 unit tests · zero TypeScript errors · MIT licence

#### What this prototype does NOT do (Round 2 scope)
- ❌ UPI payment collection
- ❌ Inventory or fabric tracking
- ❌ Multi-user / shop-owner dashboard
- ❌ Universal multilingual NLU (parser is deterministic, documented vocabulary)

#### Pilot Plan
| Phase | Size | Duration | Key Metric |
|---|---|---|---|
| Discovery | 10–15 tailors | 2 weeks | Observe order capture friction; interview weekly |
| Measured pilot | 100 tailors | 8 weeks | ≥70% creating 5+ orders/week *(target, not proven)* |
| | | | ≥80% orders complete (all 7 fields) *(target)* |
| | | | ≥60% report fewer reconfirmation calls *(target)* |

> *All pilot metrics above are targets for validation, not proven outcomes.*

---

## 📎 Submission Checklist

- [ ] YouTube video uploaded (unlisted or public, <3 min)
- [ ] Video URL added to submission form
- [ ] GitHub repo public with `README.md`, `silaisathi.md`, `LICENSE`
- [ ] Live demo URL deployed (Vercel / Netlify recommended)
- [ ] `.env.example` present — `npm install && npm run dev` works with no `.env`
- [ ] Supabase schema at `supabase/schema.sql`
- [ ] Pitch deck PDF exported and attached
- [ ] Screenshots in `/docs/screenshots/` (10 PNG files)
