import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — TrioBuddy",
  description:
    "Custom software, web & mobile, cloud & DevOps, AI/ML, blockchain, and UI/UX design services from TrioBuddy.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Our Services"
          title="Software services built around your goals"
          description="Whether you need a full product team or focused expertise for one phase of the build, we cover the full lifecycle."
        />

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.06}>
                <div
                  id={service.slug}
                  className="h-full scroll-mt-24 rounded-2xl border border-border bg-surface p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <service.icon className="h-5.5 w-5.5" />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-foreground">{service.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-5 space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
