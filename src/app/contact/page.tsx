import { Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";

export const metadata: Metadata = {
  title: "Contact Us — TrioBuddy",
  description: "Get in touch with TrioBuddy to discuss your next software project.",
};

const socials = [
  { icon: GithubIcon, href: "#", label: "GitHub" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: XIcon, href: "#", label: "Twitter" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Contact Us"
          title="Let's talk about your project"
          description="Share a few details about what you're building and our team will follow up."
        />

        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_1.4fr]">
          <Reveal direction="left">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Mail className="h-5.5 w-5.5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">Email Us</h3>
                <p className="mt-2 text-sm text-muted">hello@triobuddy.com</p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <MessageCircle className="h-5.5 w-5.5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">Prefer to chat?</h3>
                <p className="mt-2 text-sm text-muted">
                  Fill out the form and let us know the best way to reach you.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-sm font-semibold text-foreground">Follow Us</h3>
                <div className="mt-4 flex gap-3">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <ContactForm />
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
