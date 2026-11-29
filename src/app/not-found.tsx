import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-28 text-center md:py-36">
      <p className="label text-brass">404 · Nothing reflected here</p>
      <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02]">
        This mirror has been taken down
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone">
        The page you were looking for is no longer in the salon. It may have been sold, moved to the
        archive, or never existed at all.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="bg-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
        >
          Shop the collection
        </Link>
        <Link
          href="/"
          className="border border-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
