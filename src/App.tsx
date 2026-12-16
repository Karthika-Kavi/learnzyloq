import {useEffect, useState} from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import {
  AboutUsPage,
  ContactUsPage,
  HomePage,
  LegalPage,
} from './components/SecondaryPages';
import WebinarRegistrationPage from './components/WebinarRegistrationPage';
import {PageRoute} from './types';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'LearnZyloq | Practical Skills. Real-World Learning.',
  'webinar-registration': 'Webinar Registration | LearnZyloq',
  'about-us': 'About Us | LearnZyloq',
  'contact-us': 'Contact Us | LearnZyloq',
  'privacy-policy': 'Privacy Policy | LearnZyloq',
  'terms-and-conditions': 'Terms and Conditions | LearnZyloq',
  'refund-policy': 'Refund and Cancellation Policy | LearnZyloq',
};

function getInitialRoute(): PageRoute {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!path) {
    return 'home';
  }
  if (path in ROUTE_TITLES) {
    return path as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page: PageRoute, scrollToForm = false) => {
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    if (scrollToForm && page === 'webinar-registration') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById('registration-form');
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        }, 60);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'webinar-registration' && <WebinarRegistrationPage />}
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about-us' && (
          <AboutUsPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact-us' && <ContactUsPage />}
        {(currentPage === 'privacy-policy' ||
          currentPage === 'terms-and-conditions' ||
          currentPage === 'refund-policy') && (
          <LegalPage type={currentPage} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
