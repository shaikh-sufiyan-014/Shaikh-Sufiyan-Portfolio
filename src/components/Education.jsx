import { GraduationCap, Award, Calendar } from 'lucide-react';
import { educationData } from '../config';

export default function Education() {
  return (
    <section
      id="education"
      className="reveal py-24 bg-bg-secondary relative overflow-hidden"
    >
      {/* Background glow blobbies */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-accent-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-soft/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            Education
          </h2>
          <p className="text-text-light/50 text-sm mt-2 font-heading tracking-wider uppercase">
            My academic milestones and training background
          </p>
        </div>

        {/* Education Horizontal Cards Row / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((edu, index) => {
            const isCurrent = edu.current;
            return (
              <div
                key={index}
                className={`glass-card p-8 rounded-3xl border flex flex-col justify-between relative transition-all duration-300 ${
                  isCurrent
                    ? 'border-accent-soft/40 shadow-[0_0_20px_rgba(122,155,191,0.15)] bg-bg-secondary/65 scale-[1.02]'
                    : 'border-accent-primary/10 hover:border-accent-soft/30'
                }`}
              >
                {/* Current Enrollment Badge */}
                {isCurrent && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md shadow-[0_0_10px_rgba(16,185,129,0.1)] animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Currently Enrolled
                  </div>
                )}

                <div>
                  {/* Icon */}
                  <div className="flex items-center gap-3.5 mb-6">
                    <span className="p-3 bg-bg-primary/50 border border-accent-primary/10 rounded-2xl text-accent-soft shadow-inner">
                      {edu.emoji === '🏫' ? (
                        <Award className="w-6 h-6" />
                      ) : (
                        <GraduationCap className="w-6 h-6" />
                      )}
                    </span>
                  </div>

                  {/* Institution name */}
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-text-light/95 tracking-wide mb-2">
                    {edu.institution}
                  </h3>

                  {/* Degree name */}
                  <p className="text-accent-soft/90 font-heading text-sm font-semibold mb-4 leading-relaxed">
                    {edu.degree}
                  </p>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-accent-primary/10 text-xs sm:text-sm text-text-light/65 font-medium">
                  <Calendar className="w-4 h-4 text-accent-primary" />
                  <span>{edu.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
