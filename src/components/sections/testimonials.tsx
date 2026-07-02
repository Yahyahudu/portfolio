import { Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { testimonials } from "@/data/profile";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 dark:bg-white/[0.015] bg-gray-100/60 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            What Clients Say
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <Reveal
              key={i}
              duration={0.5}
              delay={i * 100}
              className="glass-card rounded-2xl p-7 card-lift border-dashed border-2 dark:border-white/10 border-gray-300 text-center"
            >
              <Quote className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-sm text-gray-400 dark:text-gray-500 italic mb-3">
                &quot;{t.quote}&quot;
              </p>
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500">
                — {t.author}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
