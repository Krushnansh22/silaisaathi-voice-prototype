# SilaiSaathi — 3-Minute Demo Video Script
### (YouTube Competition Submission)

**Total target runtime:** 2 min 45 sec – 3 min 00 sec  
**Format:** Screen recording of the live prototype running in a mobile viewport (Chrome DevTools → iPhone 14 Pro, 393 × 852) with voice-over narration. No slide deck — real app visuals throughout.  
**Recording tool:** OBS Studio or any screen recorder. Mic: external or phone mic with noise gate.  
**Language:** English narration, Hindi/Hinglish phrases spoken in-app.

---

## 🎬 Pre-Recording Checklist

Before you hit record:

- [ ] Open `http://localhost:5173` in Chrome (or the live deployment URL)
- [ ] DevTools → Toggle Device Toolbar → Select **iPhone 14 Pro** (393 × 852 px)
- [ ] Set zoom so the phone frame fills ~60% of the recording frame
- [ ] Ensure at least **4 demo orders** are visible on Home (tap "Reset demo data" if needed)
- [ ] Keep the **Demo Utterance Simulator** drawer open in the voice capture screen
- [ ] Have microphone permission granted if doing live mic demo
- [ ] Set display to 150% scale for readability on video
- [ ] Title card text prepared in a video editor (or use the OBS Scene approach below)

---

## 🎞️ Scene-by-Scene Script

---

### ⏱ 0:00 – 0:05 | TITLE CARD

> **VISUAL:** Dark background. White bold text fades in:  
> `SilaiSaathi` (large)  
> `Voice-first order capture for Indian tailors` (subtitle)  
> *Submission — WisprFlow × Scaler Hackathon, Round 2*

> **NARRATOR (voice-over):**  
> *(silence or soft background music)*

---

### ⏱ 0:05 – 0:22 | THE PROBLEM

> **VISUAL:** Keep title card OR cut to a still image / looping gif of the Home screen showing 4 orders.  
> Pan slowly to show the order list (Meena's Blouse, Priya's Saree, etc.) while narrating.

> **NARRATOR:**  
> *"Picture a tailor shop just after measuring a customer. Hands are full — fabric, tape, another customer waiting. Order details like the garment, design, delivery date, and advance payment? Written on paper scraps. Or worse — forgotten entirely.*  
> *Missed deliveries, awkward reconfirmation calls, lost payment records. That's the gap SilaiSaathi closes."*

---

### ⏱ 0:22 – 0:40 | HOME SCREEN WALKTHROUGH

> **VISUAL:** 🖥️ **SHOW: Home screen** — full order list visible, colored status borders.  
> Slowly scroll down to show 2–3 order cards. Hover over one to show the total + advance row.  
> Point out the top bar: storage mode badge ("Local Mode" or "Cloud Sync"), language toggle `EN / हिंदी`, speech toggle.

> **NARRATOR:**  
> *"The home screen is a live order register. Each card shows the garment, delivery date, and financial summary at a glance — total amount, advance paid, and balance remaining.*  
> *One tap on 'New voice order' and the tailor is ready to capture the next customer — entirely hands-free."*

> ➡️ **ACTION:** Tap the **`+ New voice order`** button.

---

### ⏱ 0:40 – 1:05 | VOICE CAPTURE — SPEAK THE ORDER

> **VISUAL:** 🖥️ **SHOW: Voice Capture Screen** — microphone button centered, voice wave bars, transcript box.  
> Tap the **Demo Chip: `Meena order (हिंदी)`** (chip text: *"मीना का ब्लाउज शुक्रवार तक चाहिए, 500 एडवांस"*)

> **NARRATOR:**  
> *"The tailor taps the microphone — or simply speaks. Watch the transcript appear live as the app listens.*  
> *Here the tailor says in Hindi: 'Meena ka blouse Friday tak chahiye, 500 advance' — Meena's blouse, due Friday, 500 rupees advance."*

> ➡️ The transcript box fills. The language auto-switch banner appears:  
> `🌐 हिंदी भाषण पहचाना गया — हिंदी मोड में बदल रहे हैं`

> **NARRATOR:**  
> *"The app automatically detects Hindi speech and switches the entire interface to Hindi — no manual toggle needed."*

---

### ⏱ 1:05 – 1:28 | SAFE RECOVERY — AMBIGUOUS DATE

> **VISUAL:** 🖥️ **SHOW: Ambiguous date recovery card** — orange alert card appears asking to confirm Friday's date.  
> The card shows: *"Which Friday — 5 December (this Friday)? Or did you mean next week?"*  
> Two buttons: **`Yes, Friday 5 December`** | **`Pick date manually`**

> **NARRATOR:**  
> *"The app never silently guesses. If a date like 'Friday' could mean two different days, it pauses and asks. The tailor confirms with a single tap.*  
> *This is the core safety principle — no order saves without explicit confirmation of ambiguous information."*

> ➡️ **ACTION:** Tap **`Yes, Friday 5 December`**.

---

### ⏱ 1:28 – 1:50 | SLOT FILL — ADD MISSING DETAILS

> **VISUAL:** 🖥️ **SHOW: Slot-fill prompt** — the app now shows a guided prompt:  
> *"डिज़ाइन, नाप या कुल राशि बताएं"* (Design, measurements or total amount?)  
> Tap Demo Chip: **`Design + ₹1,500`** (chip text: *"boat neck, sleeve 10 inches, total 1,500"*)

> **NARRATOR:**  
> *"Instead of a long form, the app asks exactly one question at a time — only for what's still missing. The tailor adds the design, measurement, and total in one Hinglish sentence.*  
> *'Boat neck, sleeve 10 inches, total 1,500' — and the captured summary updates instantly."*

