export function HeroDashboardPreview() {
  const bars = [
    { h: "42%", active: false },
    { h: "58%", active: false },
    { h: "36%", active: false },
    { h: "68%", active: false },
    { h: "52%", active: false },
    { h: "76%", active: false },
    { h: "62%", active: false },
    { h: "88%", active: true },
    { h: "71%", active: false },
    { h: "94%", active: true },
    { h: "80%", active: false },
    { h: "66%", active: false },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)]">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[11px] font-medium text-slate-400">
            Executive BI • Q4 Live
          </span>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          Synced
        </span>
      </div>

      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Revenue Overview
          </p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              $284.6k
            </span>
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-600">
              +14.2%
            </span>
          </div>
        </div>

        <div className="flex gap-4 text-right">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Conv. Rate
            </p>
            <p className="text-sm font-bold text-slate-800">2.84%</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Active
            </p>
            <p className="text-sm font-bold text-slate-800">1,420</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-slate-50/80 p-3.5">
        <div className="flex h-28 items-end justify-between gap-2">
          {bars.map((bar, idx) => (
            <div
              key={idx}
              className="flex h-full flex-1 items-end"
            >
              <div
                style={{
                  height: bar.h,
                  animationDelay: `${idx * 60}ms`,
                }}
                className={`animate-bar-grow w-full rounded-t-sm ${
                  bar.active
                    ? "bg-[#1D4ED8]"
                    : "bg-[#93C5FD]/65 hover:bg-[#60A5FA]"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-400">
          <span>Jan</span>
          <span>Apr</span>
          <span>Jul</span>
          <span>Oct</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  );
}