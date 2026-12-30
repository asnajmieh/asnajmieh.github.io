import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1D4ED8] text-white shadow-xs transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="2" y="9" width="2.5" height="5" rx="0.75" fill="currentColor" />
              <rect x="6.75" y="5" width="2.5" height="9" rx="0.75" fill="currentColor" />
              <rect x="11.5" y="2" width="2.5" height="12" rx="0.75" fill="currentColor" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            nslrico
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="flex items-center gap-7 text-sm font-medium text-slate-600">
          <Link href="#work" className="transition-colors hover:text-slate-950">
            Work
          </Link>
          <Link href="#about" className="transition-colors hover:text-slate-950">
            About
          </Link>
          <Link
            href="#contact"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-slate-900 shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}