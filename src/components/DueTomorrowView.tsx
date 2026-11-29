import { ArrowLeft, CalendarClock } from 'lucide-react';
import { TailoringOrder, UiLanguage } from '../types/order';
import { formatReadableDate, getTomorrowISO } from '../utils/dateResolver';

interface DueTomorrowViewProps {
  orders: TailoringOrder[];
  language: UiLanguage;
  onBack: () => void;
  onSelectOrder: (order: TailoringOrder) => void;
}

export function DueTomorrowView({
  orders,
  language,
  onBack,
  onSelectOrder,
}: DueTomorrowViewProps) {
  const isHindi = language === 'hi';
  const tomorrowISO = getTomorrowISO();
  const dueOrders = orders.filter((o) => o.deliveryDate === tomorrowISO);
  const totalBalanceDue = dueOrders.reduce((sum, o) => sum + (o.balance ?? 0), 0);

  return (
    <div className="main-content screen-enter">
      <div className="sheet-top">
        <button type="button" className="icon-text-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>{isHindi ? 'होम' : 'Home'}</span>
        </button>
        <span className="count-badge">{dueOrders.length} due</span>
      </div>

      <div className="hero-card" style={{ padding: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
          <CalendarClock size={20} color="#b84a1c" />
          <span>
            {isHindi ? 'कल की डिलीवरी' : 'Due tomorrow'} — {formatReadableDate(tomorrowISO)}
          </span>
        </div>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {dueOrders.length === 0
            ? 'No orders scheduled for tomorrow.'
            : `${dueOrders.length} order(s) scheduled • ₹${totalBalanceDue.toLocaleString('en-IN')} total balance to collect`}
        </div>
      </div>

      <div className="orders-list">
        {dueOrders.map((order) => (
          <button
            key={order.id}
            type="button"
            className="order-card"
            onClick={() => onSelectOrder(order)}
          >
            <div className="order-card-top">
              <div>
                <div className="order-customer">{order.customerName}</div>
                <div className="order-garment">
                  {order.garmentType}
                  {order.designNotes ? ` • ${order.designNotes}` : ''}
                </div>
              </div>
              <span className="status-badge confirmed">{order.status}</span>
            </div>
            <div className="order-card-meta">
              <span>{order.measurements || 'No measurements noted'}</span>
              {order.balance === null ? (
                <span className="balance-due">Total pending</span>
              ) : order.balance > 0 ? (
                <span className="balance-due">₹{order.balance.toLocaleString('en-IN')} due</span>
              ) : (
                <span className="balance-paid">Paid</span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
