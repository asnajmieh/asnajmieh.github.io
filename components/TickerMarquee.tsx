const ITEMS = [
  "STRUCTURED MODELING",
  "POWER BI DASHBOARDS",
  "SQL & DATA SYSTEMS",
  "TABLEAU STORIES",
  "PYTHON & ETL PIPELINES",
  "DECISION-READY VISUALS",
];

export function TickerMarquee() {
  return (
    <div className="overflow-hidden border-y border-slate-200/80 bg-[#F3F4F8] py-3">
      <div className="animate-marquee flex items-center">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 px-6 text-[11px] font-semibold tracking-[0.14em] text-slate-500"
          >
            <span>{item}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
          </div>
        ))}
      </div>
    </div>
  );
}