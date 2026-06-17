import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { footerData } from '../config';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-bg-primary border-t border-accent-primary/5 py-12 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center text-center gap-2">
        {/* Credit Text */}
        <p className="font-heading font-semibold text-sm sm:text-base text-text-light/80 tracking-wide hover:text-accent-soft transition-colors duration-300">
          {footerData.credit}
        </p>

        {/* Small copyright */}
        <p className="text-xs text-text-light/40 font-medium tracking-wide">
          {footerData.copyright}
        </p>
      </div>

      {/* Back to Top Arrow Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 p-3 rounded-full bg-accent-primary border border-accent-primary/20 text-text-light shadow-[0_4px_15px_rgba(61,90,128,0.3)] hover:bg-accent-primary/80 hover:text-accent-soft hover:-translate-y-1 transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
        }`}
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
