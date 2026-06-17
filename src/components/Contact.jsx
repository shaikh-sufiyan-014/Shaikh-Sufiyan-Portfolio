import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { personalInfo, socialLinks, contactData } from '../config';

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    
    // Construct dynamic mailto link
    const subject = encodeURIComponent(`Message from ${name} via Portfolio`);
    const body = encodeURIComponent(
      `Hello Sufiyan,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`
    );
    
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    
    // Reset form after launching mail client
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="reveal py-24 bg-bg-primary relative overflow-hidden"
    >
      {/* Background glow blobbies */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-accent-soft/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            {contactData.heading || "Let's Connect"}
          </h2>
          <p className="text-text-light/70 text-base mt-2 max-w-xl text-left leading-relaxed">
            {contactData.subtext}
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Quick Contact Cards & Social Row */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-accent-primary/10 hover:border-accent-soft/30 transition-all duration-300">
                <span className="p-3 bg-bg-secondary/70 border border-accent-primary/10 rounded-xl text-accent-soft shadow-inner">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-xs font-semibold text-text-light/40 uppercase tracking-wider mb-0.5">Email Me</h4>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-text-light/90 hover:text-accent-soft text-sm sm:text-base font-medium transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-accent-primary/10 hover:border-accent-soft/30 transition-all duration-300">
                <span className="p-3 bg-bg-secondary/70 border border-accent-primary/10 rounded-xl text-accent-soft shadow-inner">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-xs font-semibold text-text-light/40 uppercase tracking-wider mb-0.5">Call / WhatsApp</h4>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-text-light/90 hover:text-accent-soft text-sm sm:text-base font-medium transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-accent-primary/10 hover:border-accent-soft/30 transition-all duration-300">
                <span className="p-3 bg-bg-secondary/70 border border-accent-primary/10 rounded-xl text-accent-soft shadow-inner">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-xs font-semibold text-text-light/40 uppercase tracking-wider mb-0.5">Location</h4>
                  <p className="text-text-light/90 text-sm sm:text-base font-medium">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Socials Link Center Block */}
            <div className="bg-bg-secondary/30 border border-accent-primary/15 rounded-3xl p-6 flex flex-col items-start gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-light/40">Social Channels</span>
              <div className="flex gap-4">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-bg-primary/50 border border-accent-primary/10 hover:border-accent-soft hover:text-bg-primary hover:shadow-[0_0_20px_rgba(122,155,191,0.4)] transition-all duration-300 text-text-light/80 hover:scale-105"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-6 h-6" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-bg-primary/50 border border-accent-primary/10 hover:border-accent-soft hover:text-bg-primary hover:shadow-[0_0_20px_rgba(122,155,191,0.4)] transition-all duration-300 text-text-light/80 hover:scale-105"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-6 h-6" />
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-bg-primary/50 border border-accent-primary/10 hover:border-accent-soft hover:text-bg-primary hover:shadow-[0_0_20px_rgba(122,155,191,0.4)] transition-all duration-300 text-text-light/80 hover:scale-105"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7 flex">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-accent-primary/15 w-full flex flex-col justify-between">
              <form onSubmit={handleSubmit} className="space-y-6 text-left w-full">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-text-light/45 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-bg-primary/60 border border-accent-primary/20 focus:border-accent-soft rounded-xl px-4 py-3.5 text-text-light text-sm font-medium placeholder-text-light/35 focus:outline-none focus:ring-1 focus:ring-accent-soft transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-text-light/45 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-bg-primary/60 border border-accent-primary/20 focus:border-accent-soft rounded-xl px-4 py-3.5 text-text-light text-sm font-medium placeholder-text-light/35 focus:outline-none focus:ring-1 focus:ring-accent-soft transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-text-light/45 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="What's on your mind?..."
                    className="w-full bg-bg-primary/60 border border-accent-primary/20 focus:border-accent-soft rounded-xl px-4 py-3.5 text-text-light text-sm font-medium placeholder-text-light/35 focus:outline-none focus:ring-1 focus:ring-accent-soft transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-accent-primary/80 text-text-light font-heading font-semibold text-sm px-6 py-4 rounded-xl transition-all duration-300 cursor-pointer shadow-[0_4px_15px_rgba(61,90,128,0.2)] hover:shadow-[0_4px_20px_rgba(61,90,128,0.45)] hover:-translate-y-0.5"
                >
                  Send Message
                  <Send className="w-4 h-4 text-accent-soft" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
