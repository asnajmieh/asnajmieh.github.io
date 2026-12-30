import { ArrowRight, BarChart3, Database, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroDashboardPreview } from "@/components/HeroDashboardPreview";
import { TickerMarquee } from "@/components/TickerMarquee";
import { ProjectCard, ProjectItem } from "@/components/ProjectCard";

const PROJECTS: ProjectItem[] = [
  {
    title: "Power BI dashboards",
    description:
      "Interactive reports built around clear KPI hierarchy, clean DAX measures, and fast executive scanning.",
    tags: ["Power BI", "DAX", "KPI"],
    href: "https://github.com/nlsrico",
    preview: (
      <div className="p-4 bg-[#EEF2FF]/70">
        <div className="rounded-lg bg-white p-3 shadow-2xs border border-slate-100">
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="rounded bg-slate-50 p-2">
              <div className="text-[9px] text-slate-400">TOTAL SALES</div>
              <div className="text-xs font-bold text-slate-800">$1.24M</div>
            </div>
            <div className="rounded bg-slate-50 p-2">
              <div className="text-[9px] text-slate-400">MARGIN</div>
              <div className="text-xs font-bold text-emerald-600">34.8%</div>
            </div>
            <div className="rounded bg-slate-50 p-2">
              <div className="text-[9px] text-slate-400">RETENTION</div>
              <div className="text-xs font-bold text-slate-800">91%</div>
            </div>
          </div>
          <div className="flex items-end gap-1.5 h-16 px-1">
            {[45, 70, 55, 85, 62, 95, 78, 88].map((v, i) => (
              <div
                key={i}
                style={{ height: `${v}%` }}
                className="flex-1 rounded-t-xs bg-[#1D4ED8]/80"
              />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Tableau",
    description:
      "Visual stories that connect trend analysis, regional performance, and structured drill-downs.",
    tags: ["Tableau", "Data Storytelling"],
    href: "https://github.com/nlsrico",
    preview: (
      <div className="p-4 bg-[#F3E8FF]/60">
        <div className="rounded-lg bg-white p-3 shadow-2xs border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-slate-500">
              Regional Trend Breakdown
            </span>
            <span className="text-[10px] text-purple-600 font-medium">
              4 Regions
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 h-20 items-end">
            {[60, 82, 48, 92, 74, 86].map((v, i) => (
              <div
                key={i}
                style={{ height: `${v}%` }}
                className="rounded-xs bg-purple-500/75"
              />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Databricks Lakehouse",
    description:
      "Structured ETL workflows transforming raw event logs into reliable, analytics-ready tables.",
    tags: ["Databricks", "SQL", "ETL"],
    href: "https://github.com/nlsrico",
    preview: (
      <div className="p-4 bg-[#FEF3C7]/60">
        <div className="rounded-lg bg-white p-3 shadow-2xs border border-slate-100 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-1 rounded">
            <span>BRONZE → SILVER → GOLD</span>
            <span>Delta Live</span>
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="h-2 w-full rounded bg-slate-100 overflow-hidden">
              <div className="h-full w-4/5 bg-amber-500/80" />
            </div>
            <div className="h-2 w-full rounded bg-slate-100 overflow-hidden">
              <div className="h-full w-3/5 bg-amber-400/80" />
            </div>
            <div className="h-2 w-full rounded bg-slate-100 overflow-hidden">
              <div className="h-full w-11/12 bg-emerald-500/80" />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Course-1 Data Analytics",
    description:
      "End-to-end exploratory analysis, data cleaning, and statistical validation documented for reproducibility.",
    tags: ["Python", "Pandas", "EDA"],
    href: "https://github.com/nlsrico",
    preview: (
      <div className="p-4 bg-[#FFEDD5]/70">
        <div className="rounded-lg bg-white p-3 shadow-2xs border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-slate-500">
              Distribution & Outliers
            </span>
            <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[9px] font-semibold text-orange-700">
              n = 42,810
            </span>
          </div>
          <div className="h-20 rounded bg-gradient-to-r from-orange-100 via-orange-200/80 to-rose-100 flex items-center justify-center">
            <div className="h-10 w-3/4 rounded-full border-2 border-dashed border-orange-400/70" />
          </div>
        </div>
      </div>
    ),
  },
];

const CAPABILITIES = [
  {
    icon: BarChart3,
    title: "Visual analytics",
    description:
      "Designing dashboards and charts that strip away clutter so stakeholders spot trends and anomalies immediately.",
    pills: ["Power BI", "Tableau", "KPI Design"],
  },
  {
    icon: Database,
    title: "Data foundations",
    description:
      "Structuring reliable pipelines, dimensional models, and clean SQL transformations before visualization begins.",
    pills: ["SQL", "Databricks", "Data Modeling"],
  },
  {
    icon: FileText,
    title: "Text to insight",
    description:
      "Turning unstructured documents, logs, and feedback into categorized signals using Python and NLP workflows.",
    pills: ["Python", "NLP", "Automation"],
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Frame the question",
    description: "Align on the exact decision, audience, and metric that matters.",
  },
  {
    num: "02",
    title: "Shape the data",
    description: "Clean, join, and model raw sources into trustworthy tables.",
  },
  {
    num: "03",
    title: "Surface the signal",
    description: "Build focused visuals that highlight patterns without noise.",
  },
  {
    num: "04",
    title: "Enable action",
    description: "Deliver documented, self-serve tools teams can use right away.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                DATA ANALYTICS &amp; BI PORTFOLIO
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                I turn messy data into clear decisions.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                I build Power BI dashboards, Tableau stories, and practical
                analytics that help teams act with clarity.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1E40AF]"
                >
                  Explore projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/nlsrico"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
                >
                  View GitHub
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroDashboardPreview />
            </div>
          </div>
        </section>

        {/* 2. TICKER MARQUEE */}
        <TickerMarquee />

        {/* 3. SELECTED WORK */}
        <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                SELECTED WORK
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Built for clarity.
                <br />
                Designed to answer.
              </h2>
            </div>
            <a
              href="https://github.com/nlsrico"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-600 hover:text-[#1D4ED8]"
            >
              See all repositories →
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        {/* 4. CORE CAPABILITIES */}
        <section className="border-t border-slate-200/70 bg-white py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  CAPABILITIES
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  One toolkit, three ways to make data useful.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-500 md:col-span-5">
                From raw ingestion to executive reporting, every layer is built
                to reduce ambiguity and speed up decisions.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map(({ icon: Icon, title, description, pills }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D4ED8]/10 text-[#1D4ED8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WORKFLOW SECTION */}
        <section className="bg-[#ECEFFA] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]/70">
                  HOW I WORK
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Clear work, from first question to confident next step.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 md:col-span-5">
                A repeatable approach that keeps technical work tied directly to
                real operational questions.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-indigo-200/70 bg-white/90 p-6 shadow-2xs"
                >
                  <span className="text-xs font-bold tracking-wider text-[#1D4ED8]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. ABOUT & SKILLS MATRIX */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                ABOUT
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Make the complex feel clear.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-600">
                I bridge the gap between structured data engineering, business
                intelligence, and clear visual communication. Whether modeling
                warehouse tables or refining KPI layouts, my goal is to make
                information easy to trust and act on.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Analytics
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Power BI &amp; DAX</li>
                    <li>Tableau</li>
                    <li>KPI Frameworks</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Engineering
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>SQL &amp; Warehousing</li>
                    <li>Python &amp; Pandas</li>
                    <li>Databricks / ETL</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Context
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Product &amp; Funnel</li>
                    <li>NLP &amp; Text Data</li>
                    <li>Data Storytelling</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CLOSING CTA BANNER */}
        <section id="contact" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-amber-200/70 bg-[#F4EFE6] px-8 py-12 md:flex-row md:items-center md:px-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                GET IN TOUCH
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Let&apos;s make the next decision clearer.
              </h2>
            </div>

            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1E40AF]"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-slate-200/80 py-8">
        <div className="mx-auto flex flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row max-w-6xl">
          <span className="font-semibold text-slate-800">nslrico</span>
          <span>Data Analytics &amp; Business Intelligence</span>
          <div className="flex gap-5">
            <a
              href="https://github.com/nlsrico"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}