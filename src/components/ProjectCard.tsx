import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  position: number;
};

export default function ProjectCard({ project, position }: ProjectCardProps) {
  const { title, client, description, image, alt, link, surface } = project;

  return (
    <li className="project-card relative overflow-hidden rounded-[20px] p-7 md:p-10 lg:p-[54px]">
      <div className="project-visual absolute inset-0">
        <Image src={image} alt={alt} fill sizes="(min-width: 1600px) 1120px, (min-width: 1024px) 70vw, 100vw" className="object-cover" />
      </div>
      <div className="relative flex flex-col gap-3 md:flex-row-reverse md:items-center md:justify-between md:gap-8">
        <span aria-hidden className="project-number text-body tabular-nums md:text-heading">
          {String(position).padStart(2, "0")}
        </span>
        <h3 className="min-w-0 text-project wrap-break-word">{title}</h3>
      </div>
      <div className="project-panel relative">
        <div className="project-content overflow-hidden">
          <div className="pt-6 md:max-w-[52%] md:pt-7">
            <p className="text-body text-white/75">
              Avec {client}
              {surface && `, ${surface.value} ${surface.label}`}
            </p>
            <p className="mt-2 text-body">{description}</p>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex min-h-10 items-center gap-3 rounded-lg text-body focus-visible:outline-white"
            >
              {link.label}
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-out motion-safe:group-hover:rotate-45">
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
              </span>
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}
