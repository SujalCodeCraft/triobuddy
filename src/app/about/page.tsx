import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — TrioBuddy",
  description:
    "TrioBuddy is a software development partner helping businesses design, build, and scale digital products.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="About Us"
          title="A software partner for ambitious teams"
          description="TrioBuddy works with startups and growing businesses to turn product ideas into reliable, well-engineered software."
        />

        <section className="mx-auto max-w-3xl px-6 py-16 text-center">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">Our Mission</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We exist to help businesses ship software that actually works — reliable, secure, and
              built to scale alongside the product. We take on the parts of the process that are
              hard to get right, from architecture to delivery, so our clients can focus on their
              customers.
            </p>
          </Reveal>
        </section>

        <section className="bg-surface-muted py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="What We Value"
              title="How we approach every engagement"
            />

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.1}>
                  <div className="text-center sm:text-left">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent sm:mx-0">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
