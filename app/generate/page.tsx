"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

type Step = "input" | "loading" | "result";

export default function GeneratePage() {
  const [step, setStep] = useState<Step>("input");
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeFileName(file.name);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/parse-resume", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const { text } = await res.json();
      setResumeText(text);
    } else {
      setError("Could not parse PDF. Try pasting your resume as text instead.");
    }
  }

  async function handleGenerate() {
    if (!jobDesc.trim() || !resumeText.trim()) {
      setError("Please fill in both the job description and your resume.");
      return;
    }
    setError("");
    setStep("loading");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDesc, resumeText }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed.");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let output = "";
      setStep("result");
      setResult("");

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          output += decoder.decode(value, { stream: true });
          setResult(output);
        }
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStep("input");
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cover-letter.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setStep("input");
    setResult("");
    setError("");
  }

  return (
    <main className="min-h-screen bg-muted/30">
      {/* Nav */}
      <nav className="border-b px-6 py-4 bg-white">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            LetterDraft
          </Link>
          <span className="text-sm text-muted-foreground">
            3 free letters remaining
          </span>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {step === "input" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1">Generate your cover letter</h1>
              <p className="text-muted-foreground text-sm">
                Fill in both fields below, then hit Generate.
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 text-destructive text-sm rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <Card>
              <CardContent className="pt-6 space-y-2">
                <Label htmlFor="job-desc" className="text-base font-semibold">
                  Job description
                </Label>
                <p className="text-xs text-muted-foreground">
                  Paste the full job posting — the more detail, the better.
                </p>
                <Textarea
                  id="job-desc"
                  placeholder="Paste the job description here..."
                  className="min-h-[180px] resize-none"
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-2">
                <Label className="text-base font-semibold">Your resume</Label>
                <p className="text-xs text-muted-foreground">
                  Upload a PDF or paste your resume text below.
                </p>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {resumeFileName ? `Uploaded: ${resumeFileName}` : "Upload PDF"}
                  </Button>
                  {resumeFileName && (
                    <button
                      className="text-xs text-muted-foreground hover:text-destructive"
                      onClick={() => {
                        setResumeFileName("");
                        setResumeText("");
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                    >
                      Remove
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </div>

                <div className="flex items-center gap-2 my-1">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">or paste text</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                <Textarea
                  placeholder="Paste your resume text here..."
                  className="min-h-[180px] resize-none"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
              </CardContent>
            </Card>

            <Button
              size="lg"
              className="w-full py-6 text-base"
              onClick={handleGenerate}
              disabled={!jobDesc.trim() || !resumeText.trim()}
            >
              Generate cover letter
            </Button>
          </div>
        )}

        {step === "loading" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground text-sm">Writing your cover letter...</p>
          </div>
        )}

        {step === "result" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Your cover letter</h1>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  {copied ? "Copied!" : "Copy"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload}>
                  Download
                </Button>
                <Button size="sm" onClick={handleReset}>
                  New letter
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="pt-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-foreground">
                  {result}
                  {result && <span className="animate-pulse">|</span>}
                </pre>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}
