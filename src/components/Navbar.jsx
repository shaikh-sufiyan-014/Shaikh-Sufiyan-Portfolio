import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks, personalInfo } from '../config';

export default function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg-primary/95 backdrop-blur-md border-b border-accent-primary/10 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-heading font-bold text-2xl tracking-wider group"
        >
          <span className="bg-gradient-to-r from-accent-primary to-accent-soft bg-clip-text text-transparent group-hover:from-accent-soft group-hover:to-accent-primary transition-all duration-500">
            {personalInfo.initials || 'SS'}
          </span>
          <Sparkles className="w-4 h-4 text-accent-soft sparkle-icon transition-transform duration-500" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.label.toLowerCase();
            return (
              <a
                key={link.label}
                href={link.href}
                className={`font-heading text-sm font-medium tracking-wide uppercase transition-all duration-200 relative py-1 hover:text-accent-soft ${
                  isActive
                    ? 'text-accent-soft'
                    : 'text-text-light/80'
                }`}
              >
                {link.label}
                {/* Active Indicator Underline */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-primary to-accent-soft rounded-full shadow-[0_0_8px_#7A9BBF]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-text-light focus:outline-none p-1 hover:text-accent-soft transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-bg-primary/98 backdrop-blur-lg border-b border-accent-primary/20 transition-all duration-300 ease-in-out ${
          isOpen
            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
            : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col px-6 py-6 gap-5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.label.toLowerCase();
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-heading text-base font-medium tracking-wider uppercase py-2 border-b border-accent-primary/5 transition-all duration-200 ${
                  isActive ? 'text-accent-soft pl-2 border-l-2 border-accent-soft' : 'text-text-light/70 hover:text-text-light'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
