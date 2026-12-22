"use client";

import { Calendar, Layers, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { Project } from "@/data/portfolioData";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:border-zinc-300 hover:shadow-md flex flex-col justify-between">
      <div>
        {/* Top meta */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-zinc-100 text-zinc-700">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                  Featured
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-zinc-900 group-hover:text-zinc-950 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-500 font-medium mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            <span>{project.period}</span>
          </div>
        </div>

        {/* Short description */}
        <p className="text-sm text-zinc-600 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights / Resume Bullets */}
        <div className="space-y-1.5 mb-5 bg-zinc-50/70 p-3.5 rounded-lg border border-zinc-100">
          <div className="text-[11px] font-semibold text-zinc-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-zinc-500" />
            Key Deliverables &amp; Architecture:
          </div>
          {project.highlights.map((highlight, index) => (
            <div key={index} className="text-xs text-zinc-600 flex items-start gap-2">
              <span className="text-zinc-400 mt-0.5 select-none leading-none">•</span>
              <span className="leading-snug">{highlight}</span>
            </div>
          ))}
        </div>

        {/* Metrics Badges if present */}
        {project.metrics && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-800 rounded border border-emerald-200/60"
              >
                ✓ {metric}
              </span>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono bg-zinc-100 text-zinc-800 rounded-md border border-zinc-200/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* External Links */}
      <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-zinc-950 transition-colors"
        >
          <GithubIcon className="w-4 h-4" />
          <span>GitHub</span>
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
