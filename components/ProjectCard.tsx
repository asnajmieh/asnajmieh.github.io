import { ArrowUpRight } from "lucide-react";

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  href: string;
  preview: React.ReactNode;
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <a
      href={project.href}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      {/* Visual Mockup Container */}
      <div className="mb-5 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70">
        {project.preview}
      </div>

      {/* Text Content */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}