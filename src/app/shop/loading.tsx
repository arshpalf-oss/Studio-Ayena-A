export default function ShopLoading() {
  return (
    <div>
      <section className="border-b border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
          <div className="h-3 w-32 animate-pulse bg-espresso/10" />
          <div className="mt-6 h-12 w-2/3 max-w-xl animate-pulse bg-espresso/10" />
          <div className="mt-5 h-4 w-full max-w-md animate-pulse bg-espresso/10" />
        </div>
      </section>
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <div className="hidden space-y-4 lg:block">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-5 w-full animate-pulse bg-espresso/10" />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index}>
                <div className="aspect-[4/5] w-full animate-pulse bg-ivory" />
                <div className="mt-4 h-3 w-20 animate-pulse bg-espresso/10" />
                <div className="mt-2 h-5 w-3/4 animate-pulse bg-espresso/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
