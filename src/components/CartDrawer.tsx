import React, { useMemo, useState } from 'react';
import { CheckCircle2, Lock, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, OrderReceipt } from '../types/education';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  studentName: string;
  studentEmail: string;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onCompleteCheckout: (payload: {
    buyerName: string;
    buyerEmail: string;
    promoApplied: boolean;
    totalUsd: number;
  }) => OrderReceipt;
  onGoToDashboard: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  studentName,
  studentEmail,
  onClose,
  onRemoveItem,
  onCompleteCheckout,
  onGoToDashboard
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [buyerName, setBuyerName] = useState(studentName);
  const [buyerEmail, setBuyerEmail] = useState(studentEmail);
  const [confirmedReceipt, setConfirmedReceipt] = useState<OrderReceipt | null>(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.priceUsd, 0),
    [items]
  );

  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const totalUsd = Math.max(0, subtotal - discount);

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === 'GLOBAL20') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try GLOBAL20 for 20% scholar tuition savings.');
    }
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const receipt = onCompleteCheckout({
      buyerName: buyerName.trim() || studentName,
      buyerEmail: buyerEmail.trim() || studentEmail,
      promoApplied,
      totalUsd
    });
    setConfirmedReceipt(receipt);
    setPromoApplied(false);
    setPromoCode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Enrollment bag and checkout"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-slate-200 shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Enrollment Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedReceipt(null);
              onClose();
            }}
            aria-label="Close enrollment bag"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {confirmedReceipt ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Order #{confirmedReceipt.orderNumber} Confirmed</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Your enrollment and account entitlements are active immediately inside your
                  Student Dashboard.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Order Reference</span>
                  <span className="font-mono text-slate-900">{confirmedReceipt.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Billing Type</span>
                  <span className="text-slate-900">{confirmedReceipt.billingType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Items</span>
                  <span className="text-slate-900 text-right max-w-[200px]">
                    {confirmedReceipt.itemsSummary}
                  </span>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between font-semibold">
                  <span className="text-slate-900">Total Paid</span>
                  <span className="font-mono text-slate-900 tabular-nums">
                    ${confirmedReceipt.totalUsd}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedReceipt(null);
                  onClose();
                  onGoToDashboard();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Open Student Dashboard
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <ShoppingBag className="w-10 h-10 text-slate-300" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-slate-900">
                Your enrollment bag is empty
              </p>
              <p className="text-sm text-slate-500 max-w-xs">
                Add any individual course or choose a Global Pro subscription to unlock full
                access.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-slate-200 border-b border-slate-200">
                {items.map((item) => (
                  <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
                        ${item.priceUsd}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label htmlFor="promo-code" className="block text-xs font-medium text-slate-700">
                  Scholarship or Promo Code (try <span className="font-mono">GLOBAL20</span>)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="GLOBAL20"
                    className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-xs text-emerald-700 font-medium">
                    20% scholar tuition discount applied (-${discount}).
                  </p>
                )}
                {promoError && <p className="text-xs text-red-600">{promoError}</p>}
              </form>

              <form id="checkout-form" onSubmit={handleSubmitCheckout} className="space-y-4">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Learner Billing Details
                </h3>
                <div>
                  <label htmlFor="buyer-name" className="block text-xs text-slate-600 mb-1">
                    Full Name (appears on Certificates)
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
                <div>
                  <label htmlFor="buyer-email" className="block text-xs text-slate-600 mb-1">
                    Receipt &amp; Portal Email
                  </label>
                  <input
                    id="buyer-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {!confirmedReceipt && items.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${subtotal}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-700">
                  <span>Scholar Discount (20%)</span>
                  <span className="font-mono tabular-nums">-${discount}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Due</span>
                <span className="font-mono text-base tabular-nums">${totalUsd}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              Complete Enrollment · ${totalUsd}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
