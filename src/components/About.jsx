import { aboutData } from '../config';

export default function About() {
  const { stats, bio, hobbies } = aboutData;

  // Split bio by double newline to render paragraphs correctly
  const paragraphs = bio.split('\n\n');

  return (
    <section
      id="about"
      className="reveal py-24 bg-bg-secondary relative overflow-hidden"
    >
      {/* Background glow lines */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-primary/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-soft/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            About Me
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - 2x2 Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl flex flex-col items-start text-left border border-accent-primary/10 hover:border-accent-soft/30 hover:scale-[1.02] transition-all duration-300"
              >
                <span className="text-3xl mb-4 p-2 bg-bg-primary/55 rounded-xl border border-accent-primary/5 shadow-inner">
                  {stat.emoji}
                </span>
                <p className="text-text-light/90 text-sm font-semibold leading-snug tracking-wide font-heading">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column - Bio Paragraph */}
          <div className="lg:col-span-6 text-left flex flex-col justify-between h-full">
            <div className="space-y-6">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-accent-soft">
                Hey there! 👋
              </h3>
              {paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-text-light/80 text-base leading-relaxed font-light"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Hobbies Bottom Row */}
        <div className="mt-16 pt-8 border-t border-accent-primary/10">
          <h4 className="font-heading text-xs uppercase tracking-widest text-text-light/40 mb-6 text-center sm:text-left">
            When I'm not in front of a screen
          </h4>
          <div className="flex flex-wrap justify-center sm:justify-start gap-4">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-bg-primary/50 border border-accent-primary/10 hover:border-accent-soft/30 text-text-light/95 hover:text-accent-soft text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:scale-105"
              >
                <span className="text-lg">{hobby.emoji}</span>
                <span className="font-heading">{hobby.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