> ➡️ The "Captured so far" card shows all 6 fields populated.

---

### ⏱ 1:50 – 2:12 | ORDER REVIEW CARD — HANDS-FREE CONFIRM

> **VISUAL:** 🖥️ **SHOW: Order Review Card** — structured form with all fields pre-filled from voice.  
> Highlight: Customer, Garment, Design Notes, Delivery Date, Total (₹1,500), Advance (₹500), Balance (₹1,000).  
> Point to the **mic button** in the Voice Review bar at the top of the card.

> **NARRATOR:**  
> *"Every captured field lands in a structured review card — ready to confirm or correct.*  
> *Notice the voice bar at the top. The tailor can still fix details by speaking: 'change total to 1800' or 'design V-neck'. The app parses the natural language command and updates the field live."*

> ➡️ **ACTION:** Type (or tap chip) **`"change total to 1800"`** in the voice command bar.  
> The Total field updates to ₹1,800. Balance re-calculates to ₹1,300.

> **NARRATOR:**  
> *"Then: 'save order' — and the order is confirmed with a spoken confirmation message."*

> ➡️ **ACTION:** Tap chip **`"save order"`** → app saves, navigates back to Home, toast appears:  
> *"Meena का Blouse ऑर्डर सेव हो गया। बकाया ₹1,300।"*

---

### ⏱ 2:12 – 2:30 | DUE TOMORROW VIEW

> **VISUAL:** 🖥️ **SHOW: Home screen** with the saved Meena order now at top.  
> Tap **`📅 Due tomorrow`** button.  
> **SHOW: Due Tomorrow View** — filtered list of orders due the next calendar day, total balance due shown.

> **NARRATOR:**  
> *"At end of day, the tailor asks: 'What is due tomorrow?' — either by voice or tapping the button.*  
> *Every order due the next day appears in one list with its remaining balance. No searching, no paper diary — the morning prep is done."*

---

### ⏱ 2:30 – 2:45 | SAFE RECOVERY — NOISE & NAME MISMATCH

> **VISUAL:** 🖥️ **SHOW: Voice Capture** — tap **`Back`** → **`New voice order`** again.  
> Tap Demo Chip: **`Simulate: Meena vs Mina`**  
> **SHOW:** Low-confidence name recovery card → "Did you mean: Meena or Mina?"  
> Two choice buttons. Then tap Demo Chip: **`Simulate: Noisy speech`**  
> **SHOW:** Noise recovery card → "Couldn't make that out — repeat by voice or type below."

> **NARRATOR:**  
> *"The app handles real-world messiness gracefully. A low-confidence name match surfaces both options. Noisy audio produces a recovery card, not a silent wrong save.*  
> *Every ambiguity is surfaced. Every save is intentional."*

---

### ⏱ 2:45 – 3:00 | CLOSING

> **VISUAL:** 🖥️ **SHOW: Home screen** — full order list, 5 orders now visible with colored status bars.  
> Slowly zoom out to show the phone frame + background.  
> Fade to dark. Title card returns:  
> `SilaiSaathi`  
> `Built in 48 hours · React 19 · TypeScript · Supabase · Web Speech API`  
> `github.com/[your-handle]/silaisaathi`  
> `Try it: [live-url]`

> **NARRATOR:**  
> *"SilaiSaathi is a focused Round 2 prototype — zero API keys needed to clone and run locally. Supabase cloud sync activates automatically when you add credentials.*  
> *The goal: a 10–15 tailor discovery pilot to validate the voice-first order capture flow in real shop environments.*  
> *Thank you."*

---

## 📋 Editing Notes

| Timestamp | Cut type | Note |
|---|---|---|
| 0:00 – 0:05 | Title card overlay | Use OBS scene or DaVinci Resolve text node |
| 0:05 – 0:22 | Slow pan + voice-over | Narrate while screen is static or gently scrolling |
| 0:40 – 1:05 | Demo chip click | Make sure cursor is visible and click is deliberate |
| 1:05 – 1:28 | Recovery card | Pause 0.5s before tapping so viewer can read the card |
| 1:50 – 2:12 | Voice command bar | Zoom in on the voice review section if resolution allows |
| 2:12 – 2:30 | Due Tomorrow | Transition with a swipe-right gesture for mobile feel |
| 2:45 – 3:00 | Closing card | Fade out music, fade in title card over 2 s |

---

## 🎙️ Narrator Tone Guide

- **Pace:** Measured, slightly slower than conversational — let visuals breathe.
- **Tone:** Confident but grounded; avoid hype words like "revolutionary" or "AI-powered".
- **Hindi phrases:** When quoting in-app Hindi, pronounce them naturally — this demonstrates the bilingual design.
- **Numbers:** Say "7 crore tailors" not "70 million" (Indian audience).

---

## 📸 Screenshots to Capture Separately (for pitch deck / README)

Capture these while recording — save as `/docs/screenshots/`:

| Filename | What to capture |
|---|---|
| `01_home_orders.png` | Home screen, 4–5 orders, colored borders |
| `02_voice_capture.png` | Mic button active, voice wave bars visible, transcript filling |
| `03_hindi_banner.png` | Language auto-switch banner after Hindi utterance |
| `04_recovery_date.png` | Ambiguous date recovery card |
| `05_recovery_name.png` | Low-confidence name recovery card (Meena vs Mina) |
| `06_captured_summary.png` | "Captured so far" card, all 6 fields visible |
| `07_review_card.png` | Full review form, balance calculated, voice bar at top |
| `08_due_tomorrow.png` | Due Tomorrow view, total balance due |
| `09_hindi_mode.png` | Full UI in Hindi mode (toggle हिंदी) |
| `10_save_toast.png` | Save confirmation toast in Hindi |
