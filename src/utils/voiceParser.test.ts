import { describe, expect, it } from 'vitest';
import { createSeedOrders } from '../data/seedOrders';
import { resolveDateFromText } from './dateResolver';
import { computeBalance, parseReviewVoiceCommand, parseVoiceUtterance } from './voiceParser';

const FIXED_NOW = new Date(2026, 11, 1); // Tuesday, 1 December 2026

describe('dateResolver', () => {
  it('resolves Friday relative to current date and marks as ambiguous', () => {
    const res = resolveDateFromText('delivery Friday', FIXED_NOW);
    expect(res).not.toBeNull();
    expect(res?.isoDate).toBe('2026-12-04');
    expect(res?.isAmbiguousRelative).toBe(true);
  });

  it('resolves explicit calendar date without ambiguity', () => {
    const res = resolveDateFromText('5 December', FIXED_NOW);
    expect(res).not.toBeNull();
    expect(res?.isoDate).toBe('2026-12-05');
    expect(res?.isAmbiguousRelative).toBe(false);
  });
});

describe('parseVoiceUtterance', () => {
  const seeds = createSeedOrders(FIXED_NOW);

  it('extracts English Meena order and flags ambiguous Friday + duplicate Meena', () => {
    const result = parseVoiceUtterance(
      'New blouse order for Meena, delivery Friday, 500 advance',
      { existingOrders: seeds, now: FIXED_NOW }
    );
    expect(result.intent).toBe('create_order');
    expect(result.extracted.customerName).toBe('Meena');
    expect(result.extracted.garmentType).toBe('Blouse');
    expect(result.extracted.advancePaid).toBe(500);
    expect(result.extracted.deliveryDate).toBe('2026-12-04');
    expect(result.recoveryType).toBe('ambiguous_date');
    expect(result.duplicateMatches?.length).toBe(1);
  });

  it('extracts Hinglish Meena order with paanch sau', () => {
    const result = parseVoiceUtterance(
      'Meena ka blouse Friday tak chahiye, paanch sau advance',
      { existingOrders: [], now: FIXED_NOW }
    );
    expect(result.extracted.customerName).toBe('Meena');
    expect(result.extracted.garmentType).toBe('Blouse');
    expect(result.extracted.advancePaid).toBe(500);
    expect(result.extracted.deliveryDate).toBe('2026-12-04');
  });

  it('extracts design, measurements, and total during slot fill', () => {
    const result = parseVoiceUtterance('boat neck, sleeve 10 inches, total 1,500', {
      isSlotFill: true,
      now: FIXED_NOW,
    });
    expect(result.intent).toBe('slot_fill');
    expect(result.extracted.designNotes).toBe('Boat neck');
    expect(result.extracted.measurements).toBe('Sleeve 10 inches');
    expect(result.extracted.totalAmount).toBe(1500);
    expect(computeBalance(1500, 500)).toBe(1000);
  });

  it('recovers safely on noisy or empty input without guessing', () => {
    const result = parseVoiceUtterance('[noise]');
    expect(result.recoveryType).toBe('noise');
    expect(result.extracted).toEqual({});
  });

  it('flags low confidence name Mina vs Meena', () => {
    const result = parseVoiceUtterance('New blouse order for Mina, delivery Friday', {
      now: FIXED_NOW,
    });
    expect(result.recoveryType).toBe('low_confidence_name');
    expect(result.nameCandidates).toEqual(['Meena', 'Mina']);
  });

  it('recognizes What is due tomorrow query in English and Hindi', () => {
    expect(parseVoiceUtterance('What is due tomorrow?').intent).toBe('query_due_tomorrow');
    expect(parseVoiceUtterance('कल क्या देना है?').intent).toBe('query_due_tomorrow');
  });

  it('extracts Hindi Devanagari Meena order and slot details', () => {
    const first = parseVoiceUtterance('मीना का ब्लाउज शुक्रवार तक चाहिए, 500 एडवांस', {
      existingOrders: [],
      now: FIXED_NOW,
    });
    expect(first.extracted.customerName).toBe('Meena');
    expect(first.extracted.garmentType).toBe('Blouse');
    expect(first.extracted.advancePaid).toBe(500);
    expect(first.extracted.deliveryDate).toBe('2026-12-04');

    const slot = parseVoiceUtterance('बोट नेक, आस्तीन 10 इंच, कुल 1500', {
      isSlotFill: true,
      now: FIXED_NOW,
    });
    expect(slot.extracted.designNotes).toBe('Boat neck');
    expect(slot.extracted.measurements).toBe('Sleeve 10 inches');
    expect(slot.extracted.totalAmount).toBe(1500);
  });
});

describe('parseReviewVoiceCommand', () => {
  it('updates total, design, and delivery via natural language on review screen', () => {
    const totalCmd = parseReviewVoiceCommand('change total to 1800', FIXED_NOW);
    expect(totalCmd.action).toBe('update_fields');
    expect(totalCmd.updates.totalAmount).toBe(1800);

    const designCmd = parseReviewVoiceCommand('design V-neck', FIXED_NOW);
    expect(designCmd.action).toBe('update_fields');
    expect(designCmd.updates.designNotes).toBe('V-neck');
  });

  it('confirms save in English, Hinglish, and Hindi', () => {
    expect(parseReviewVoiceCommand('save order').action).toBe('confirm_save');
    expect(parseReviewVoiceCommand('haan save karo').action).toBe('confirm_save');
    expect(parseReviewVoiceCommand('सेव करो').action).toBe('confirm_save');
  });
});
