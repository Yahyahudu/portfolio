import { GraduationCap, Award } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { education } from "@/data/profile";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 dark:bg-white/[0.015] bg-gray-100/60 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Education &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Academic Background
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          <Reveal duration={0.6} className="glass-card rounded-2xl p-6 card-lift">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
            </div>
            <h3 className="font-semibold dark:text-white text-gray-800 mb-2">
              {education.degree.title}
            </h3>
            <p className="text-indigo-500 font-medium text-sm mb-1">
              {education.degree.field}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {education.degree.school}
            </p>
          </Reveal>

          <Reveal
            duration={0.6}
            delay={100}
            className="glass-card rounded-2xl p-6 card-lift border-dashed border-2 dark:border-white/10 border-gray-300"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 flex items-center justify-center mb-4">
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="font-semibold dark:text-white text-gray-800 mb-2">
              {education.certifications.title}
            </h3>
            <p className="text-sm text-gray-400 dark:text-gray-500 italic">
              {education.certifications.note}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {education.certifications.subnote}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
