"use client";

import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function ExperienceEducation() {
  return (
    <section id="education" className="py-16 md:py-24 border-b border-zinc-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Column */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-zinc-700" />
              Academic Background
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 mb-6">
              Education
            </h2>

            <div className="space-y-6">
              {portfolioData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-200 p-6 bg-zinc-50/40 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-bold text-zinc-900 text-lg">
                        {edu.institution}
                      </h3>
                      <p className="text-zinc-700 font-medium text-sm mt-0.5">
                        {edu.degree}
                      </p>
                    </div>

                    <span className="shrink-0 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {edu.grade}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 mb-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                  </div>

                  {edu.details && (
                    <div className="space-y-1.5 pt-3 border-t border-zinc-200/60 text-xs text-zinc-600">
                      {edu.details.map((detail, dIdx) => (
                        <p key={dIdx} className="leading-relaxed">
                          • {detail}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5 text-zinc-700" />
              Verified Credentials
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 mb-6">
              Certifications
            </h2>

            <div className="space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-zinc-200 p-4 bg-zinc-50/40 hover:border-zinc-300 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-200/80 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-zinc-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-zinc-900">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Issued by <span className="font-medium text-zinc-700">{cert.issuer}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
