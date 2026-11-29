"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { StarIcon } from "@/components/icons";

export function ReviewForm({ slug }: { slug: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch(`/api/products/${slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, author, location, title, body }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Please check the form and try again.");
        return;
      }
      setStatus("success");
      setMessage("Thank you — your note is now in the ledger.");
      setAuthor("");
      setLocation("");
      setTitle("");
      setBody("");
      setRating(5);
      router.refresh();
    } catch {
      setStatus("error");
      setMessage("Network hiccup — please try again.");
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-ink px-6 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
      >
        Write a client note
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-espresso/15 bg-cream p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="label text-brass">Add your note</p>
          <h3 className="mt-2 font-display text-2xl">How does it live with you?</h3>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-[0.64rem] tracking-[0.14em] text-stone uppercase hover:text-ink"
        >
          Close
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setRating(value)}
            aria-label={`${value} star${value > 1 ? "s" : ""}`}
            className={`text-brass transition hover:scale-110 ${value <= rating ? "opacity-100" : "opacity-30"}`}
          >
            <StarIcon size={20} filled={value <= rating} />
          </button>
        ))}
        <span className="ml-2 text-[0.7rem] text-stone">{rating} / 5</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <input
          required
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="Your name"
          className="field"
          aria-label="Your name"
        />
        <input
          required
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="City, country"
          className="field"
          aria-label="City and country"
        />
      </div>
      <input
        required
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Headline"
        className="field mt-3"
        aria-label="Review headline"
      />
      <textarea
        required
        rows={4}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Tell us about the finish, the room, the delivery…"
        className="field mt-3 resize-none"
        aria-label="Review"
      />

      {status === "error" ? <p className="mt-3 text-xs text-oxblood">{message}</p> : null}
      {status === "success" ? <p className="mt-3 text-xs text-olive">{message}</p> : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-4 w-full bg-ink px-6 py-3.5 text-[0.68rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso disabled:opacity-60"
      >
        {status === "loading" ? "Submitting…" : "Submit client note"}
      </button>
      <p className="mt-2 text-[0.64rem] text-stone">
        Notes are reviewed by the studio before publication.
      </p>
    </form>
  );
}
