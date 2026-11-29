"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/icons";

const PROJECT_TYPES = ["Private residence", "Mansion or estate", "Castle or château", "Hotel or members' club", "Yacht or jet", "Other"];
const BUDGETS = ["$3,000 – $6,000", "$6,000 – $12,000", "$12,000 – $25,000", "$25,000 – $60,000", "$60,000 +"];
const SHAPES = ["Arch", "Round", "Oval", "Rectangular", "Scalloped", "Trumeau", "Triptych", "Entirely new"];
const FINISHES = ["24k gold leaf", "Aged silver leaf", "Antiqued brass", "Blackened steel", "Fumed oak", "Ivory lacquer", "Undecided"];

export function BespokeForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0],
    shape: SHAPES[0],
    dimensions: "",
    finish: FINISHES[0],
    glass: "Undecided",
    budget: BUDGETS[1],
    notes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/bespoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; reference?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Please check the form and try again.");
        return;
      }
      setStatus("success");
      setMessage(
        `Thank you — your brief is with the studio${data.reference ? ` (ref. ${data.reference})` : ""}. We reply within one business day.`,
      );
    } catch {
      setStatus("error");
      setMessage("Network hiccup — please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center border border-olive/30 bg-ivory/60 px-8 py-16 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-olive/50 text-olive">
          <CheckIcon size={22} />
        </span>
        <h3 className="mt-5 font-display text-2xl">Your brief has arrived</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border border-ink px-5 py-3 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
        >
          Send another brief
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-espresso/15 bg-cream p-6 md:p-8">
      <p className="label text-brass">Private consultation</p>
      <h3 className="mt-2 font-display text-2xl">Tell us about the room</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          placeholder="Full name"
          aria-label="Full name"
          className="field"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          placeholder="Email"
          aria-label="Email"
          className="field"
        />
        <input
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
          placeholder="Telephone (optional)"
          aria-label="Telephone"
          className="field"
        />
        <select
          value={form.projectType}
          onChange={(event) => update("projectType", event.target.value)}
          aria-label="Project type"
          className="field"
        >
          {PROJECT_TYPES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <select
          value={form.shape}
          onChange={(event) => update("shape", event.target.value)}
          aria-label="Silhouette"
          className="field"
        >
          {SHAPES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input
          value={form.dimensions}
          onChange={(event) => update("dimensions", event.target.value)}
          placeholder="Approx. dimensions (e.g. 48 × 84 in)"
          aria-label="Dimensions"
          className="field"
        />
        <select
          value={form.finish}
          onChange={(event) => update("finish", event.target.value)}
          aria-label="Finish"
          className="field"
        >
          {FINISHES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <select
          value={form.budget}
          onChange={(event) => update("budget", event.target.value)}
          aria-label="Budget"
          className="field"
        >
          {BUDGETS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <textarea
        required
        rows={4}
        value={form.notes}
        onChange={(event) => update("notes", event.target.value)}
        placeholder="The room, the light, the century you have in mind…"
        aria-label="Notes"
        className="field mt-3 resize-none"
      />
      {status === "error" ? <p className="mt-3 text-xs text-oxblood">{message}</p> : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-4 w-full bg-ink px-6 py-4 text-[0.68rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Request a consultation"}
      </button>
      <p className="mt-3 text-[0.64rem] leading-relaxed text-stone">
        No obligation. We will send a fee proposal, a timeline and two or three archival references
        for the shape you have in mind.
      </p>
    </form>
  );
}
