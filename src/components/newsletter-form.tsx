"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Please try again in a moment.");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "You are on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network hiccup — please try again.");
    }
  }

  const isDark = variant === "dark";

  if (status === "success") {
    return (
      <p
        className={`flex items-center gap-2 text-sm ${isDark ? "text-cream" : "text-espresso"}`}
      >
        <CheckIcon size={16} />
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`flex items-center border-b ${
          isDark ? "border-cream/30" : "border-espresso/20"
        }`}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          className={`w-full bg-transparent py-3 text-sm outline-none ${
            isDark
              ? "text-cream placeholder:text-cream/45"
              : "text-ink placeholder:text-stone/60"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe"
          className={`grid h-9 w-9 shrink-0 place-items-center transition hover:translate-x-0.5 disabled:opacity-40 ${
            isDark ? "text-cream" : "text-ink"
          }`}
        >
          <ArrowRightIcon size={17} />
        </button>
      </div>
      {status === "error" ? (
        <p className="mt-2 text-xs text-oxblood">{message}</p>
      ) : (
        <p className={`mt-2 text-[0.7rem] ${isDark ? "text-cream/45" : "text-stone/80"}`}>
          Private previews, atelier notes and first access. No noise.
        </p>
      )}
    </form>
  );
}
