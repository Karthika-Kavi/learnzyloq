export type PageRoute =
  | 'home'
  | 'webinar-registration'
  | 'about-us'
  | 'contact-us'
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'refund-policy';

export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface RegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: string;
  consent: boolean;
  amountInr: number;
  paymentStatus: PaymentStatus;
  paymentMode?: 'razorpay' | 'demo';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  paidAt?: string;
  submittedAt: string;
}

export interface CreateOrderResponse {
  mode: 'razorpay' | 'demo';
  orderId: string;
  amount: number;
  currency: string;
  keyId: string | null;
  registration: RegistrationRecord;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
