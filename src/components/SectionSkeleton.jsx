function Bar({ className = '' }) {
  return <div className={`skeleton rounded-full ${className}`} aria-hidden="true" />;
}

function CardSkeleton() {
  return (
    <div className="card p-6">
      <Bar className="h-11 w-11 rounded-[14px]" />
      <Bar className="mt-5 h-5 w-2/3" />
      <Bar className="mt-3 h-3 w-full" />
      <Bar className="mt-2 h-3 w-5/6" />
      <Bar className="mt-5 h-3 w-1/2" />
    </div>
  );
}

export function FeaturesSkeleton() {
  return (
    <section className="section" aria-busy="true" aria-label="Loading capabilities">
      <div className="container-page">
        <Bar className="h-3 w-28" />
        <Bar className="mt-4 h-10 w-full max-w-xl" />
        <Bar className="mt-3 h-4 w-full max-w-2xl" />
        <div className="mt-10 flex gap-2">
          <Bar className="h-9 w-32" />
          <Bar className="h-9 w-24" />
          <Bar className="h-9 w-24" />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShowcaseSkeleton() {
  return (
    <section
      className="section border-y border-hairline bg-surface"
      aria-busy="true"
      aria-label="Loading app tour"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Bar className="mx-auto h-3 w-28" />
          <Bar className="mx-auto mt-4 h-10 w-full" />
          <Bar className="mx-auto mt-3 h-4 w-4/5" />
        </div>
        <Bar className="mx-auto mt-8 h-11 w-64" />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Bar className="h-6 w-40" />
            <Bar className="mt-5 h-9 w-full max-w-md" />
            <Bar className="mt-3 h-4 w-full max-w-lg" />
            <Bar className="mt-2 h-4 w-5/6 max-w-md" />
            <Bar className="mt-6 h-4 w-3/4 max-w-sm" />
            <Bar className="mt-3 h-4 w-2/3 max-w-sm" />
          </div>
          <div className="skeleton mx-auto h-[390px] w-full max-w-[340px] rounded-[30px]" />
        </div>
      </div>
    </section>
  );
}

export function InsightsSkeleton() {
  return (
    <section className="section" aria-busy="true" aria-label="Loading insights">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Bar className="h-3 w-36" />
          <Bar className="mt-4 h-10 w-full max-w-lg" />
          <Bar className="mt-3 h-4 w-full max-w-md" />
          <Bar className="mt-6 h-12 w-full max-w-sm" />
          <Bar className="mt-3 h-12 w-full max-w-sm" />
        </div>
        <div>
          <div className="skeleton h-64 rounded-[28px]" />
          <div className="skeleton mt-4 h-48 rounded-[20px]" />
        </div>
      </div>
    </section>
  );
}

export function DownloadSkeleton() {
  return (
    <section className="section" aria-busy="true" aria-label="Loading download">
      <div className="container-page">
        <div className="skeleton h-[30rem] rounded-[32px]" />
      </div>
    </section>
  );
}

export function FaqSkeleton() {
  return (
    <section
      className="section border-t border-hairline bg-surface"
      aria-busy="true"
      aria-label="Loading questions"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <Bar className="h-3 w-24" />
          <Bar className="mt-4 h-10 w-full max-w-sm" />
          <Bar className="mt-3 h-4 w-full max-w-xs" />
        </div>
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((index) => (
            <div key={index} className="card flex items-center justify-between gap-4 p-5">
              <Bar className="h-4 w-3/4" />
              <Bar className="h-8 w-8" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FooterSkeleton() {
  return (
    <footer
      className="border-t border-hairline bg-surface py-12"
      aria-busy="true"
      aria-label="Loading footer"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <Bar className="h-10 w-40" />
            <Bar className="mt-4 h-4 w-full max-w-xs" />
            <Bar className="mt-2 h-4 w-2/3 max-w-xs" />
          </div>
          <div className="space-y-3">
            <Bar className="h-3 w-20" />
            <Bar className="h-4 w-28" />
            <Bar className="h-4 w-24" />
            <Bar className="h-4 w-32" />
          </div>
          <div className="space-y-3">
            <Bar className="h-3 w-20" />
            <Bar className="h-4 w-28" />
            <Bar className="h-4 w-24" />
            <Bar className="h-4 w-32" />
          </div>
          <div className="skeleton h-40 rounded-[18px]" />
        </div>
        <Bar className="mt-10 h-16 w-full rounded-[18px]" />
      </div>
    </footer>
  );
}
