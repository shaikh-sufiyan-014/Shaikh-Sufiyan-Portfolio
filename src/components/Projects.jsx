import { ExternalLink, FolderGit2, AlertCircle } from 'lucide-react';
import { projectsData } from '../config';

export default function Projects() {
  return (
    <section
      id="projects"
      className="reveal py-24 bg-bg-primary relative overflow-hidden"
    >
      {/* Background glow blobbies */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-accent-soft/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-accent-primary/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-text-light tracking-tight glow-underline">
            What I've Built
          </h2>
          <p className="text-text-light/50 text-sm mt-2 font-heading tracking-wider uppercase">
            A showcase of my recent coding and design projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const isComingSoon = project.comingSoon;
            return (
              <div
                key={index}
                className={`glass-card rounded-3xl border-t-4 border-t-accent-primary flex flex-col justify-between p-6 sm:p-8 relative transition-all duration-300 ${
                  isComingSoon
                    ? 'opacity-65 border-t-accent-primary/30 border border-accent-primary/5 hover:border-accent-primary/15'
                    : 'border border-accent-primary/10 hover:border-accent-soft/35'
                }`}
              >
                {/* Coming Soon Badge */}
                {isComingSoon && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-accent-primary/10 border border-accent-primary/30 text-accent-soft text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-md">
                    <AlertCircle className="w-3 h-3" />
                    Coming Soon
                  </div>
                )}

                <div>
                  {/* Folder Icon / Logo */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="p-3 bg-bg-secondary/70 border border-accent-primary/10 rounded-2xl text-accent-soft shadow-inner">
                      <FolderGit2 className="w-6 h-6" />
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-text-light/95 tracking-wide mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-light/70 font-light text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIndex) => (
                      <span
                        key={tIndex}
                        className="font-sans text-[11px] font-semibold text-text-light/60 bg-bg-primary/40 px-2.5 py-1 rounded-md border border-accent-primary/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-accent-primary/10">
                    {project.links.map((link, lIndex) => {
                      if (isComingSoon) {
                        return (
                          <span
                            key={lIndex}
                            className="text-text-light/40 text-xs font-semibold uppercase tracking-wider cursor-default flex items-center gap-1.5"
                          >
                            {link.label}
                          </span>
                        );
                      }
                      return (
                        <a
                          key={lIndex}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-accent-soft hover:text-text-light text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
                        >
                          {link.label}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
