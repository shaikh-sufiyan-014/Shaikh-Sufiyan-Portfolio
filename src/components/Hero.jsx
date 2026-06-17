import { useState, useEffect } from 'react';
import { Mail, FileText, ArrowRight } from 'lucide-react';
import { personalInfo, socialLinks } from '../config';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = personalInfo.title.split(' · ');

  useEffect(() => {
    let timer;
    const currentFullText = titles[titleIndex];
    
    const tick = () => {
      if (!isDeleting) {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
        if (typedText === currentFullText) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      // Typing speed: 100ms for writing, 50ms for deleting
      const speed = isDeleting ? 50 : 100;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, titleIndex, titles]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-bg-primary"
    >
      {/* Floating gradient blobs behind hero */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-accent-primary gradient-blob animate-float" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-soft gradient-blob animate-float" style={{ animationDelay: '2s' }}></div>

      {/* Grid container */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full">
        {/* Left Column - Intro */}
        <div className="lg:col-span-7 text-left flex flex-col items-start justify-center order-2 lg:order-1">
          {/* Opportunities Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-primary/10 border border-accent-primary/30 text-accent-soft text-xs font-semibold tracking-wider uppercase mb-6 shadow-[0_0_15px_rgba(61,90,128,0.15)] animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            👋 Open to Opportunities
          </div>

          {/* Heading */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-text-light mb-4">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-accent-primary via-accent-soft to-accent-soft bg-clip-text text-transparent drop-shadow-sm">
              {personalInfo.name}
            </span>
          </h1>

          {/* Subtitle - Typewriter */}
          <div className="min-h-[36px] flex items-center mb-4">
            <p className="font-heading text-lg sm:text-xl md:text-2xl text-accent-soft font-semibold tracking-wide">
              {typedText}
              <span className="animate-pulse font-light text-accent-primary ml-0.5">|</span>
            </p>
          </div>

          {/* Tagline */}
          <p className="text-text-light/75 text-base sm:text-lg mb-8 max-w-xl font-normal leading-relaxed">
            "{personalInfo.tagline}"
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent-primary hover:bg-accent-primary/80 text-text-light font-heading font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(61,90,128,0.3)] hover:shadow-[0_4px_25px_rgba(61,90,128,0.5)] hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.resumeLink}
              className="inline-flex items-center gap-2 border border-accent-primary/40 hover:border-accent-soft/60 bg-transparent hover:bg-accent-primary/10 text-text-light font-heading font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Download CV
              <FileText className="w-4 h-4 text-accent-soft" />
            </a>
          </div>

          {/* Social Row */}
          <div className="flex items-center gap-5">
            <span className="text-text-light/40 text-xs font-semibold uppercase tracking-widest mr-2">Follow Me</span>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-bg-secondary/40 border border-accent-primary/10 hover:border-accent-soft/40 hover:bg-bg-secondary hover:text-accent-soft transition-all duration-300 hover:scale-110 shadow-sm"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-bg-secondary/40 border border-accent-primary/10 hover:border-accent-soft/40 hover:bg-bg-secondary hover:text-accent-soft transition-all duration-300 hover:scale-110 shadow-sm"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-bg-secondary/40 border border-accent-primary/10 hover:border-accent-soft/40 hover:bg-bg-secondary hover:text-accent-soft transition-all duration-300 hover:scale-110 shadow-sm"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={socialLinks.email}
              className="p-2.5 rounded-lg bg-bg-secondary/40 border border-accent-primary/10 hover:border-accent-soft/40 hover:bg-bg-secondary hover:text-accent-soft transition-all duration-300 hover:scale-110 shadow-sm"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column - Glowing Profile Photo */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center animate-float">
            {/* Glowing Backdrop Blob */}
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-accent-primary/45 blur-[45px] z-0" />

            {/* Rotating Cyber Outer Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent-soft/30 animate-spin-slow z-10" />

            {/* Solid Steel Blue Glowing Inner Ring */}
            <div className="absolute inset-2.5 rounded-full border-[3px] border-accent-primary/60 shadow-[0_0_25px_rgba(61,90,128,0.6)] z-10 animate-pulse" />

            {/* Photo Container */}
            <div className="relative w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] rounded-full overflow-hidden border-4 border-bg-primary z-20 shadow-2xl">
              <img
                src={personalInfo.profilePhoto}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-center transform hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative wave or arrow pointing down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50 hover:opacity-100 transition-opacity z-10 cursor-pointer">
        <a href="#about" className="flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-text-light/65 mb-1">Scroll Down</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-bounce" />
        </a>
      </div>
    </section>
  );
}
