import { Reveal } from "@/components/reveal";
import { about, profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal direction="right" duration={0.8} className="relative">
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden glass-card p-3">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500/30 via-blue-500/20 to-teal-500/30 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-8xl font-black gradient-text">
                    {profile.initial}
                  </span>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-mono">
                    Full Stack Engineer
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 px-4 py-3 glass-card rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-semibold dark:text-white text-gray-800">
                    {about.yearsExperience}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" duration={0.8}>
            <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 mb-6 tracking-tight">
              Passionate About Building{" "}
              <span className="gradient-text">Impactful Software</span>
            </h2>

            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-gray-600 dark:text-gray-400 leading-relaxed ${
                  i === about.paragraphs.length - 1 ? "mb-8" : "mb-5"
                }`}
              >
                {p.strong ? (
                  <>
                    I&apos;m a dedicated Full Stack Software Engineer based in
                    Abuja, Nigeria, with deep expertise in{" "}
                    <strong className="dark:text-white text-gray-800">
                      {p.strong}
                    </strong>
                    . I specialize in crafting scalable, secure, and
                    high-performance digital solutions that address
                    real-world business challenges.
                  </>
                ) : p.em ? (
                  <>
                    My goal is simple:{" "}
                    <em className="text-indigo-500">
                      to build software that genuinely improves how
                      businesses operate and how people live.
                    </em>
                  </>
                ) : (
                  p.text
                )}
              </p>
            ))}

            <div className="grid grid-cols-2 gap-4">
              {about.quickInfo.map((item) => (
                <div key={item.label} className="glass-card rounded-xl p-4">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.label}
                  </span>
                  <p className="font-semibold dark:text-white text-gray-800 text-sm">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
