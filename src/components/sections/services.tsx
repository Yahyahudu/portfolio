import { Reveal } from "@/components/reveal";
import { iconMap } from "@/lib/icon-map";
import { services } from "@/data/profile";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            What I Offer
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            End-to-end software development services tailored to your
            business needs.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal
                key={service.title}
                duration={0.5}
                delay={i * 60}
                className="glass-card rounded-2xl p-6 card-lift text-center"
              >
                <Icon className={`w-8 h-8 ${service.color} mx-auto mb-3`} />
                <h3 className="font-semibold dark:text-white text-gray-800">
                  {service.title}
                </h3>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
