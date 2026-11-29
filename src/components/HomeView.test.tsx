import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HomeView } from './HomeView';
import { TailoringOrder } from '../types/order';

const baseOrder: TailoringOrder = {
  id: 'ord-1',
  customerName: 'Kavita',
  garmentType: 'Salwar Suit',
  designNotes: '',
  measurements: '',
  deliveryDate: '2026-12-02',
  totalAmount: 1800,
  advancePaid: 800,
  balance: 1000,
  status: 'Confirmed',
  missingFields: [],
  createdAt: '2026-11-30T00:00:00.000Z',
  updatedAt: '2026-11-30T00:00:00.000Z',
};

function render(orders: TailoringOrder[]): string {
  return renderToStaticMarkup(
    <HomeView
      orders={orders}
      storageMode="local"
      language="en"
      speechEnabled
      toastMessage={null}
      onStartVoiceOrder={() => {}}
      onAskDueTomorrow={() => {}}
      onSelectOrder={() => {}}
      onResetDemo={() => {}}
      onToggleLanguage={() => {}}
      onToggleSpeech={() => {}}
    />
  );
}

describe('HomeView money display on the main screen', () => {
  it('shows the total and the advance when an advance was paid', () => {
    const html = render([baseOrder]);
    expect(html).toContain('Total ₹1,800');
    expect(html).toContain('Adv ₹800');
  });

  it('shows only the total when no advance was paid', () => {
    const html = render([{ ...baseOrder, advancePaid: 0, balance: 1800 }]);
    expect(html).toContain('Total ₹1,800');
    expect(html).not.toContain('Adv ₹');
  });

  it('shows the advance and a pending total when the total is not yet known', () => {
    const html = render([
      { ...baseOrder, totalAmount: null, advancePaid: 500, balance: null },
    ]);
    expect(html).toContain('Adv ₹500');
    expect(html).toContain('Total pending');
  });

  it('shows only a pending total when nothing has been recorded', () => {
    const html = render([
      { ...baseOrder, totalAmount: null, advancePaid: 0, balance: null },
    ]);
    expect(html).toContain('Total pending');
    expect(html).not.toContain('Adv ₹');
  });
});
