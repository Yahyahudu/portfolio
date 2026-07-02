import { Reveal } from "@/components/reveal";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Professional Journey
          </h2>
        </Reveal>

        <div className="space-y-8">
          {experience.map((item, i) => (
            <Reveal
              key={item.role + item.company}
              duration={0.6}
              delay={i * 100}
              className="glass-card rounded-2xl p-6 sm:p-8 card-lift"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-bold dark:text-white text-gray-800 text-lg">
                    {item.role}
                  </h3>
                  <p className="text-indigo-500 font-medium text-sm">
                    {item.company}
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-full glass-card text-xs font-semibold dark:text-gray-300 text-gray-600 whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-indigo-500 mt-1">▸</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
