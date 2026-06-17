import { skillsData } from '../config';

export default function Skills() {
  return (
    <section
      id="skills"
      className="reveal py-24 bg-bg-primary relative overflow-hidden"
    >
      {/* Background glow blobbies */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-accent-soft/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            My Stack
          </h2>
          <p className="text-text-light/50 text-sm mt-2 font-heading tracking-wider uppercase">
            Technologies & tools I use to bring ideas to life
          </p>
        </div>

        {/* 4 Groups Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((group, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-3xl border border-accent-primary/15 hover:border-accent-soft/40 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-6">
                <span className="text-2xl p-2.5 bg-bg-secondary/60 rounded-2xl border border-accent-primary/10 shadow-inner">
                  {group.emoji}
                </span>
                <h3 className="font-heading font-bold text-xl text-text-light/95 tracking-wide">
                  {group.category}
                </h3>
              </div>

              {/* Skills Badges List */}
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, sIndex) => (
                  <span
                    key={sIndex}
                    className="font-sans text-xs sm:text-sm font-medium tracking-wide text-text-light/85 bg-bg-primary/50 border border-accent-primary/10 hover:border-accent-soft/55 hover:text-accent-soft hover:shadow-[0_0_12px_rgba(122,155,191,0.2)] hover:-translate-y-0.5 px-4 py-2.5 rounded-xl transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
