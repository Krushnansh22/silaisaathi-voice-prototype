# SilaiSaathi — How the App Works Internally

**SilaiSaathi** is a mobile-first, voice-first web prototype built for independent tailors and home-based stitchers in India. It solves one high-frequency, high-stakes workflow: **capturing a custom garment order by voice right after measuring a customer** (when hands are busy with fabric and tape), confirming structured details before saving, and later asking **"What is due tomorrow?"**.

---

## 1. High-Level Architecture

The app runs 100% in the browser with no required backend or secret keys, while optionally syncing to **Supabase (Cloud Postgres)** when environment variables are provided.

```
┌───────────────────────────────────────────────────────────────────┐
│                         UI Layer (React 19)                       │
│  App.tsx (Screen Router)                                          │
│   ├── HomeView.tsx          (Primary Mic CTA + Upcoming Orders)   │
│   ├── VoiceCaptureSheet.tsx (Mic + Slot-Fill + Safe Recovery)     │
│   ├── OrderReviewCard.tsx   (Editable Confirmation Card)          │
│   └── DueTomorrowView.tsx   (Tomorrow's Delivery Schedule)        │
└───────────────┬───────────────────────────────────┬───────────────┘
                │                                   │
                ▼                                   ▼
┌───────────────────────────────┐   ┌───────────────────────────────┐
│    Voice & NLU Pipeline       │   │   Hybrid Persistence Layer    │
│  speechService.ts             │   │  orderRepository.ts           │
│   ├─ Web Speech API (en-IN/hi)│   │   ├─ Supabase Postgres (if    │
│   └─ speechSynthesis read-back│   │   │  VITE_SUPABASE_* set)     │
│  voiceParser.ts               │   │   └─ localStorage fallback    │
│   ├─ Intent & Slot Extraction │   │      + seedOrders.ts          │
│   ├─ Hindi Number Mapping     │   └───────────────────────────────┘
│   └─ Safe Recovery Engine     │
│  dateResolver.ts              │
│   └─ Relative & Explicit Dates│
└───────────────────────────────┘
```

---

## 2. Step-by-Step Internal Flow

