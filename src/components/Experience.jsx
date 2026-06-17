import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { experienceData } from '../config';

export default function Experience() {
  return (
    <section
      id="experience"
      className="reveal py-24 bg-bg-secondary relative overflow-hidden"
    >
      {/* Background glow blobbies */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent-soft/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            Experience
          </h2>
          <p className="text-text-light/50 text-sm mt-2 font-heading tracking-wider uppercase">
            My professional journey & industry internships
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-accent-primary/20 ml-4 md:ml-12 pl-8 md:pl-16 py-4 space-y-12">
          {experienceData.map((exp, index) => (
            <div key={index} className="relative group">
              {/* Pulsing Timeline Dot */}
              <div className="absolute -left-[41px] md:-left-[73px] top-1.5 flex items-center justify-center">
                {/* Outer Pulse Ring */}
                <div className="absolute w-6 h-6 rounded-full bg-accent-primary/20 animate-pulse-ring" />
                {/* Inner Core Dot */}
                <div className="relative w-4 h-4 rounded-full bg-accent-primary border-2 border-bg-secondary shadow-[0_0_10px_#3D5A80]" />
              </div>

              {/* Glassy Timeline Card */}
              <div className="glass-card p-6 md:p-8 rounded-3xl border-l-[6px] border-l-accent-primary border border-accent-primary/10 hover:border-accent-soft/30 hover:scale-[1.01] transition-all duration-300">
                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-text-light/95 tracking-wide">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase className="w-4 h-4 text-accent-soft" />
                      <span className="font-heading text-sm font-semibold text-accent-soft">
                        {exp.company}
                      </span>
                    </div>
                  </div>
                  
                  {/* Metadata labels */}
                  <div className="flex flex-wrap gap-3 text-xs md:text-sm text-text-light/60 font-medium">
                    <span className="flex items-center gap-1 bg-bg-primary/50 px-3 py-1.5 rounded-full border border-accent-primary/10">
                      <Calendar className="w-3.5 h-3.5 text-accent-soft" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-bg-primary/50 px-3 py-1.5 rounded-full border border-accent-primary/10">
                      <MapPin className="w-3.5 h-3.5 text-accent-soft" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Points List */}
                <ul className="space-y-3.5 text-left text-text-light/85 font-light text-sm sm:text-base leading-relaxed">
                  {exp.points.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-start gap-3">
                      <span className="text-accent-soft text-lg leading-none mt-0.5">•</span>
                      <span>
                        {/* Make the domain names / links interactive */}
                        {point.includes('paarvedanfoundation.org') ? (
                          <>
                            {point.split('paarvedanfoundation.org')[0]}
                            <a
                              href="https://paarvedanfoundation.org"
                              target="_blank"
                              rel="noreferrer"
                              className="text-accent-soft hover:underline font-medium"
                            >
                              paarvedanfoundation.org
                            </a>
                            {point.split('paarvedanfoundation.org')[1]}
                          </>
                        ) : (
                          point
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
