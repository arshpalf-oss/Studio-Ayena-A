"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-28 text-center md:py-36">
      <p className="label text-brass">Something clouded the glass</p>
      <h1 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02]">
        We could not reflect that page
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone">
        A temporary fault in the atelier. Please try again, or return to the collection while we
        polish things.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
        >
          Try again
        </button>
        <Link
          href="/shop"
          className="border border-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
        >
          Back to the collection
        </Link>
      </div>
    </div>
  );
}
