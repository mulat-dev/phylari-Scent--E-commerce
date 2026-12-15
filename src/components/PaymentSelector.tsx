import { useState } from 'react';
import { Banknote, Building2, Check, Copy, CreditCard, Smartphone } from 'lucide-react';

export type PaymentMethod = 'telebirr' | 'mpesa' | 'bank' | 'card' | 'cod';

export interface BankAccountOption {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  branchOrSwift: string;
}

export const BANK_ACCOUNTS: BankAccountOption[] = [
  {
    id: 'cbe',
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountNumber: '1000482910457',
    accountHolder: 'Phylari Scent Trading PLC',
    branchOrSwift: 'SWIFT: CBETETAA',
  },
  {
    id: 'awash',
    bankName: 'Awash Bank',
    accountNumber: '0132089412500',
    accountHolder: 'Phylari Scent Trading PLC',
    branchOrSwift: 'SWIFT: AWINETAA',
  },
  {
    id: 'kcb',
    bankName: 'KCB Bank',
    accountNumber: '1294850127',
    accountHolder: 'Phylari Scent Boutique',
    branchOrSwift: 'Paybill / Branch: Moi Ave',
  },
  {
    id: 'equity',
    bankName: 'Equity Bank',
    accountNumber: '0480291847120',
    accountHolder: 'Phylari Scent Boutique',
    branchOrSwift: 'SWIFT: EQBLKENA',
  },
];

export interface PaymentDetailsState {
  telebirrPhone: string;
  telebirrRef: string;
  mpesaPhone: string;
  selectedBankId: string;
  bankReference: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  codPhone: string;
}

interface PaymentSelectorProps {
  method: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  details: PaymentDetailsState;
  onDetailsChange: (next: Partial<PaymentDetailsState>) => void;
  subtotal: number;
}

const METHOD_OPTIONS: {
  id: PaymentMethod;
  label: string;
  icon: typeof Smartphone;
}[] = [
  { id: 'telebirr', label: 'Telebirr', icon: Smartphone },
  { id: 'mpesa', label: 'M-Pesa', icon: Smartphone },
  { id: 'bank', label: 'Bank Account', icon: Building2 },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
];

