export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="flex gap-4">
          <div className="hidden w-[92px] shrink-0 flex-col gap-3 lg:flex">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="aspect-[4/5] w-full animate-pulse bg-ivory" />
            ))}
          </div>
          <div className="aspect-[4/5] w-full animate-pulse bg-ivory" />
        </div>
        <div>
          <div className="h-3 w-24 animate-pulse bg-espresso/10" />
          <div className="mt-4 h-12 w-3/4 animate-pulse bg-espresso/10" />
          <div className="mt-4 h-4 w-1/2 animate-pulse bg-espresso/10" />
          <div className="mt-3 h-4 w-32 animate-pulse bg-espresso/10" />
          <div className="mt-6 space-y-2">
            <div className="h-4 w-full animate-pulse bg-espresso/10" />
            <div className="h-4 w-5/6 animate-pulse bg-espresso/10" />
          </div>
          <div className="mt-8 h-14 w-full animate-pulse bg-ivory" />
          <div className="mt-3 h-14 w-full animate-pulse bg-ivory" />
          <div className="mt-3 h-14 w-full animate-pulse bg-ink/20" />
        </div>
      </div>
    </div>
  );
}
