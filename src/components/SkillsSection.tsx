"use client";

import { Code2, Layout, Server, Database, Wrench, PackageCheck, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function SkillsSection() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Languages":
        return <Code2 className="w-4 h-4 text-zinc-700" />;
      case "Frontend Development":
        return <Layout className="w-4 h-4 text-zinc-700" />;
      case "Backend & APIs":
        return <Server className="w-4 h-4 text-zinc-700" />;
      case "Databases":
        return <Database className="w-4 h-4 text-zinc-700" />;
      case "Developer Tools & Cloud":
        return <Wrench className="w-4 h-4 text-zinc-700" />;
      case "Libraries & Frameworks":
        return <PackageCheck className="w-4 h-4 text-zinc-700" />;
      default:
        return <Terminal className="w-4 h-4 text-zinc-700" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            <Code2 className="w-3.5 h-3.5 text-zinc-700" />
            Capabilities &amp; Tools
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            Technical Skills
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-1.5">
            Core programming languages, modern full-stack web frameworks, distributed databases, and DevOps tools from hands-on development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((categoryGroup) => (
            <div
              key={categoryGroup.category}
              className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-300 transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-zinc-100">
                <div className="p-1.5 rounded-md bg-zinc-100">
                  {getCategoryIcon(categoryGroup.category)}
                </div>
                <h3 className="font-semibold text-zinc-900 text-sm">
                  {categoryGroup.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {categoryGroup.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-50 border border-zinc-200/80 text-zinc-800 hover:bg-zinc-100 transition-colors"
                  >
                    <span>{skill.name}</span>
                    {skill.level === "Advanced" && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Advanced" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
