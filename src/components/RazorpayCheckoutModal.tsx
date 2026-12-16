import {
  Building2,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import {useState} from 'react';
import {RegistrationRecord} from '../types';

interface RazorpayCheckoutModalProps {
  isOpen: boolean;
  orderId: string;
  amount: number;
  registration: RegistrationRecord;
  isVerifying: boolean;
  onConfirmPayment: (method: string) => void;
  onClose: () => void;
}

const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI (GPay, PhonePe, Paytm)',
    icon: Smartphone,
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    icon: CreditCard,
  },
  {
    id: 'netbanking',
    label: 'Netbanking',
    icon: Building2,
  },
  {
    id: 'wallet',
    label: 'Wallets',
    icon: Wallet,
  },
];

export default function RazorpayCheckoutModal({
  isOpen,
  orderId,
  amount,
  registration,
  isVerifying,
  onConfirmPayment,
  onClose,
}: RazorpayCheckoutModalProps) {
  const [selectedMethod, setSelectedMethod] = useState('upi');

  if (!isOpen) {
    return null;
  }

  const amountInRupees = Math.round(amount / 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rzp-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden border border-black/10">
        <div className="bg-[#18181B] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight">
                Learn<span className="text-[#F4B400]">Zyloq</span>
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider bg-white/15 text-[#F4B400] px-2 py-0.5 rounded">
                Razorpay Test Mode
              </span>
            </div>
            <p
              id="rzp-modal-title"
              className="text-xs text-gray-300 mt-1 truncate max-w-[260px]"
            >
              Meta Ads Webinar · {registration.id}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl font-extrabold tabular-nums">
              ₹{amountInRupees}
            </span>
            <button
              type="button"
              onClick={onClose}
              disabled={isVerifying}
              className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
              aria-label="Close payment window"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="rounded-xl bg-[#FEFCF4] border border-black/[0.06] px-4 py-3 text-xs text-[#4B5563] space-y-1">
            <div className="flex justify-between gap-2">
              <span>Attendee</span>
              <span className="font-semibold text-[#18181B]">
                {registration.fullName}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Order ID</span>
              <span className="font-mono text-[11px] text-[#18181B]">
                {orderId}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2.5">
              Choose Payment Method
            </p>
            <div className="space-y-2">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const active = selectedMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#F4B400] bg-[#FFF8DF] text-[#18181B]'
                        : 'border-gray-200 hover:border-gray-300 text-[#374151]'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Icon
                        className={`w-4 h-4 ${
                          active ? 'text-[#B47B00]' : 'text-[#6B7280]'
                        }`}
                      />
                      {method.label}
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#F4B400]' : 'border-gray-300'
                      }`}
                    >
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-[#F4B400]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11.5px] text-[#6B7280] leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
            <span>
              Preview sandbox checkout is active because live{' '}
              <code>RAZORPAY_KEY_ID</code> / <code>RAZORPAY_KEY_SECRET</code>{' '}
              are not yet set in server Secrets.
            </span>
          </p>

          <button
            type="button"
            disabled={isVerifying}
            onClick={() => onConfirmPayment(selectedMethod)}
            className="w-full rounded-xl bg-[#F4B400] hover:bg-[#E0A300] disabled:opacity-60 text-[#18181B] font-bold text-sm py-3.5 transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            {isVerifying
              ? 'Verifying payment...'
              : `Pay ₹${amountInRupees} Now`}
          </button>
        </div>
      </div>
    </div>
  );
}
