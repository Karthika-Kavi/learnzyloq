import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Globe,
  Languages,
  Loader2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {
  LEARNING_OUTCOMES,
  NEXT_STEPS,
  ROLE_OPTIONS,
  WEBINAR_FAQS,
} from '../data/webinarData';
import {CreateOrderResponse, RegistrationRecord} from '../types';
import {loadRazorpayScript} from '../utils/razorpay';
import RazorpayCheckoutModal from './RazorpayCheckoutModal';

const ACTIVE_REG_ID_KEY = 'learnzyloq_active_registration_id';

export default function WebinarRegistrationPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [paymentHint, setPaymentHint] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [razorpayConfigured, setRazorpayConfigured] = useState<boolean | null>(
    null,
  );

  const [demoOrder, setDemoOrder] = useState<{
    orderId: string;
    amount: number;
  } | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeRegistration, setActiveRegistration] =
    useState<RegistrationRecord | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function hydrateState() {
      try {
        const healthRes = await fetch('/api/health');
        if (healthRes.ok && !cancelled) {
          const healthData = (await healthRes.json()) as {
            razorpayConfigured?: boolean;
          };
          setRazorpayConfigured(Boolean(healthData.razorpayConfigured));
        }
      } catch {
        // Ignore network error during initial health check
      }

      try {
        const savedId = localStorage.getItem(ACTIVE_REG_ID_KEY);
        if (!savedId) {
          return;
        }
        const regRes = await fetch(
          `/api/registrations/${encodeURIComponent(savedId)}`,
        );
        if (regRes.ok && !cancelled) {
          const data = (await regRes.json()) as {
            registration?: RegistrationRecord;
          };
          if (data.registration) {
            setActiveRegistration(data.registration);
          }
        } else if (regRes.status === 404) {
          localStorage.removeItem(ACTIVE_REG_ID_KEY);
        }
      } catch {
        // Ignore hydration errors
      }
    }

    hydrateState();
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById('registration-form');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const verifyPaymentOnServer = async (payload: {
    registrationId: string;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature?: string;
  }) => {
    const verifyRes = await fetch('/api/payments/verify', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    });
    const verifyData = (await verifyRes.json()) as {
      verified?: boolean;
      registration?: RegistrationRecord;
      error?: string;
    };

    if (!verifyRes.ok || !verifyData.verified || !verifyData.registration) {
      throw new Error(
        verifyData.error || 'Payment verification failed on server.',
      );
    }

    setActiveRegistration(verifyData.registration);
    setPaymentError(null);
  };

  const startRazorpayCheckout = async (targetReg?: RegistrationRecord) => {
    const registration = targetReg || activeRegistration;
    if (!registration) {
      setPaymentHint(true);
      scrollToForm();
      return;
    }

    if (registration.paymentStatus === 'paid') {
      scrollToForm();
      return;
    }

    setPaymentError(null);
    setIsProcessingPayment(true);

    try {
      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({registrationId: registration.id}),
      });
      const orderData = (await orderRes.json()) as CreateOrderResponse & {
        error?: string;
      };

      if (!orderRes.ok || !orderData.orderId) {
        throw new Error(
          orderData.error || 'Could not initiate Razorpay payment order.',
        );
      }

      if (orderData.registration) {
        setActiveRegistration(orderData.registration);
      }

      if (orderData.mode === 'demo' || !orderData.keyId) {
        setIsProcessingPayment(false);
        setDemoOrder({
          orderId: orderData.orderId,
          amount: orderData.amount,
        });
        return;
      }

      await loadRazorpayScript();

      if (!window.Razorpay) {
        throw new Error('Razorpay Checkout is unavailable in this browser.');
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'LearnZyloq',
        description: `Meta Ads Webinar Registration (${registration.id})`,
        order_id: orderData.orderId,
        prefill: {
          name: registration.fullName,
          email: registration.email,
          contact: registration.mobile,
        },
        notes: {
          registrationId: registration.id,
          role: registration.role,
        },
        theme: {
          color: '#F4B400',
        },
        handler: async (response) => {
          try {
            setIsProcessingPayment(true);
            await verifyPaymentOnServer({
              registrationId: registration.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
          } catch (err) {
            setPaymentError(
              err instanceof Error
                ? err.message
                : 'Unable to verify your payment.',
            );
          } finally {
            setIsProcessingPayment(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessingPayment(false);
            setPaymentError(
              'Payment window was closed. You can retry payment anytime below.',
            );
          },
        },
      });

      rzp.on('payment.failed', (resp) => {
        setIsProcessingPayment(false);
        setPaymentError(
          resp.error?.description ||
            'Razorpay payment failed. Please try again.',
        );
      });

      rzp.open();
    } catch (err) {
      setIsProcessingPayment(false);
      setPaymentError(
        err instanceof Error
          ? err.message
          : 'Failed to start Razorpay checkout.',
      );
    }
  };

  const handleConfirmDemoPayment = async (method: string) => {
    if (!activeRegistration || !demoOrder) {
      return;
    }
    setIsProcessingPayment(true);
    setPaymentError(null);
    try {
      const randomToken = Math.random().toString(36).slice(2, 10).toUpperCase();
      await verifyPaymentOnServer({
        registrationId: activeRegistration.id,
        razorpay_order_id: demoOrder.orderId,
        razorpay_payment_id: `pay_demo_${method}_${randomToken}`,
      });
      setDemoOrder(null);
    } catch (err) {
      setPaymentError(
        err instanceof Error ? err.message : 'Test payment verification failed.',
      );
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handlePayNowClick = () => {
    if (!activeRegistration) {
      setPaymentHint(true);
      scrollToForm();
      return;
    }
    startRazorpayCheckout(activeRegistration);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const cleanedMobile = mobile.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (cleanedMobile.length !== 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!role) {
      nextErrors.role = 'Please select your current role.';
    }
    if (!consent) {
      nextErrors.consent =
        'Please agree to receive registration-related communications.';
    }

    setErrors(nextErrors);
    setApiError(null);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          mobile: cleanedMobile,
          role,
          consent,
        }),
      });

      const data = (await res.json()) as {
        registration?: RegistrationRecord;
        error?: string;
      };

      if (!res.ok || !data.registration) {
        setApiError(
          data.error || 'Could not complete registration. Please try again.',
        );
        return;
      }

      try {
        localStorage.setItem(ACTIVE_REG_ID_KEY, data.registration.id);
      } catch {
        // Ignore storage write error
      }

      setActiveRegistration(data.registration);
      setFullName('');
      setEmail('');
      setMobile('');
      setRole('');
      setConsent(false);
      setPaymentHint(false);
      setPaymentError(null);
    } catch {
      setApiError(
        'Network error while connecting to the server. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterAnother = () => {
    try {
      localStorage.removeItem(ACTIVE_REG_ID_KEY);
    } catch {
      // Ignore storage error
    }
    setActiveRegistration(null);
    setDemoOrder(null);
    setPaymentError(null);
    setApiError(null);
    setErrors({});
  };

  const isPaid = activeRegistration?.paymentStatus === 'paid';

  return (
    <div>
      {/* Section 1: Meet the Founder Hero */}
      <section className="bg-[#FEFCF4] border-b border-black/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <div className="w-full max-w-[380px] aspect-[4/5] rounded-[24px] border-[3px] border-[#F4B400] overflow-hidden shadow-[0_14px_38px_rgba(244,180,0,0.14)] bg-[#FEFCF4]">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-12_at_2.21.50_PM_e95788e0.jpeg"
                  alt="Sowmiya Madhu, MBA — Founder and Managing Director of Zyloq"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_42%]"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
                MEET THE FOUNDER
              </p>
              <h1 className="text-4xl sm:text-[46px] font-extrabold tracking-tight leading-[1.12] mt-3 text-[#18181B]">
                Sowmiya Madhu, <span className="text-[#F4B400]">MBA</span>
              </h1>
              <p className="text-[17px] font-bold text-[#18181B] mt-3">
                Founder and Managing Director of Zyloq
              </p>
              <div className="w-14 h-[3.5px] bg-[#F4B400] rounded-full my-6" />
              <p className="text-[18px] sm:text-[20px] text-[#4B5563] leading-[1.6] max-w-xl">
                &ldquo;Learn practical digital marketing concepts through
                LearnZyloq&apos;s structured, beginner-friendly learning
                experience.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Webinar Registration Fee Card */}
      <section className="bg-white pt-14 md:pt-16 pb-6 px-5 sm:px-8">
        <div className="max-w-[720px] mx-auto rounded-[24px] border-[1.5px] border-[#F4B400] bg-gradient-to-b from-[#FFF6D6] to-[#FFEFB5] px-6 sm:px-12 py-11 sm:py-12 text-center shadow-[0_8px_30px_rgba(244,180,0,0.08)]">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
            WEBINAR REGISTRATION FEE
          </p>
          <div className="text-[52px] sm:text-[58px] font-extrabold text-[#18181B] leading-none tracking-tight tabular-nums mt-4 mb-7">
            ₹199
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
            <span className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-[13.5px] font-semibold text-[#18181B] shadow-[0_2px_8px_rgba(0,0,0,0.04)] whitespace-nowrap">
              <Globe className="w-4 h-4 text-[#F4B400] shrink-0" />
              Online Learning
            </span>
            <span className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-[13.5px] font-semibold text-[#18181B] shadow-[0_2px_8px_rgba(0,0,0,0.04)] whitespace-nowrap">
              <Languages className="w-4 h-4 text-[#F4B400] shrink-0" />
              Tamil and English
            </span>
            <span className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-[13.5px] font-semibold text-[#18181B] shadow-[0_2px_8px_rgba(0,0,0,0.04)] whitespace-nowrap">
              <Users className="w-4 h-4 text-[#F4B400] shrink-0" />
              Beginner-Friendly Session
            </span>
          </div>

          {isPaid ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white font-semibold text-[15px] px-8 py-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Payment Completed · ₹199
            </div>
          ) : (
            <button
              type="button"
              disabled={isProcessingPayment}
              onClick={handlePayNowClick}
              className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-[15px] px-9 py-3 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] ${
                activeRegistration
                  ? 'bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] shadow-[0_4px_14px_rgba(244,180,0,0.28)]'
                  : 'bg-[#F4D066] hover:bg-[#EFC752] text-[#7D6622]'
              }`}
            >
              {isProcessingPayment ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Opening Razorpay...
                </>
              ) : (
                'Pay Now - ₹199'
              )}
            </button>
          )}

          <p className="text-[13px] text-[#4B5563] mt-4">
            {isPaid
              ? 'Your seat is confirmed. Payment details are saved below.'
              : activeRegistration
                ? 'Registration complete! Click Pay Now above or below to pay via Razorpay.'
                : 'Complete the registration form below, then pay ₹199 securely via Razorpay.'}
          </p>
          {paymentHint && !activeRegistration && (
            <p className="text-[13px] font-semibold text-[#926000] mt-2">
              Please submit your registration details below first to unlock
              Razorpay payment.
            </p>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-[14.5px] text-[#4B5563] mt-10 text-center">
          <Calendar className="w-4 h-4 text-[#F4B400] shrink-0" />
          <span>
            Register your details and pay ₹199 to confirm your upcoming session
            seat.
          </span>
        </div>
      </section>

      {/* Section 3: Registration Form & Post-Registration Razorpay Checkout */}
      <section
        id="registration-form"
        className="bg-white pt-6 pb-20 px-5 sm:px-8 scroll-mt-24"
      >
        <div className="max-w-[720px] mx-auto bg-white rounded-[24px] border border-black/[0.06] shadow-[0_8px_36px_rgba(0,0,0,0.045)] p-7 sm:p-10">
          {activeRegistration ? (
            <div className="py-2">
              <div className="text-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    isPaid
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-[#FFF6D6] text-[#B47B00]'
                  }`}
                >
                  {isPaid ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <CreditCard className="w-6 h-6 text-[#F4B400]" />
                  )}
                </div>

                <h2 className="text-2xl font-bold text-[#18181B]">
                  {isPaid
                    ? 'Payment successful & seat confirmed'
                    : 'Registration saved — complete payment'}
                </h2>
                <p className="text-sm text-[#4B5563] mt-2 max-w-md mx-auto leading-relaxed">
                  {isPaid ? (
                    <>
                      Thank you,{' '}
                      <span className="font-semibold text-[#18181B]">
                        {activeRegistration.fullName}
                      </span>
                      . Your ₹199 webinar fee is verified and your joining
                      details will be sent to{' '}
                      <span className="font-medium text-[#18181B]">
                        {activeRegistration.email}
                      </span>
                      .
                    </>
                  ) : (
                    <>
                      Hi{' '}
                      <span className="font-semibold text-[#18181B]">
                        {activeRegistration.fullName}
                      </span>
                      , your registration details are saved. Complete your ₹199
                      payment via Razorpay below to confirm your seat.
                    </>
                  )}
                </p>
              </div>

              <div className="mt-6 bg-[#FEFCF4] border border-black/[0.06] rounded-2xl p-5 max-w-lg mx-auto space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B7280]">Registration ID</span>
                  <span className="font-semibold text-[#18181B] tabular-nums">
                    {activeRegistration.id}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B7280]">Email</span>
                  <span className="font-medium text-[#18181B]">
                    {activeRegistration.email}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B7280]">Mobile</span>
                  <span className="font-medium text-[#18181B] tabular-nums">
                    {activeRegistration.mobile}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B7280]">Role</span>
                  <span className="font-medium text-[#18181B]">
                    {activeRegistration.role}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-black/[0.06]">
                  <span className="text-[#6B7280]">Payment Status</span>
                  <span
                    className={`font-semibold ${
                      isPaid ? 'text-emerald-700' : 'text-[#B47B00]'
                    }`}
                  >
                    {isPaid ? 'Paid (₹199 INR)' : 'Pending Payment (₹199 INR)'}
                  </span>
                </div>
                {activeRegistration.razorpayOrderId && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B7280]">Razorpay Order ID</span>
                    <span className="font-mono text-xs text-[#18181B]">
                      {activeRegistration.razorpayOrderId}
                    </span>
                  </div>
                )}
                {activeRegistration.razorpayPaymentId && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B7280]">Razorpay Payment ID</span>
                    <span className="font-mono text-xs text-[#18181B]">
                      {activeRegistration.razorpayPaymentId}
                    </span>
                  </div>
                )}
              </div>

              {paymentError && (
                <div className="mt-5 max-w-lg mx-auto rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{paymentError}</span>
                </div>
              )}

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                {!isPaid && (
                  <button
                    type="button"
                    disabled={isProcessingPayment}
                    onClick={() => startRazorpayCheckout(activeRegistration)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4B400] hover:bg-[#E0A300] disabled:opacity-60 text-[#18181B] font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer shadow-[0_4px_14px_rgba(244,180,0,0.28)]"
                  >
                    {isProcessingPayment ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing Razorpay...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        Pay ₹199 with Razorpay
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleRegisterAnother}
                  className={`w-full sm:w-auto inline-flex items-center justify-center rounded-xl text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer ${
                    isPaid
                      ? 'bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B]'
                      : 'border border-gray-200 hover:bg-gray-50 text-[#4B5563]'
                  }`}
                >
                  Register another participant
                </button>
              </div>

              {!isPaid && razorpayConfigured === false && (
                <p className="text-[11.5px] text-center text-[#6B7280] mt-4">
                  Running in Razorpay Test Preview mode until{' '}
                  <code>RAZORPAY_KEY_ID</code> and{' '}
                  <code>RAZORPAY_KEY_SECRET</code> are added in Secrets.
                </p>
              )}
            </div>
          ) : (
            <>
              <h2 className="text-[22px] font-bold text-[#18181B] mb-6">
                Registration form
              </h2>

              {apiError && (
                <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{apiError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="reg-fullname"
                    className="block text-[14px] font-semibold text-[#18181B] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({...prev, fullName: ''}));
                      }
                    }}
                    placeholder="Please enter your full name."
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[14.5px] text-[#18181B] placeholder:text-[#9CA3AF] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20 outline-none transition-all"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-[14px] font-semibold text-[#18181B] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({...prev, email: ''}));
                      }
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[14.5px] text-[#18181B] placeholder:text-[#9CA3AF] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20 outline-none transition-all"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-mobile"
                    className="block text-[14px] font-semibold text-[#18181B] mb-2"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="reg-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '');
                      setMobile(digits);
                      if (errors.mobile) {
                        setErrors((prev) => ({...prev, mobile: ''}));
                      }
                    }}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[14.5px] text-[#18181B] placeholder:text-[#9CA3AF] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20 outline-none transition-all tabular-nums"
                  />
                  {errors.mobile && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-role"
                    className="block text-[14px] font-semibold text-[#18181B] mb-2"
                  >
                    Current Role
                  </label>
                  <div className="relative">
                    <select
                      id="reg-role"
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        if (errors.role) {
                          setErrors((prev) => ({...prev, role: ''}));
                        }
                      }}
                      className={`w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-[14.5px] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20 outline-none transition-all cursor-pointer ${
                        role ? 'text-[#18181B]' : 'text-[#4B5563]'
                      }`}
                    >
                      <option value="">Select your role</option>
                      {ROLE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#4B5563] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                  {errors.role && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.role}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) {
                          setErrors((prev) => ({...prev, consent: ''}));
                        }
                      }}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-[#F4B400] cursor-pointer"
                    />
                    <span className="text-[13.5px] text-[#4B5563] leading-snug">
                      I agree to receive registration-related communications
                      from LearnZyloq.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#F4B400] hover:bg-[#E0A300] disabled:opacity-60 active:scale-[0.995] text-[#18181B] font-semibold text-[15px] py-3.5 transition-all duration-150 cursor-pointer shadow-[0_2px_10px_rgba(244,180,0,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving registration...
                    </>
                  ) : (
                    'Register for Webinar'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Section 4: Webinar Learning Outcomes */}
      <section className="bg-[#FEFCF4] pt-20 pb-14 px-5 sm:px-8">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              WHAT YOU MAY LEARN
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Webinar learning outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            {LEARNING_OUTCOMES.map((outcome) => (
              <div
                key={outcome}
                className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.025)] px-6 py-4.5 flex items-center gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F4B400] shrink-0" />
                <span className="text-[15.5px] font-medium text-[#18181B]">
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: After Registration / What Happens Next */}
      <section className="bg-[#FEFCF4] pt-10 pb-24 px-5 sm:px-8">
        <div className="max-w-[1060px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              AFTER REGISTRATION
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              What happens next
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {NEXT_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_4px_18px_rgba(0,0,0,0.03)] p-7 sm:p-8"
              >
                <div className="text-[32px] font-extrabold text-[#F4B400] leading-none tabular-nums">
                  {step.number}
                </div>
                <p className="text-[15px] font-medium text-[#18181B] mt-4 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: FAQ / Webinar Questions */}
      <section className="bg-white py-20 px-5 sm:px-8">
        <div className="max-w-[740px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Webinar questions
            </h2>
          </div>

          <div className="space-y-3.5 mt-10">
            {WEBINAR_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.025)] overflow-hidden transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FEFCF4]/60 transition-colors"
                  >
                    <span className="text-[15.5px] sm:text-[16px] font-semibold text-[#18181B]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4B5563] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[14.5px] text-[#4B5563] leading-relaxed border-t border-black/[0.04]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Razorpay Sandbox Preview Checkout Modal (when live keys aren't set yet) */}
      {activeRegistration && demoOrder && (
        <RazorpayCheckoutModal
          isOpen={Boolean(demoOrder)}
          orderId={demoOrder.orderId}
          amount={demoOrder.amount}
          registration={activeRegistration}
          isVerifying={isProcessingPayment}
          onConfirmPayment={handleConfirmDemoPayment}
          onClose={() => {
            setDemoOrder(null);
            setPaymentError(
              'Payment window was closed. You can retry payment anytime below.',
            );
          }}
        />
      )}
    </div>
  );
}
