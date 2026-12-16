import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Languages,
  Loader2,
  Mail,
  MapPin,
  Megaphone,
  Network,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {CONTACT_DETAILS} from '../data/webinarData';
import {ContactEnquiry, PageRoute} from '../types';

interface NavigateProps {
  onNavigate: (page: PageRoute, scrollToForm?: boolean) => void;
}

export function HomePage({onNavigate}: NavigateProps) {
  const scrollToMasterclass = () => {
    const el = document.getElementById('featured-masterclass');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div>
      {/* Section 1: Hero */}
      <section className="bg-white border-b border-black/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl sm:text-[50px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#18181B]">
                Learn <span className="text-[#F4B400]">Meta Ads</span>. Build{' '}
                <span className="text-[#F4B400]">Practical Skills</span>. Grow
                With Confidence.
              </h1>

              <p className="text-[16px] sm:text-[17px] text-[#4B5563] leading-[1.65] mt-6 max-w-xl">
                Discover practical digital marketing skills through structured,
                beginner-friendly online learning. Understand Meta Ads, lead
                generation, campaign management, and digital growth strategies
                with Tamil and English explanations.
              </p>

              <ul className="mt-6 space-y-2.5 text-[15px] font-medium text-[#18181B]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#F4B400] shrink-0" />
                  <span>Practical, step-by-step learning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#F4B400] shrink-0" />
                  <span>Tamil and English explanations</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#F4B400] shrink-0" />
                  <span>Beginner-friendly approach</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('webinar-registration', true)}
                  className="rounded-xl bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-[14.5px] px-6 py-3 transition-colors cursor-pointer shadow-[0_2px_10px_rgba(244,180,0,0.22)]"
                >
                  Register for a Webinar
                </button>
                <button
                  type="button"
                  onClick={scrollToMasterclass}
                  className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[#18181B] font-semibold text-[14.5px] px-6 py-3 transition-colors cursor-pointer"
                >
                  Explore the Curriculum
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <img
                src="/assets/home-hero-laptop.png"
                alt="AdPro Digital Advertising campaign dashboard and performance analytics"
                referrerPolicy="no-referrer"
                className="w-full max-w-[560px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Masterclass */}
      <section
        id="featured-masterclass"
        className="bg-[#FEFCF4] py-20 px-5 sm:px-8 scroll-mt-20"
      >
        <div className="max-w-[1060px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              FEATURED COURSE
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Explore Our Featured Masterclass
            </h2>
          </div>

          <div className="mt-10 bg-white rounded-[24px] border border-black/[0.05] shadow-[0_8px_34px_rgba(0,0,0,0.04)] p-7 sm:p-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 bg-[#FFF6D6] text-[#8C5E00] text-xs font-semibold px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-[#D99B00]" />
                  Featured
                </span>
                <h3 className="text-2xl sm:text-[30px] font-extrabold text-[#18181B] tracking-tight mt-4">
                  Meta Ads Masterclass
                </h3>
                <p className="text-[15px] text-[#4B5563] leading-relaxed mt-3.5">
                  Learn the fundamentals of Meta advertising, audience
                  targeting, campaign setup, lead generation, performance
                  tracking, and lead management.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('webinar-registration')}
                  className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                >
                  View the Curriculum
                </button>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-black/[0.05] bg-[#FFFEFA] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <Megaphone className="w-5 h-5 text-[#F4B400]" />
                  <p className="text-[15px] font-bold text-[#18181B] mt-3.5">
                    Meta Ads Fundamentals
                  </p>
                </div>
                <div className="rounded-2xl border border-black/[0.05] bg-[#FFFEFA] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <Target className="w-5 h-5 text-[#F4B400]" />
                  <p className="text-[15px] font-bold text-[#18181B] mt-3.5">
                    Audience Targeting
                  </p>
                </div>
                <div className="rounded-2xl border border-black/[0.05] bg-[#FFFEFA] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <Users className="w-5 h-5 text-[#F4B400]" />
                  <p className="text-[15px] font-bold text-[#18181B] mt-3.5">
                    Lead Generation
                  </p>
                </div>
                <div className="rounded-2xl border border-black/[0.05] bg-[#FFFEFA] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <TrendingUp className="w-5 h-5 text-[#F4B400]" />
                  <p className="text-[15px] font-bold text-[#18181B] mt-3.5">
                    Campaign Performance Tracking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Learn With LearnZyloq */}
      <section className="bg-white py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              WHY LEARNZYLOQ
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Why Learn With LearnZyloq
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_14px_rgba(0,0,0,0.025)] p-7">
              <div className="w-11 h-11 rounded-full bg-[#FFF6D6] flex items-center justify-center">
                <Network className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h3 className="text-[16px] font-bold text-[#18181B] mt-5">
                Practical Learning
              </h3>
              <p className="text-[14px] text-[#4B5563] mt-2.5 leading-relaxed">
                Focus on real-world concepts and practical workflows.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_14px_rgba(0,0,0,0.025)] p-7">
              <div className="w-11 h-11 rounded-full bg-[#FFF6D6] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h3 className="text-[16px] font-bold text-[#18181B] mt-5">
                Beginner-Friendly Teaching
              </h3>
              <p className="text-[14px] text-[#4B5563] mt-2.5 leading-relaxed">
                Learn key concepts through clear, structured explanations.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_14px_rgba(0,0,0,0.025)] p-7">
              <div className="w-11 h-11 rounded-full bg-[#FFF6D6] flex items-center justify-center">
                <Languages className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h3 className="text-[16px] font-bold text-[#18181B] mt-5">
                Tamil and English Support
              </h3>
              <p className="text-[14px] text-[#4B5563] mt-2.5 leading-relaxed">
                Understand digital marketing concepts in a familiar language
                format.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_14px_rgba(0,0,0,0.025)] p-7">
              <div className="w-11 h-11 rounded-full bg-[#FFF6D6] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-[#D99B00]" />
              </div>
              <h3 className="text-[16px] font-bold text-[#18181B] mt-5">
                Career and Business Skills
              </h3>
              <p className="text-[14px] text-[#4B5563] mt-2.5 leading-relaxed">
                Build knowledge that can support business owners, freelancers,
                and aspiring digital marketers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Who Can Join */}
      <section className="bg-[#FEFCF4] py-20 px-5 sm:px-8">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              WHO CAN JOIN
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Built for curious learners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            <div className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.025)] px-6 py-5 flex items-center gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#F4B400] shrink-0" />
              <span className="text-[15.5px] font-medium text-[#18181B]">
                Beginners learning digital marketing
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.025)] px-6 py-5 flex items-center gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#F4B400] shrink-0" />
              <span className="text-[15.5px] font-medium text-[#18181B]">
                Business owners who want to understand online advertising
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.025)] px-6 py-5 flex items-center gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#F4B400] shrink-0" />
              <span className="text-[15.5px] font-medium text-[#18181B]">
                Freelancers developing marketing skills
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.05] shadow-[0_2px_12px_rgba(0,0,0,0.025)] px-6 py-5 flex items-center gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#F4B400] shrink-0" />
              <span className="text-[15.5px] font-medium text-[#18181B]">
                Marketing professionals strengthening their fundamentals
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: How It Works */}
      <section className="bg-white py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
              Your learning process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {[
              {number: '01', title: 'Explore the webinar'},
              {number: '02', title: 'Complete registration'},
              {number: '03', title: 'Attend the live session'},
              {number: '04', title: 'Explore the full course'},
            ].map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_4px_18px_rgba(0,0,0,0.03)] p-7"
              >
                <div className="text-[28px] font-extrabold text-[#F4B400] leading-none tabular-nums">
                  {step.number}
                </div>
                <p className="text-[15.5px] font-semibold text-[#18181B] mt-3.5">
                  {step.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('webinar-registration', true)}
              className="rounded-xl bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-sm px-8 py-3.5 transition-colors cursor-pointer shadow-[0_2px_10px_rgba(244,180,0,0.22)]"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutUsPage({onNavigate}: NavigateProps) {
  return (
    <div>
      <section className="bg-[#FEFCF4] border-b border-black/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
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
                ABOUT LEARNZYLOQ
              </p>
              <h1 className="text-4xl sm:text-[44px] font-extrabold text-[#18181B] tracking-tight leading-[1.15] mt-3">
                Making digital marketing clear and practical
              </h1>
              <div className="w-14 h-[3.5px] bg-[#F4B400] rounded-full my-6" />
              <p className="text-[17px] text-[#4B5563] leading-relaxed">
                LearnZyloq is an initiative by Zyloq, led by{' '}
                <span className="font-semibold text-[#18181B]">
                  Sowmiya Madhu, MBA
                </span>
                , Founder and Managing Director. Based in Tiruppur, Tamil Nadu,
                our goal is to help learners, freelancers, and business owners
                build practical marketing and technology skills without confusing
                jargon.
              </p>
              <p className="text-[17px] text-[#4B5563] leading-relaxed mt-4">
                Every session is delivered with structured walkthroughs in Tamil
                and English so beginners can apply concepts confidently in
                real-world campaigns.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('webinar-registration', true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-[15px] px-7 py-3 transition-colors cursor-pointer"
                >
                  Join Upcoming Webinar
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[0.06] bg-[#FEFCF4] p-7">
            <h2 className="text-lg font-bold text-[#18181B]">
              Beginner-First Structure
            </h2>
            <p className="text-[14.5px] text-[#4B5563] mt-3 leading-relaxed">
              Step-by-step clarity starting from foundational Meta Ads concepts
              to reading campaign metrics accurately.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[0.06] bg-[#FEFCF4] p-7">
            <h2 className="text-lg font-bold text-[#18181B]">
              Tamil &amp; English Instruction
            </h2>
            <p className="text-[14.5px] text-[#4B5563] mt-3 leading-relaxed">
              Practical explanations in Tamil alongside industry-standard
              English terms used inside Ads Manager.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[0.06] bg-[#FEFCF4] p-7">
            <h2 className="text-lg font-bold text-[#18181B]">
              Actionable Learning
            </h2>
            <p className="text-[14.5px] text-[#4B5563] mt-3 leading-relaxed">
              Focused on real business scenarios, lead generation workflows, and
              avoiding common beginner mistakes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ContactEnquiry | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please enter your enquiry message (at least 8 characters).';
    }

    setErrors(nextErrors);
    setApiError(null);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim() || 'General Enquiry',
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        enquiry?: ContactEnquiry;
        error?: string;
      };

      if (!res.ok || !data.enquiry) {
        setApiError(
          data.error || 'Could not submit enquiry. Please try again.',
        );
        return;
      }

      setSubmitted(data.enquiry);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      setApiError('Network error while submitting enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#FEFCF4] py-16 md:py-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
            CONTACT US
          </p>
          <h1 className="text-3xl sm:text-[42px] font-extrabold text-[#18181B] tracking-tight mt-2.5">
            Get in touch with LearnZyloq
          </h1>
          <p className="text-[16px] text-[#4B5563] mt-3">
            Have questions about the upcoming webinar or training sessions?
            Reach out directly or send an online enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-black/[0.06] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6D6] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#F4B400]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">Email</h2>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="text-sm text-[#4B5563] hover:text-[#18181B] mt-1 inline-block"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6D6] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#F4B400]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">Phone</h2>
                <a
                  href={`tel:${CONTACT_DETAILS.phone}`}
                  className="text-sm text-[#4B5563] hover:text-[#18181B] mt-1 inline-block tabular-nums"
                >
                  {CONTACT_DETAILS.phone}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/[0.06] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)] flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6D6] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#F4B400]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">Address</h2>
                <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">
                  {CONTACT_DETAILS.address}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[24px] border border-black/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.04)] p-7 sm:p-10">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-10 h-10 text-[#F4B400] mx-auto mb-3" />
                <h2 className="text-xl font-bold text-[#18181B]">
                  Enquiry submitted
                </h2>
                <p className="text-sm text-[#4B5563] mt-2">
                  Thank you, {submitted.name}. Your reference is{' '}
                  <span className="font-semibold text-[#18181B] tabular-nums">
                    {submitted.id}
                  </span>
                  . Our team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 rounded-xl bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-sm px-6 py-2.5 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="text-xl font-bold text-[#18181B] mb-2">
                  Online enquiry form
                </h2>
                {apiError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{apiError}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20 tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Webinar details / Support"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#18181B] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or enquiry here..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/20"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#F4B400] hover:bg-[#E0A300] disabled:opacity-60 text-[#18181B] font-semibold text-[15px] py-3.5 transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending enquiry...
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface LegalPageProps {
  type: 'privacy-policy' | 'terms-and-conditions' | 'refund-policy';
  onNavigate: (page: PageRoute) => void;
}

const LEGAL_CONTENT: Record<
  LegalPageProps['type'],
  {title: string; subtitle: string; sections: {heading: string; body: string}[]}
> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'How LearnZyloq collects, uses, and protects your registration details.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you register for a webinar or submit an enquiry on learnzyloq.online, we collect your full name, email address, mobile number, current role, and enquiry message solely to communicate session details and provide support.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Your contact details are used to send webinar registration confirmations, joining links, schedule updates, and responses to your enquiries. We do not sell or rent your personal information to third parties.',
      },
      {
        heading: '3. Contact for Privacy Requests',
        body: `You may request updates or deletion of your contact information at any time by writing to ${CONTACT_DETAILS.email} or calling ${CONTACT_DETAILS.phone}.`,
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    subtitle: 'Guidelines governing participation in LearnZyloq webinars and programmes.',
    sections: [
      {
        heading: '1. Educational Purpose',
        body: 'LearnZyloq webinars and materials are intended solely for practical educational instruction in digital marketing and technology.',
      },
      {
        heading: '2. Registration & Session Access',
        body: 'Submitting the registration form records your interest for upcoming sessions. Joining links and schedules are shared with registered participants prior to the session.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All session slides, frameworks, and instructional content presented by LearnZyloq and Zyloq remain the property of their respective creators and may not be redistributed commercially without written consent.',
      },
    ],
  },
  'refund-policy': {
    title: 'Refund and Cancellation Policy',
    subtitle: 'Clear policy on webinar registration fees, cancellations, and rescheduling.',
    sections: [
      {
        heading: '1. Registration & Razorpay Fee Payment',
        body: 'Participants submit the registration form and complete the ₹199 webinar fee securely via Razorpay Checkout to confirm their seat.',
      },
      {
        heading: '2. Paid Webinar Cancellations',
        body: 'Participants requesting cancellation at least 24 hours prior to the scheduled session start time are eligible for either a full refund to their original Razorpay payment method or a transfer to the next upcoming batch.',
      },
      {
        heading: '3. How to Request Support',
        body: `For cancellation or rescheduling requests, email ${CONTACT_DETAILS.email} or call ${CONTACT_DETAILS.phone} with your registration ID and Razorpay payment reference.`,
      },
    ],
  },
};

export function LegalPage({type, onNavigate}: LegalPageProps) {
  const doc = LEGAL_CONTENT[type];

  return (
    <section className="bg-[#FEFCF4] py-16 md:py-20 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[24px] border border-black/[0.06] shadow-[0_6px_28px_rgba(0,0,0,0.035)] p-7 sm:p-12">
        <p className="text-[12px] font-bold tracking-[0.18em] text-[#B47B00] uppercase">
          LEARNZYLOQ LEGAL
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight mt-2">
          {doc.title}
        </h1>
        <p className="text-[15px] text-[#4B5563] mt-3">{doc.subtitle}</p>

        <div className="border-t border-black/[0.06] my-8" />

        <div className="space-y-7">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-lg font-bold text-[#18181B]">
                {section.heading}
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed mt-2">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280]">{CONTACT_DETAILS.address}</p>
          <button
            type="button"
            onClick={() => onNavigate('webinar-registration')}
            className="text-sm font-semibold text-[#B47B00] hover:text-[#18181B] transition-colors cursor-pointer"
          >
            Back to Webinar Registration
          </button>
        </div>
      </div>
    </section>
  );
}
