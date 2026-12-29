import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project }: { project: Project }) {
  const { title, client, description, image, alt, link, surface } = project;

  return (
    <li className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-x-8 lg:grid-cols-[280px_1fr_auto] lg:items-center">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-ink/10">
        <Image src={image} alt={alt} fill sizes="(min-width: 768px) 280px, 100vw" className="object-cover" />
      </div>
      <div className="min-w-0">
        <h3 className="text-heading">{title}</h3>
        <p className="text-body text-muted">Pour {client}</p>
        <p className="mt-3 max-w-[56ch] text-body">{description}</p>
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-10 items-center gap-1 text-body text-accent underline-offset-4 hover:underline"
        >
          {link.label}
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      </div>
      {surface && (
        <p className="flex items-baseline gap-2 md:max-lg:col-start-2 lg:block lg:w-52 lg:text-right">
          <span className="block text-heading font-[450] whitespace-nowrap tabular-nums lg:text-title">{surface.value}</span>{" "}
          <span className="text-body text-muted">{surface.label}</span>
        </p>
      )}
    </li>
  );
}
