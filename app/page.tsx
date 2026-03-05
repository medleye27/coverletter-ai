import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight">LetterDraft</span>
          <Link href="/generate">
            <Button size="sm">Try free</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <Badge className="mb-6" variant="secondary">
          AI-powered in seconds
        </Badge>
        <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
          Cover letters that actually<br />get you interviews
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
          Paste a job description, upload your resume, and get a tailored cover
          letter in under 30 seconds. No generic templates. No fluff.
        </p>
        <Link href="/generate">
          <Button size="lg" className="px-10 py-6 text-base">
            Generate my cover letter
          </Button>
        </Link>
        <p className="text-sm text-muted-foreground mt-4">
          3 free letters — no account required
        </p>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mx-auto mb-4">
                {i + 1}
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Simple pricing</h2>
          <p className="text-muted-foreground mb-10">
            Pay only for what you need. No subscriptions, no commitments.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border p-8">
              <h3 className="font-bold text-lg mb-1">Free</h3>
              <p className="text-4xl font-extrabold mb-4">$0</p>
              <ul className="text-sm text-muted-foreground space-y-2 text-left mb-6">
                <li>3 cover letters</li>
                <li>PDF or text resume</li>
                <li>Copy &amp; download</li>
              </ul>
              <Link href="/generate">
                <Button variant="outline" className="w-full">Get started</Button>
              </Link>
            </div>
            <div className="bg-primary text-primary-foreground rounded-2xl p-8">
              <h3 className="font-bold text-lg mb-1">Pro Pack</h3>
              <p className="text-4xl font-extrabold mb-1">$9</p>
              <p className="text-sm opacity-70 mb-4">one-time</p>
              <ul className="text-sm opacity-90 space-y-2 text-left mb-6">
                <li>25 cover letters</li>
                <li>PDF or text resume</li>
                <li>Copy &amp; download</li>
                <li>Priority generation</li>
              </ul>
              <Link href="/generate">
                <Button variant="secondary" className="w-full">Buy Pro Pack</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-sm text-muted-foreground border-t">
        &copy; {new Date().getFullYear()} LetterDraft. All rights reserved.
      </footer>
    </main>
  );
}

const steps = [
  {
    title: "Paste the job description",
    desc: "Copy the full job posting from anywhere — LinkedIn, company site, or a job board.",
  },
  {
    title: "Add your resume",
    desc: "Upload a PDF or paste your resume text. We pull out the relevant experience automatically.",
  },
  {
    title: "Get your letter",
    desc: "Our AI writes a personalized, professional cover letter tailored to that specific role.",
  },
];
