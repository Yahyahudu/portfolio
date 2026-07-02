import { Reveal } from "@/components/reveal";
import { projects } from "@/data/profile";

const badgeColors = {
  indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
} as const;

export function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 dark:bg-white/[0.015] bg-gray-100/60 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Work I&apos;m Proud Of
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A selection of production-ready applications built for
            real-world impact.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              duration={0.6}
              delay={i * 100}
              className="glass-card rounded-2xl overflow-hidden card-lift"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold dark:text-white text-gray-800 text-lg">
                    {project.title}
                  </h3>
                  <span
                    className={`shrink-0 ml-3 px-2.5 py-1 rounded-lg text-xs font-medium ${
                      badgeColors[project.badgeColor]
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-gray-200 dark:bg-white/5 text-xs text-gray-600 dark:text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
