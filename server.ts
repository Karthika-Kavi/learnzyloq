import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const WEBINAR_AMOUNT_INR = 199;
const WEBINAR_AMOUNT_PAISE = WEBINAR_AMOUNT_INR * 100;
const WEBINAR_CURRENCY = 'INR';

const ALLOWED_ROLES = new Set([
  'Student / Fresher',
  'Working Professional',
  'Freelancer',
  'Business Owner / Entrepreneur',
  'Content Creator',
  'Other',
]);

interface RegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: string;
  consent: boolean;
  amountInr: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentMode?: 'razorpay' | 'demo';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  paidAt?: string;
  submittedAt: string;
}

interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

interface StoreData {
  registrations: RegistrationRecord[];
  enquiries: ContactEnquiry[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

function loadStore(): StoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return {registrations: [], enquiries: []};
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      registrations: Array.isArray(parsed.registrations)
        ? parsed.registrations
        : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return {registrations: [], enquiries: []};
  }
}

function saveStore(store: StoreData): void {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  const tempPath = `${STORE_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

const store: StoreData = loadStore();

function getRazorpayCredentials(): {
  keyId: string;
  keySecret: string;
  isLive: boolean;
} {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  return {
    keyId,
    keySecret,
    isLive: Boolean(keyId && keySecret),
  };
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (!/^[a-f0-9]+$/i.test(a) || !/^[a-f0-9]+$/i.test(b)) {
    return false;
  }
  const bufA = Buffer.from(a.toLowerCase(), 'utf8');
  const bufB = Buffer.from(b.toLowerCase(), 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req, res) => {
    const {isLive} = getRazorpayCredentials();
    res.json({
      ok: true,
      razorpayConfigured: isLive,
      amountInr: WEBINAR_AMOUNT_INR,
    });
  });

  app.post('/api/registrations', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const mobile =
      typeof body.mobile === 'string'
        ? body.mobile.replace(/\D/g, '').trim()
        : '';
    const role = typeof body.role === 'string' ? body.role.trim() : '';
    const consent = body.consent === true;

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({error: 'Please enter a valid full name.'});
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (!/^\d{10}$/.test(mobile)) {
      res
        .status(400)
        .json({error: 'Please enter a valid 10-digit mobile number.'});
      return;
    }
    if (!ALLOWED_ROLES.has(role)) {
      res.status(400).json({error: 'Please select a valid current role.'});
      return;
    }
    if (!consent) {
      res.status(400).json({
        error: 'Please agree to receive registration-related communications.',
      });
      return;
    }

    const id = `LZ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: RegistrationRecord = {
      id,
      fullName,
      email,
      mobile,
      role,
      consent: true,
      amountInr: WEBINAR_AMOUNT_INR,
      paymentStatus: 'pending',
      submittedAt: new Date().toISOString(),
    };

    store.registrations.unshift(record);
    saveStore(store);

    res.status(201).json({registration: record});
  });

  app.get('/api/registrations/:id', (req, res) => {
    const regId = String(req.params.id || '').trim();
    const record = store.registrations.find((item) => item.id === regId);
    if (!record) {
      res.status(404).json({error: 'Registration not found.'});
      return;
    }
    res.json({registration: record});
  });

  app.post('/api/payments/create-order', async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const registrationId =
      typeof body.registrationId === 'string' ? body.registrationId.trim() : '';

    if (!registrationId) {
      res.status(400).json({error: 'Registration ID is required.'});
      return;
    }

    const registration = store.registrations.find(
      (item) => item.id === registrationId,
    );
    if (!registration) {
      res.status(404).json({error: 'Registration not found.'});
      return;
    }

    if (registration.paymentStatus === 'paid') {
      res
        .status(400)
        .json({error: 'Payment has already been completed for this registration.'});
      return;
    }

    const {keyId, keySecret, isLive} = getRazorpayCredentials();

    if (isLive) {
      try {
        const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString(
          'base64',
        );
        const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            Authorization: `Basic ${basicAuth}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: WEBINAR_AMOUNT_PAISE,
            currency: WEBINAR_CURRENCY,
            receipt: registration.id,
            notes: {
              registrationId: registration.id,
              fullName: registration.fullName,
              email: registration.email,
              mobile: registration.mobile,
            },
          }),
        });

        const rzpData = (await rzpResponse.json()) as {
          id?: string;
          amount?: number;
          currency?: string;
          error?: {description?: string};
        };

        if (!rzpResponse.ok || !rzpData.id) {
          res.status(502).json({
            error:
              rzpData.error?.description ||
              'Unable to create Razorpay order right now. Please try again.',
          });
          return;
        }

        registration.razorpayOrderId = rzpData.id;
        registration.paymentMode = 'razorpay';
        saveStore(store);

        res.json({
          mode: 'razorpay',
          orderId: rzpData.id,
          amount: rzpData.amount ?? WEBINAR_AMOUNT_PAISE,
          currency: rzpData.currency ?? WEBINAR_CURRENCY,
          keyId,
          registration,
        });
        return;
      } catch {
        res.status(502).json({
          error:
            'Failed to reach Razorpay payment gateway. Please try again shortly.',
        });
        return;
      }
    }

    const demoOrderId = `order_demo_${crypto.randomBytes(6).toString('hex')}`;
    registration.razorpayOrderId = demoOrderId;
    registration.paymentMode = 'demo';
    saveStore(store);

    res.json({
      mode: 'demo',
      orderId: demoOrderId,
      amount: WEBINAR_AMOUNT_PAISE,
      currency: WEBINAR_CURRENCY,
      keyId: null,
      registration,
    });
  });

  app.post('/api/payments/verify', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const registrationId =
      typeof body.registrationId === 'string' ? body.registrationId.trim() : '';
    const orderId =
      typeof body.razorpay_order_id === 'string'
        ? body.razorpay_order_id.trim()
        : '';
    const paymentId =
      typeof body.razorpay_payment_id === 'string'
        ? body.razorpay_payment_id.trim()
        : '';
    const signature =
      typeof body.razorpay_signature === 'string'
        ? body.razorpay_signature.trim()
        : '';

    if (!registrationId || !orderId || !paymentId) {
      res.status(400).json({error: 'Missing payment verification details.'});
      return;
    }

    const registration = store.registrations.find(
      (item) => item.id === registrationId,
    );
    if (!registration) {
      res.status(404).json({error: 'Registration not found.'});
      return;
    }

    if (registration.razorpayOrderId !== orderId) {
      res
        .status(400)
        .json({error: 'Order ID does not match this registration.'});
      return;
    }

    const {keySecret, isLive} = getRazorpayCredentials();

    if (isLive) {
      if (!signature) {
        res.status(400).json({error: 'Razorpay payment signature is missing.'});
        return;
      }
      const expectedSignature = crypto
        .createHmac('sha256', keySecret)
        .update(`${orderId}|${paymentId}`)
        .digest('hex');

      if (!timingSafeHexEqual(expectedSignature, signature)) {
        registration.paymentStatus = 'failed';
        saveStore(store);
        res.status(400).json({error: 'Payment signature verification failed.'});
        return;
      }

      registration.paymentStatus = 'paid';
      registration.paymentMode = 'razorpay';
      registration.razorpayPaymentId = paymentId;
      registration.paidAt = new Date().toISOString();
      saveStore(store);

      res.json({verified: true, registration});
      return;
    }

    if (
      !orderId.startsWith('order_demo_') ||
      !/^pay_demo_[a-zA-Z0-9_]+$/.test(paymentId)
    ) {
      res.status(400).json({error: 'Invalid test payment parameters.'});
      return;
    }

    registration.paymentStatus = 'paid';
    registration.paymentMode = 'demo';
    registration.razorpayPaymentId = paymentId;
    registration.paidAt = new Date().toISOString();
    saveStore(store);

    res.json({verified: true, registration});
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone =
      typeof body.phone === 'string'
        ? body.phone.replace(/\D/g, '').slice(0, 15)
        : '';
    const subject =
      typeof body.subject === 'string' && body.subject.trim()
        ? body.subject.trim().slice(0, 140)
        : 'General Enquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({error: 'Please enter your name.'});
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (message.length < 8 || message.length > 2000) {
      res.status(400).json({
        error: 'Please enter an enquiry message (at least 8 characters).',
      });
      return;
    }

    const enquiry: ContactEnquiry = {
      id: `ENQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      email,
      phone,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    store.enquiries.unshift(enquiry);
    saveStore(store);

    res.status(201).json({enquiry});
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({error: 'API route not found.'});
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd && fs.existsSync(path.join(distDir, 'index.html'))) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use(
    (
      err: Error,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      console.error('Server error:', err.message);
      if (!res.headersSent) {
        res.status(500).json({error: 'Internal server error.'});
      }
    },
  );

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LearnZyloq server running at http://localhost:${PORT}`);
  });
}

startServer();
