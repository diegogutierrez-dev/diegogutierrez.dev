import { Header } from "@/components/Header";
import { AnimatedSection } from "@/components/AnimatedSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8 sm:px-6 sm:py-16">
        {/* Hero Section */}
        <section className="flex min-h-[50vh] flex-col items-center justify-center text-center sm:min-h-[60vh]">
          <AnimatedSection animation="fade">
            <h1 className="mb-3 font-serif text-4xl font-light tracking-tight sm:mb-4 sm:text-5xl md:text-7xl">
              Diego Gutiérrez
            </h1>
          </AnimatedSection>
          <AnimatedSection animation="fade" delay={0.2}>
            <p className="px-4 font-serif text-lg text-muted sm:text-xl md:text-2xl">
              Engineering Manager & Staff Engineer
            </p>
          </AnimatedSection>
        </section>

        {/* The Narrative */}
        <AnimatedSection animation="slideUp">
          <section className="mx-auto mb-16 max-w-2xl sm:mb-24">
            <h2 className="mb-6 font-serif text-xl font-semibold sm:mb-8 sm:text-2xl">
              About
            </h2>
            <div className="space-y-5 font-serif text-base leading-relaxed sm:space-y-6 sm:text-lg md:text-xl">
              <p>
                I've been building software and the teams behind it for over 13
                years.
              </p>
              <p>
                My journey started with debugging complex systems and evolved
                into designing distributed architectures at scale. Along the
                way, I discovered something important: the hardest system to
                scale isn't the infrastructure. It's the team.
              </p>
              <p>
                These days, I focus on the intersection of technical excellence
                and human systems. I still write code and architect solutions
                (that's where my heart is), but I'm equally invested in building
                the culture, processes, and environments where high-performing
                engineering teams can do their best work.
              </p>
              <p>
                I'm a strong believer in using AI as a supportive tool in
                software development. When used thoughtfully, AI amplifies
                our capabilities and lets us focus on what humans do best:
                creative problem-solving, strategic thinking, and building
                meaningful connections. It's not about replacement; it's about
                enhancement.
              </p>
              <p className="text-muted italic">
                I don't reinvent wheels. I make them spin smoother.
              </p>
            </div>
          </section>
        </AnimatedSection>

        {/* What I Do */}
        <AnimatedSection animation="slideUp" delay={0.1}>
          <section className="mx-auto mb-16 max-w-2xl sm:mb-24">
            <h2 className="mb-6 font-serif text-xl font-semibold sm:mb-8 sm:text-2xl">
              What I Do
            </h2>
            <div className="space-y-4 font-serif text-base leading-relaxed sm:space-y-5 sm:text-lg">
              <p>
                <span className="font-semibold text-foreground">
                  Engineering Leadership:
                </span>{" "}
                <span className="text-muted">
                  Building and scaling engineering teams, establishing technical
                  strategy, and creating cultures of ownership and excellence.
                </span>
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  System Architecture:
                </span>{" "}
                <span className="text-muted">
                  Designing resilient, scalable distributed systems. Cloud-native
                  architectures, microservices, event-driven systems.
                </span>
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  Developer Experience:
                </span>{" "}
                <span className="text-muted">
                  Optimizing workflows, tooling, and processes so engineers can
                  focus on what matters: shipping great software.
                </span>
              </p>
            </div>
          </section>
        </AnimatedSection>

        {/* The Context */}
        <AnimatedSection animation="fade" delay={0.1}>
          <section className="mx-auto mb-16 max-w-2xl sm:mb-24">
            <div className="grid grid-cols-1 gap-5 font-mono text-sm text-muted sm:grid-cols-3 sm:gap-6">
              <div>
                <span className="block text-foreground">Location</span>
                <span>Medellín, Colombia</span>
                <span className="block text-xs">GMT-5</span>
              </div>
              <div>
                <span className="block text-foreground">Languages</span>
                <span>English & Spanish</span>
              </div>
              <div>
                <span className="block text-foreground">Currently</span>
                <span>Building. Learning. Mentoring.</span>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* The Stack */}
        <AnimatedSection animation="fade">
          <section className="mx-auto mb-16 max-w-2xl sm:mb-24">
            <p className="font-mono text-xs leading-relaxed text-muted sm:text-sm">
              <span className="text-foreground">Core Skills:</span> Cloud
              Architecture • Distributed Systems • Team Leadership • Developer
              Experience • DevOps & Platform Engineering
            </p>
          </section>
        </AnimatedSection>

        {/* The Invitation */}
        <AnimatedSection animation="slideUp" delay={0.1}>
          <section className="mx-auto mb-16 max-w-4xl sm:mb-24">
            <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-2">
              <div className="order-last md:order-first">
                <h2 className="mb-4 font-serif text-2xl font-semibold sm:mb-6 sm:text-3xl">
                  Let's Connect
                </h2>
                <p className="mb-6 font-serif text-base leading-relaxed text-muted sm:mb-8 sm:text-lg">
                  Whether you want to discuss engineering challenges, share
                  ideas about technical leadership, or just have a conversation
                  about building great software, I'm always up for a chat.
                </p>

                <div className="flex flex-col gap-3 font-mono text-sm sm:gap-4">
                  <a
                    href="https://calendar.app.google/LHUECVuC68evFo1A6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-accent transition-colors hover:text-foreground active:text-foreground"
                  >
                    Schedule a call
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </a>

                  <div className="flex flex-wrap gap-5 sm:gap-6">
                    <a
                      href="https://www.linkedin.com/in/daguttierrez/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent active:text-accent"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com/diegogutierrez-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent active:text-accent"
                    >
                      GitHub
                    </a>
                    <a
                      href="mailto:me@diegogutierrez.dev"
                      className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent active:text-accent"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </div>

              {/* Profile Image - Simple Fade In */}
              <div className="relative order-first md:order-last">
                <AnimatedSection animation="fade" delay={0.2}>
                  <div
                    className="relative aspect-square overflow-hidden rounded-2xl"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0) 100%)",
                    }}
                  >
                    <Image
                      src="/profile-sketch.png"
                      alt="Diego Gutiérrez"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Footer */}
        <footer className="mx-auto max-w-2xl border-t border-foreground/10 pt-8 text-center sm:pt-12">
          <AnimatedSection animation="fade">
            <p className="font-mono text-xs text-muted sm:text-sm">
              © 2026 Diego Gutiérrez
            </p>
          </AnimatedSection>
        </footer>
      </main>
    </>
  );
}
