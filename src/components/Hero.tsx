"use client";

import { useState } from "react";
import { ArrowDown, Mail, MapPin, Sparkles, ExternalLink, Check, Copy, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Software Engineer &amp; Full-Stack roles
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.12]">
            Hi, I&apos;m{" "}
            <span className="underline decoration-zinc-300 decoration-2 underline-offset-8">
              {portfolioData.personal.name}
            </span>
            .
            <br />
            <span className="text-zinc-600 font-normal text-3xl sm:text-4xl lg:text-5xl block mt-2">
              Building scalable web applications &amp; real-time platforms.
            </span>
          </h1>

          {/* Location & Quick Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-zinc-500 mt-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-zinc-400" />
              {portfolioData.personal.location}
            </span>
            <span className="text-zinc-300">•</span>
            <span className="flex items-center gap-1.5">
              <span className="font-semibold text-zinc-700">Uttaranchal University</span> (B.Tech CSE &apos;26)
            </span>
            <span className="text-zinc-300">•</span>
            <span className="font-mono text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded text-xs">
              CGPA: 7.5/10
            </span>
          </div>

          {/* Professional Summary */}
          <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed">
            {portfolioData.personal.summary}
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-800 transition-colors shadow-xs"
            >
              <span>View Git Projects</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 bg-white text-zinc-700 font-medium text-sm hover:bg-zinc-50 hover:border-zinc-300 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-medium">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={portfolioData.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 bg-white text-zinc-700 font-medium text-sm hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-zinc-700" />
              <span>GitHub</span>
            </a>

            <a
              href={portfolioData.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 bg-white text-zinc-700 font-medium text-sm hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-sky-600" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Key Quick Highlight Cards */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-lg border border-zinc-200/80 bg-zinc-50/60">
              <div className="text-2xl font-bold text-zinc-900">3+</div>
              <div className="text-xs text-zinc-500 font-medium mt-0.5">Featured Projects</div>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200/80 bg-zinc-50/60">
              <div className="text-2xl font-bold text-zinc-900">2022–26</div>
              <div className="text-xs text-zinc-500 font-medium mt-0.5">B.Tech CSE (7.5 CGPA)</div>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200/80 bg-zinc-50/60">
              <div className="text-2xl font-bold text-zinc-900">MERN+</div>
              <div className="text-xs text-zinc-500 font-medium mt-0.5">React • Node • MongoDB</div>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200/80 bg-zinc-50/60">
              <div className="text-2xl font-bold text-zinc-900">3</div>
              <div className="text-xs text-zinc-500 font-medium mt-0.5">Certifications</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
