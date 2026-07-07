import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { process } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="How We Work"
        title="A clear process, from idea to launch"
        description="Structured delivery keeps scope, timelines, and quality predictable at every stage."
      />

      <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute top-6 left-0 hidden h-px w-full bg-border lg:block" />

        {process.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.1}>
            <div className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-accent">
                <step.icon className="h-5 w-5" />
              </div>
              <span className="absolute top-0 left-14 text-sm font-semibold text-muted/60">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
