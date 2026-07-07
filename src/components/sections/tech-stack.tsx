import { SectionHeading } from "@/components/ui/section-heading";
import { techStack } from "@/lib/data";

export function TechStack() {
  const loop = [...techStack, ...techStack];

  return (
    <section id="stack" className="bg-surface-muted py-24">
      <SectionHeading eyebrow="Our Toolkit" title="Technologies we build with" />

      <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-4">
          {loop.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="flex items-center rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-muted whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
