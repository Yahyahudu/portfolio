import { Reveal } from "@/components/reveal";
import { iconMap } from "@/lib/icon-map";
import { achievements } from "@/data/profile";

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Achievements
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Milestones &amp; Impact
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon];
            return (
              <Reveal
                key={a.text}
                duration={0.5}
                delay={i * 80}
                className="glass-card rounded-2xl p-6 card-lift text-center"
              >
                <Icon className={`w-7 h-7 ${a.color} mx-auto mb-3`} />
                <p className="text-sm font-medium dark:text-white text-gray-800">
                  {a.text}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