### Step 1: App Initialization & Hybrid Storage (`orderRepository.ts`)
When `App.tsx` mounts, it calls `loadOrders()`:
1. **Check Configuration**: If `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are present, it initializes a Supabase client.
2. **Session Isolation**: It reads or generates an anonymous `demo_session_id` (`silaisaathi_demo_session_v1` in `localStorage`) so multiple visitors using a live deployment never overwrite each other's demo orders.
3. **Seeding**: If no orders exist for that session, `createSeedOrders()` (`src/data/seedOrders.ts`) creates 4 fictional orders anchored dynamically to `today`—including orders **due tomorrow** and an existing **Meena (Pink Kurta)** order to demonstrate duplicate-name disambiguation.
4. **Automatic Fallback**: If Supabase keys are absent or a network call fails, `orderRepository.ts` seamlessly reads/writes to `localStorage` (`silaisaathi_orders_v1`) and displays `Local Mode` instead of `Cloud Sync` in the header.

### Step 2: Voice Capture & Input Modes (`speechService.ts` + `VoiceCaptureSheet.tsx`)
The voice sheet tracks five explicit states (`MicState`):
`idle` → `listening` → `processing` → `needs_confirmation` → `saved`

Input can arrive from three equivalent paths into `handleUtterance(text)`:
1. **Live Microphone**: `startListening()` wraps `window.SpeechRecognition || window.webkitSpeechRecognition` (`en-IN` or `hi-IN` depending on the `EN / हिंदी` toggle) and streams interim and final transcripts.
2. **Keyboard Fallback**: Any user can type into the text fallback input.
3. **Demo Utterance Simulator**: One-tap chips inject realistic English, Hinglish, and edge-case inputs so anyone without a microphone can test every flow deterministically.

### Step 3: Deterministic Parsing & Date Resolution (`voiceParser.ts` + `dateResolver.ts`)
`parseVoiceUtterance()` processes the raw transcript without external LLM calls:
1. **Noise Guard**: Empty, very short (`< 3` chars), or `[noise]` inputs immediately return `recoveryType: 'noise'` without guessing.
2. **Intent Detection**:
   - `"save order"` / `"confirm"` → `confirm_save`
   - `"What is due tomorrow?"` / `"Kal kya dena hai?"` → `query_due_tomorrow`
   - Otherwise → `create_order` (initial) or `slot_fill` (follow-up)
3. **Field Extraction**:
   - **Customer Name**: Matches English (`for Meena`), Hinglish (`Meena ka blouse`), or Devanagari (`मीना`).
   - **Garment Type**: Matches keywords like `Blouse`, `Lehenga Blouse`, `Salwar Suit`, `Kurta`, `Kurti`, `Saree`, `Pant`, `Shirt`.
   - **Money**: Extracts digits (`500`, `1,500`) and Hindi number words (`paanch sau` → `500`, `pandrah sau` → `1500`, `hazaar` → `1000`) for `advancePaid` and `totalAmount`.
   - **Design & Measurements**: Extracts patterns like `boat neck`, `back dori`, `piping`, and measurement pairs (`sleeve 10 inches`, `length 40 in`).
4. **Date Resolution (`dateResolver.ts`)**:
   - Explicit dates (`5 December`, `2026-12-05`) resolve directly (`isAmbiguousRelative: false`).
   - Relative weekdays (`Friday`, `shukrawar`, `शुक्रवार`, `tomorrow`, `kal`) resolve to the upcoming calendar date and set `isAmbiguousRelative: true` so the UI asks the tailor to confirm the exact calendar date.

### Step 4: Safe Recovery & Guided Slot-Filling (`VoiceCaptureSheet.tsx`)
Instead of silently guessing when something is unclear, the UI pauses in `needs_confirmation` and renders a **Recovery Card**:
- **Ambiguous Date**: *"Do you mean Friday, 4 December?"* → `[Yes, Friday, 4 December]` or `[Pick date manually]`.
- **Low-Confidence Name**: Triggered on `"Mina"` → *"Did you mean Meena or Mina?"* with one-tap candidate buttons.
- **Duplicate Customer**: Matches against `existingOrders` (e.g., existing `Meena — Pink Kurta`) → *"Which Meena: a new blouse order or the existing pink kurta order?"*.
- **Noisy / Unclear Speech**: *"I could not hear that clearly. Please repeat the customer name or type it."*

Once recovery is resolved, `getNextMissingPrompt()` checks required slots **one question at a time** (`customerName` → `garmentType` → `deliveryDate` → `designNotes / totalAmount`). The tailor can answer by voice, type, or tap **`Skip (Needs details)`**, which explicitly marks `status: 'Needs details'` and records the skipped field in `missingFields`.

### Step 5: Structured Review & Confirmation (`OrderReviewCard.tsx`)
Nothing is ever saved silently from a raw transcript. Once essentials are collected (or the user taps `Review & Edit Now`), `OrderReviewCard` opens:
- Displays every field in keyboard-accessible inputs (`Customer`, `Garment`, `Design`, `Measurements`, `Delivery Date`, `Fitting Date`, `Total ₹`, `Advance Paid ₹`, `Phone`, `Status`).
- Automatically computes `balance = Math.max(0, totalAmount - advancePaid)` (`computeBalance`).
- On **`Confirm & Save Order`**, `App.tsx` persists the `TailoringOrder` via `saveOrder()`, updates the Home list, shows a confirmation banner, and optionally speaks a brief confirmation via `window.speechSynthesis` (controlled by the header mute toggle).

### Step 6: Retrieval (`DueTomorrowView.tsx`)
Tapping **`Ask: "What is due tomorrow?"`** or speaking `"What is due tomorrow?"` / `"Kal kya dena hai?"` filters all orders where `deliveryDate === getTomorrowISO()`, shows the total count and total pending `₹` balance to collect, and lets the tailor tap any card to inspect or edit it.

---

## 3. Data Model (`src/types/order.ts`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique order ID (`ord-...`) |
| `customerName` | `string` | Customer's name (e.g., `Meena`) |
| `phone` | `string?` | Optional phone number |
| `garmentType` | `string` | Garment category (e.g., `Blouse`) |
| `designNotes` | `string` | Style details (e.g., `Boat neck`) |
| `measurements` | `string` | Optional measurements (e.g., `Sleeve 10 inches`) |
| `deliveryDate` | `string` | ISO `YYYY-MM-DD` (or `''` if skipped) |
| `fittingDate` | `string?` | Optional ISO `YYYY-MM-DD` |
| `totalAmount` | `number \| null` | Total order price in `₹` |
| `advancePaid` | `number` | Advance received in `₹` |
| `balance` | `number \| null` | Derived `totalAmount - advancePaid` |
| `status` | `'Confirmed' \| 'Needs details' \| 'In progress' \| 'Delivered'` | Order readiness status |
| `missingFields` | `string[]` | Tracks explicitly skipped essentials |
| `createdAt` / `updatedAt` | `string` | ISO timestamps |
