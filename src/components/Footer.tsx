import {CONTACT_DETAILS} from '../data/webinarData';
import {PageRoute} from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export default function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-white border-t border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-[22px] font-extrabold tracking-tight cursor-pointer focus:outline-none"
            >
              <span className="text-[#18181B]">Learn</span>
              <span className="text-[#F4B400]">Zyloq</span>
            </button>
            <p className="text-[13.5px] text-[#6B7280] mt-2.5">
              Practical Skills. Real-World Learning.
            </p>
            <p className="text-[14.5px] text-[#4B5563] mt-4 max-w-xs leading-relaxed">
              Practical digital marketing and technology education for learners,
              freelancers, and business owners.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[15px] font-bold text-[#18181B] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#4B5563]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('webinar-registration')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Webinar Registration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-us')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[15px] font-bold text-[#18181B] mb-4">
              Contact &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#4B5563]">
              <li>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Email: {CONTACT_DETAILS.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_DETAILS.phone}`}
                  className="hover:text-[#18181B] transition-colors tabular-nums"
                >
                  Phone: {CONTACT_DETAILS.phone}
                </a>
              </li>
              <li className="leading-relaxed">
                Address: {CONTACT_DETAILS.address}
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="text-left hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Online enquiries: Available through the contact form
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy-policy')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms-and-conditions')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('refund-policy')}
                  className="hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  Refund and Cancellation Policy
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">
          <p className="text-[13px] text-[#6B7280]">
            © 2026 LearnZyloq · {CONTACT_DETAILS.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
