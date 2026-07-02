import { Reveal } from "@/components/reveal";
import { iconMap } from "@/lib/icon-map";
import { skillCategories } from "@/data/profile";

const colorClasses = {
  indigo: {
    iconBg: "bg-indigo-500/15",
    icon: "text-indigo-500",
    pill: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  blue: {
    iconBg: "bg-blue-500/15",
    icon: "text-blue-500",
    pill: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  teal: {
    iconBg: "bg-teal-500/15",
    icon: "text-teal-500",
    pill: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  },
  purple: {
    iconBg: "bg-purple-500/15",
    icon: "text-purple-500",
    pill: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  emerald: {
    iconBg: "bg-emerald-500/15",
    icon: "text-emerald-500",
    pill: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
} as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 dark:bg-white/[0.015] bg-gray-100/60 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Technologies I Work With
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A comprehensive toolkit refined through years of hands-on
            development across the full stack.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            const colors = colorClasses[cat.color];
            return (
              <Reveal
                key={cat.title}
                duration={0.6}
                delay={i * 60}
                className={`glass-card rounded-2xl p-6 card-lift ${
                  cat.span ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl ${colors.iconBg} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <h3 className="font-semibold dark:text-white text-gray-800 mb-3 text-lg">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg ${colors.pill} text-xs font-medium`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
