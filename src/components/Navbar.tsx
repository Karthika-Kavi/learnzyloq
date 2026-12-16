import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {PageRoute} from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, scrollToForm?: boolean) => void;
}

const NAV_ITEMS: {label: string; page: PageRoute}[] = [
  {label: 'Home', page: 'home'},
  {label: 'Webinar Registration', page: 'webinar-registration'},
  {label: 'About Us', page: 'about-us'},
  {label: 'Contact Us', page: 'contact-us'},
];

export default function Navbar({currentPage, onNavigate}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const handleRegisterClick = () => {
    setMobileMenuOpen(false);
    onNavigate('webinar-registration', true);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-[22px] font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400] rounded-md"
          aria-label="LearnZyloq Home"
        >
          <span className="text-[#18181B]">Learn</span>
          <span className="text-[#F4B400]">Zyloq</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-3 text-[14.5px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 rounded-full px-4 py-1.5 ${
                    isActive
                      ? 'bg-[#FFF6D6] text-[#18181B] font-semibold'
                      : 'text-[#4B5563] hover:text-[#18181B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleRegisterClick}
            className="whitespace-nowrap shrink-0 cursor-pointer rounded-full bg-[#F4B400] hover:bg-[#E0A300] active:scale-[0.98] text-[#18181B] font-semibold text-[14.5px] px-6 py-2.5 transition-all duration-150 shadow-[0_2px_10px_rgba(244,180,0,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
          >
            Register Now
          </button>
        </div>

        <div className="flex md:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="whitespace-nowrap shrink-0 cursor-pointer rounded-full bg-[#F4B400] hover:bg-[#E0A300] text-[#18181B] font-semibold text-xs px-4 py-2 transition-colors"
          >
            Register Now
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-[#18181B] hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-black/[0.06] px-5 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleLinkClick(item.page)}
                className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF6D6] text-[#18181B] font-semibold'
                    : 'text-[#4B5563] hover:bg-gray-50 hover:text-[#18181B] font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