export function PaymentSelector({
  method,
  onMethodChange,
  details,
  onDetailsChange,
  subtotal,
}: PaymentSelectorProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedBank =
    BANK_ACCOUNTS.find((b) => b.id === details.selectedBankId) ?? BANK_ACCOUNTS[0];

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  return (
    <div className="flex flex-col gap-3 pt-2 border-t border-outline-variant">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-on-surface uppercase tracking-[0.4px]">
          Payment Method
        </span>
        <span className="font-mono text-xs text-secondary tabular-nums">
          Due: ${subtotal.toFixed(2)}
        </span>
      </div>

      {/* Method Selector Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 gap-2"
        role="group"
        aria-label="Select payment method"
      >
        {METHOD_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = method === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onMethodChange(opt.id)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* TELEBIRR */}
      {method === 'telebirr' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-on-surface">Telebirr Merchant Pay</span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                Merchant ID: 882410 · USSD *127#
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('telebirr-id', '882410')}
              className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-[11px] font-semibold text-on-surface hover:bg-surface-container cursor-pointer"
            >
              {copiedKey === 'telebirr-id' ? (
                <>
                  <Check className="w-3 h-3 text-success" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="telebirr-phone" className="text-xs font-bold text-on-surface">
              Telebirr mobile number
            </label>
            <input
              id="telebirr-phone"
              type="tel"
              required
              value={details.telebirrPhone}
              onChange={(e) => onDetailsChange({ telebirrPhone: e.target.value })}
              placeholder="+251 911 234 567"
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="telebirr-ref" className="text-xs font-bold text-on-surface">
              Transaction ID (optional if paying via prompt)
            </label>
            <input
              id="telebirr-ref"
              type="text"
              value={details.telebirrRef}
              onChange={(e) => onDetailsChange({ telebirrRef: e.target.value })}
              placeholder="e.g. BHG482910K"
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-xs"
            />
          </div>
        </div>
      )}

      {/* M-PESA */}
      {method === 'mpesa' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-on-surface">M-Pesa Express / Paybill</span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                Paybill: 541908 · Account: PHYLARI
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('mpesa-paybill', '541908')}
              className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-[11px] font-semibold text-on-surface hover:bg-surface-container cursor-pointer"
            >
              {copiedKey === 'mpesa-paybill' ? (
                <>
                  <Check className="w-3 h-3 text-success" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>Copy Paybill</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mpesa-phone" className="text-xs font-bold text-on-surface">
              M-Pesa registered phone number
            </label>
            <input
              id="mpesa-phone"
              type="tel"
              required
              value={details.mpesaPhone}
              onChange={(e) => onDetailsChange({ mpesaPhone: e.target.value })}
              placeholder="+254 712 345 678"
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm"
            />
            <span className="text-[11px] text-on-surface-variant">
              An M-Pesa STK prompt will be sent to your handset to enter your PIN.
            </span>
          </div>
        </div>
      )}

      {/* BANK ACCOUNT TRANSFER */}
      {method === 'bank' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="bank-select" className="text-xs font-bold text-on-surface">
              Select destination bank account
            </label>
            <select
              id="bank-select"
              value={selectedBank.id}
              onChange={(e) => onDetailsChange({ selectedBankId: e.target.value })}
              className="min-h-[42px] px-3 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-xs font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary"
            >
              {BANK_ACCOUNTS.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.bankName}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-xs font-bold text-on-surface truncate">
                {selectedBank.accountHolder}
              </span>
              <span className="font-mono text-sm font-semibold text-secondary tabular-nums">
                {selectedBank.accountNumber}
              </span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                {selectedBank.branchOrSwift}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('bank-acct', selectedBank.accountNumber)}
              className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-surface-container-low border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container shrink-0 cursor-pointer"
            >
              {copiedKey === 'bank-acct' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="bank-ref" className="text-xs font-bold text-on-surface">
              Transfer reference / slip number
            </label>
            <input
              id="bank-ref"
              type="text"
              required
              value={details.bankReference}
              onChange={(e) => onDetailsChange({ bankReference: e.target.value })}
              placeholder="e.g. FT2634819204"
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm"
            />
          </div>
        </div>
      )}

      {/* CREDIT / DEBIT CARD */}
      {method === 'card' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="card-number" className="text-xs font-bold text-on-surface">
              Card number (Visa / Mastercard)
            </label>
            <input
              id="card-number"
              type="text"
              inputMode="numeric"
              required
              value={details.cardNumber}
              onChange={(e) =>
                onDetailsChange({ cardNumber: formatCardNumber(e.target.value) })
              }
              placeholder="4242 4242 4242 4242"
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm tabular-nums"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="card-expiry" className="text-xs font-bold text-on-surface">
                Expiry (MM/YY)
              </label>
              <input
                id="card-expiry"
                type="text"
                inputMode="numeric"
                required
                value={details.cardExpiry}
                onChange={(e) =>
                  onDetailsChange({ cardExpiry: formatExpiry(e.target.value) })
                }
                placeholder="08/29"
                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="card-cvv" className="text-xs font-bold text-on-surface">
                Security code
              </label>
              <input
                id="card-cvv"
                type="password"
                inputMode="numeric"
                maxLength={4}
                required
                value={details.cardCvv}
                onChange={(e) =>
                  onDetailsChange({
                    cardCvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                  })
                }
                placeholder="123"
                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm tabular-nums"
              />
            </div>
          </div>
        </div>
      )}

      {/* CASH ON DELIVERY */}
      {method === 'cod' && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-on-surface">Cash or Mobile Pay on Delivery</span>
            <span className="font-mono text-secondary font-medium tabular-nums">
              Free courier
            </span>
          </div>
          <p className="text-xs leading-[18px] text-on-surface-variant">
            Pay <span className="font-mono font-bold text-on-surface">${subtotal.toFixed(2)}</span> via cash, Telebirr, or M-Pesa directly to our boutique courier upon sealed delivery.
          </p>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cod-phone" className="text-xs font-bold text-on-surface">
              Courier contact phone number
            </label>
            <input
              id="cod-phone"
              type="tel"
              required
              value={details.codPhone}
              onChange={(e) => onDetailsChange({ codPhone: e.target.value })}
              placeholder="+251 911 234 567"
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary font-mono text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
