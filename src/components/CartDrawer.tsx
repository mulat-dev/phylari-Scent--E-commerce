import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { PERFUMES, type Perfume } from '../data/perfumes';
import {
  BANK_ACCOUNTS,
  PaymentSelector,
  type PaymentDetailsState,
  type PaymentMethod,
} from './PaymentSelector';

export interface CartItem {
  perfumeId: string;
  sizeType: 'full' | 'travel';
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (perfumeId: string, sizeType: 'full' | 'travel', delta: number) => void;
  onRemoveItem: (perfumeId: string, sizeType: 'full' | 'travel') => void;
  onClearCart: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  returnFocusRef,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [selectedVial, setSelectedVial] = useState<string>('creed-aventus');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('telebirr');
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsState>({
    telebirrPhone: '',
    telebirrRef: '',
    mpesaPhone: '',
    selectedBankId: 'cbe',
    bankReference: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    codPhone: '',
  });
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    vialName: string;
    customerName: string;
    paymentSummary: string;
    paymentStatus: string;
    paymentReference: string;
  } | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isAuthorizing) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isAuthorizing]);

  const handleClose = () => {
    if (isAuthorizing) return;
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
    window.setTimeout(() => {
      returnFocusRef.current?.focus();
    }, 10);
  };

  if (!isOpen) return null;

  const perfumeMap = new Map<string, Perfume>(PERFUMES.map((p) => [p.id, p]));

  const detailedItems = items
    .map((item) => {
      const product = perfumeMap.get(item.perfumeId);
      if (!product) return null;
      const unitPrice = item.sizeType === 'full' ? product.price : product.travelPrice;
      const volumeMl = item.sizeType === 'full' ? product.volumeMl : product.travelVolumeMl;
      return {
        ...item,
        product,
        unitPrice,
        volumeMl,
        lineTotal: unitPrice * item.qty,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const hasFullBottle = detailedItems.some((item) => item.sizeType === 'full');
  const vialPerfume = perfumeMap.get(selectedVial) ?? PERFUMES[0];

  const updatePaymentDetails = (next: Partial<PaymentDetailsState>) => {
    setPaymentDetails((prev) => ({ ...prev, ...next }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !shippingAddress.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please complete all recipient and delivery fields to confirm your order.');
      return;
    }

    if (paymentMethod === 'telebirr' && paymentDetails.telebirrPhone.trim().length < 7) {
      setFormError('Please enter a valid Telebirr mobile number.');
      return;
    }
    if (paymentMethod === 'mpesa' && paymentDetails.mpesaPhone.trim().length < 7) {
      setFormError('Please enter a valid M-Pesa registered phone number.');
      return;
    }
    if (paymentMethod === 'bank' && !paymentDetails.bankReference.trim()) {
      setFormError('Please enter your bank transfer reference or slip number.');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = paymentDetails.cardNumber.replace(/\D/g, '');
      if (digits.length < 13 || paymentDetails.cardExpiry.length < 5 || paymentDetails.cardCvv.length < 3) {
        setFormError('Please enter a valid card number, expiry date (MM/YY), and CVV.');
        return;
      }
    }
    if (paymentMethod === 'cod' && paymentDetails.codPhone.trim().length < 7) {
      setFormError('Please enter a contact phone number for Cash on Delivery.');
      return;
    }

    setFormError(null);

    const finalizeOrder = () => {
      const orderNum = `PS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const randCode = Math.floor(100000 + Math.random() * 900000);
      let paymentSummary = '';
      let paymentStatus = '';
      let paymentReference = '';

      if (paymentMethod === 'telebirr') {
        paymentSummary = `Telebirr (${paymentDetails.telebirrPhone.trim()})`;
        paymentStatus = 'Paid via Telebirr';
        paymentReference = paymentDetails.telebirrRef.trim() || `TB${randCode}`;
      } else if (paymentMethod === 'mpesa') {
        paymentSummary = `M-Pesa (${paymentDetails.mpesaPhone.trim()})`;
        paymentStatus = 'Paid via M-Pesa';
        paymentReference = `MP${randCode}`;
      } else if (paymentMethod === 'bank') {
        const bank =
          BANK_ACCOUNTS.find((b) => b.id === paymentDetails.selectedBankId) ?? BANK_ACCOUNTS[0];
        paymentSummary = `Bank Transfer · ${bank.bankName}`;
        paymentStatus = 'Awaiting Bank Verification';
        paymentReference = paymentDetails.bankReference.trim();
      } else if (paymentMethod === 'card') {
        const last4 = paymentDetails.cardNumber.replace(/\D/g, '').slice(-4);
        paymentSummary = `Card ending •••• ${last4}`;
        paymentStatus = 'Paid by Card';
        paymentReference = `AUTH-${randCode}`;
      } else {
        paymentSummary = `Cash on Delivery (${paymentDetails.codPhone.trim()})`;
        paymentStatus = 'Pay on Delivery';
        paymentReference = `COD-${randCode}`;
      }

      setConfirmedOrder({
        orderId: orderNum,
        total: subtotal,
        vialName: hasFullBottle ? `${vialPerfume.brand} ${vialPerfume.name}` : 'None',
        customerName: customerName.trim(),
        paymentSummary,
        paymentStatus,
        paymentReference,
      });
      setIsAuthorizing(false);
      onClearCart();
      setStep('confirmed');
    };

    if (paymentMethod === 'telebirr' || paymentMethod === 'mpesa') {
      setIsAuthorizing(true);
      window.setTimeout(finalizeOrder, 750);
    } else {
      finalizeOrder();
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-inverse-surface/40"
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed top-0 right-0 z-50 w-full max-w-lg h-full bg-surface-container-lowest border-l border-outline-variant shadow-xl flex flex-col"
      >
        <header className="flex items-center justify-between p-6 border-b border-outline-variant">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                disabled={isAuthorizing}
                onClick={() => {
                  setFormError(null);
                  setStep('bag');
                }}
                aria-label="Back to bag"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2
              id="cart-drawer-title"
              className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface"
            >
              {step === 'bag' && 'Your Bag'}
              {step === 'checkout' && 'Checkout & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            disabled={isAuthorizing}
            onClick={handleClose}
            aria-label="Close bag drawer"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {step === 'bag' && (
          <>
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {detailedItems.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-3">
                  <p className="text-sm text-on-surface-variant">
                    Your bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-primary text-primary font-bold text-sm hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                  >
                    Browse brand fragrances
                  </button>
                </div>
              ) : (
                <>
                  {detailedItems.map((item) => (
                    <div
                      key={`${item.perfumeId}-${item.sizeType}`}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant"
                    >
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.6px] text-secondary truncate">
                          {item.product.brand}
                        </span>
                        <span className="font-bold text-base text-on-surface truncate">
                          {item.product.name}
                        </span>
                        <span className="font-mono text-xs text-on-surface-variant">
                          {item.volumeMl} ml · {item.product.concentration}
                        </span>
                        <span className="font-mono text-[13px] font-medium text-primary tabular-nums pt-0.5">
                          ${item.lineTotal.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          onClick={() => onUpdateQty(item.perfumeId, item.sizeType, -1)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center font-mono text-[13px] tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          onClick={() => onUpdateQty(item.perfumeId, item.sizeType, 1)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.product.name} from bag`}
                          onClick={() => onRemoveItem(item.perfumeId, item.sizeType)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ml-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {hasFullBottle && (
                    <div className="mt-2 p-4 rounded-xl bg-secondary-container/40 border border-outline-variant flex flex-col gap-2">
                      <label
                        htmlFor="complimentary-vial-select"
                        className="text-xs font-bold tracking-[0.2px] text-on-secondary-container"
                      >
                        Complimentary 2 ml sample vial (included)
                      </label>
                      <select
                        id="complimentary-vial-select"
                        value={selectedVial}
                        onChange={(e) => setSelectedVial(e.target.value)}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-xs font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary"
                      >
                        {PERFUMES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.brand} — {p.name} (2 ml Sample, $0.00)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </>
              )}
            </div>

            <footer className="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3.5">
              <div className="flex items-center justify-between text-xs text-on-surface-variant">
                <span>Accepted: Telebirr · M-Pesa · Bank · Card · COD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-on-surface">Subtotal</span>
                <span className="font-mono text-base text-primary font-bold tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={detailedItems.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm tracking-[0.25px] hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
              >
                <span>Proceed to checkout</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </footer>
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium border border-error/30"
                >
                  {formError}
                </div>
              )}

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-1.5 text-xs">
                <div className="flex justify-between font-bold text-on-surface">
                  <span>Order summary ({detailedItems.reduce((a, b) => a + b.qty, 0)} items)</span>
                  <span className="font-mono tabular-nums text-primary">${subtotal.toFixed(2)}</span>
                </div>
                {hasFullBottle && (
                  <span className="text-on-surface-variant">
                    Includes complimentary 2 ml {vialPerfume.brand} {vialPerfume.name} sample
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-name" className="text-xs font-bold text-on-surface">
                    Full name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Dawit Bekele"
                    className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-email" className="text-xs font-bold text-on-surface">
                    Email for receipt
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="dawit@example.com"
                    className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-address" className="text-xs font-bold text-on-surface">
                    Delivery address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Bole Atlas Road, Bldg 4"
                    className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-postal" className="text-xs font-bold text-on-surface">
                    City &amp; area
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Addis Ababa"
                    className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>

              <PaymentSelector
                method={paymentMethod}
                onMethodChange={(m) => {
                  setFormError(null);
                  setPaymentMethod(m);
                }}
                details={paymentDetails}
                onDetailsChange={updatePaymentDetails}
                subtotal={subtotal}
              />
            </div>

            <footer className="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-on-surface">Total due</span>
                <span className="font-mono text-base text-primary font-bold tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                disabled={isAuthorizing}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm tracking-[0.25px] hover:bg-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
              >
                <span>
                  {isAuthorizing
                    ? paymentMethod === 'telebirr'
                      ? 'Sending Telebirr prompt...'
                      : 'Sending M-Pesa STK push...'
                    : paymentMethod === 'telebirr'
                    ? 'Pay with Telebirr'
                    : paymentMethod === 'mpesa'
                    ? 'Pay with M-Pesa'
                    : paymentMethod === 'bank'
                    ? 'Confirm Bank Transfer'
                    : paymentMethod === 'card'
                    ? 'Pay by Card'
                    : 'Place COD Order'}
                </span>
                {!isAuthorizing && <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />}
              </button>
            </footer>
          </form>
        )}

        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-5 pt-4">
              <div className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-secondary tabular-nums">
                  ORDER #{confirmedOrder.orderId} CONFIRMED
                </span>
                <h3 className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface">
                  Preparing your boutique order
                </h3>
                <p className="text-sm leading-[22px] text-on-surface-variant">
                  Thank you, {confirmedOrder.customerName}. Your fragrances are being gift-wrapped in Phylari Scent presentation packaging with climate-protected courier tracking.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">Amount</span>
                  <span className="font-mono font-bold text-on-surface tabular-nums">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">Payment method</span>
                  <span className="font-medium text-on-surface text-right">
                    {confirmedOrder.paymentSummary}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">Payment status</span>
                  <span className="font-semibold text-secondary text-right">
                    {confirmedOrder.paymentStatus}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">Reference</span>
                  <span className="font-mono text-on-surface tabular-nums">
                    {confirmedOrder.paymentReference}
                  </span>
                </div>
                {confirmedOrder.vialName !== 'None' && (
                  <div className="flex justify-between gap-4">
                    <span className="text-on-surface-variant">Complimentary sample</span>
                    <span className="font-medium text-on-surface text-right">
                      {confirmedOrder.vialName} (2 ml)
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
            >
              Return to catalog
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
