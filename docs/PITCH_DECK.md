# SilaiSaathi — Round 2 Pitch Deck Outline (8 Slides)

Export this content into your slide tool and export as **PDF** with annotated screenshots of the working prototype.

---

## Slide 1: SilaiSaathi
- **Subtitle:** Voice-first order capture for independent tailors in India
- **Tagline:** Speak the order right after measuring — confirm in seconds, never lose a delivery date or balance.

## Slide 2: The Moment That Breaks the Workflow
- **Problem:** A tailor measures a customer while handling fabric, answering questions, or running a machine.
- **High-stakes details:** Customer, garment, design, measurements, delivery date, total, and advance paid.
- **Cost of a miss:** Rework, delayed delivery, lost payment visibility, and awkward follow-up calls.

## Slide 3: Who This Serves & Sector Relevance
- **Primary users:** Independent shop tailors, home-based stitchers, and small shop helpers.
- **Sector context (MoSPI ASUSE 2023–24):**
  - 7.34 crore unincorporated non-agricultural establishments; **12.17%** (~89.3 lakh derived) in wearing apparel.
  - **6.34 crore** own-account establishments (owner-operated, must work without staff or training).
  - **17.9% rural / 37.0% urban** entrepreneurial internet use — digital readiness is growing, but typing forms creates friction.
  - *(Note: Sector-level indicator, not a claim that every establishment is a custom-tailoring customer.)*

## Slide 4: The Core Flow
1. **Speak:** *"New blouse order for Meena, delivery Friday, 500 advance"*
2. **Resolve:** Answer one concise prompt (*"boat neck, sleeve 10 inches, total 1,500"*)
3. **Confirm:** Review structured card, edit if needed, save explicitly
4. **Retrieve:** Ask *"What is due tomorrow?"*

## Slide 5: Why Voice First
- Hands are occupied with tape, scissors, and fabric.
- Typing on a small phone screen interrupts customer service.
- Voice + structured confirmation gives speed **without** silent errors.

## Slide 6: Prototype Walkthrough
- *(Insert annotated screenshots of Home Screen, Listening + Recovery Card, Review Card, and Due Tomorrow View)*

## Slide 7: Dependencies & Limitations
- **Speech input:** Browser Web Speech API (`en-IN` / `hi-IN`) paired with deterministic text & demo-chip fallback.
- **Storage:** Hybrid Supabase Cloud Postgres (for live demo) with automatic `localStorage` fallback (zero-key local clone).
- **Honest scope:** Deterministic parser supports documented English, Hindi, and Hinglish examples—not universal multilingual NLU. No UPI, inventory, or marketplace features in Round 2.

## Slide 8: Launch & Learning Plan
- **Phase 1 (Discovery Pilot):** 10–15 local tailors; observe point-of-order capture and interview weekly.
- **Phase 2 (8-Week Measured Pilot — 100 tailors):**
  - *Target:* ≥70% creating 5+ orders/week
  - *Target:* ≥80% of saved orders complete (customer, garment, delivery, payment)
  - *Target:* 30% reduction in missing delivery/payment details vs. Week 1 baseline
  - *Target:* ≥60% reporting fewer reconfirmation calls
  - *(All metrics above are pilot targets, not proven outcomes.)*
