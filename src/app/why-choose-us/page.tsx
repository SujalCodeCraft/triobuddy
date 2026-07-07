import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Cta } from "@/components/sections/cta";
import { Process } from "@/components/sections/process";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { whyChooseUs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Why Choose Us — TrioBuddy",
  description:
    "See how TrioBuddy partners with businesses through dedicated teams, secure delivery, and long-term support.",
};

export default function WhyChooseUsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Why TrioBuddy"
          title="A partner invested in your outcomes"
          description="We work as an extension of your team — with clear communication, secure practices, and support that doesn't end at launch."
        />

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-surface p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <item.icon className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Process />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
