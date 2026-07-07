import { AlertCircle, Building2, Mail, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/admin-header";
import { getSubmissions, type ContactSubmission } from "@/lib/contact-store";

export const metadata: Metadata = {
  title: "Admin Dashboard — TrioBuddy",
  robots: { index: false, follow: false },
};

// Re-reads the submissions file on every request instead of caching a stale list.
export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function AdminDashboardPage() {
  let submissions: ContactSubmission[] = [];
  let loadError: string | null = null;

  try {
    submissions = await getSubmissions();
  } catch (error) {
    console.error("Failed to load contact submissions:", error);
    loadError =
      error instanceof Error && error.message.includes("DATABASE_URL")
        ? error.message
        : "Could not load submissions. Check the database connection and try again.";
  }

  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-4xl flex-1 px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Contact Submissions
            </h1>
            <p className="mt-1 text-sm text-muted">
              {submissions.length} {submissions.length === 1 ? "message" : "messages"} received
            </p>
          </div>
        </div>

        {loadError ? (
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-400/10 p-6 text-sm text-red-400">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            {loadError}
          </div>
        ) : submissions.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border p-12 text-center">
            <MessageSquare className="mx-auto h-8 w-8 text-muted" />
            <p className="mt-3 text-sm text-muted">No contact submissions yet.</p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {submissions.map((submission) => (
              <li
                key={submission.id}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-base font-semibold text-foreground">{submission.name}</h2>
                  <time className="text-xs text-muted" dateTime={submission.createdAt}>
                    {formatDate(submission.createdAt)}
                  </time>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <a
                    href={`mailto:${submission.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {submission.email}
                  </a>
                  {submission.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      {submission.phone}
                    </span>
                  )}
                  {submission.company && (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5" />
                      {submission.company}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                  {submission.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
