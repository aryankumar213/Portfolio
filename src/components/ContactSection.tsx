"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, Copy, ExternalLink, MessageSquare } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(portfolioData.personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open default mail client with pre-filled content
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Hi Aryan,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    setSentMessage(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-zinc-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            <Mail className="w-3.5 h-3.5 text-zinc-700" />
            Let&apos;s Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
            Get In Touch
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-1.5">
            Seeking an entry-level Software Engineer or Full Stack Developer role. Feel free to reach out directly via email, phone, or send a note below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Direct Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-300 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-100 text-zinc-800">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 font-medium">Email</div>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="text-sm font-semibold text-zinc-900 hover:underline"
                    >
                      {portfolioData.personal.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmail}
                  title="Copy email"
                  className="p-2 text-zinc-400 hover:text-zinc-800 rounded-md hover:bg-zinc-100 transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-300 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-100 text-zinc-800">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 font-medium">Phone</div>
                    <a
                      href={`tel:${portfolioData.personal.phone}`}
                      className="text-sm font-semibold text-zinc-900 hover:underline"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyPhone}
                  title="Copy phone"
                  className="p-2 text-zinc-400 hover:text-zinc-800 rounded-md hover:bg-zinc-100 transition-colors"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-zinc-100 text-zinc-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-medium">Location</div>
                  <div className="text-sm font-semibold text-zinc-900">
                    {portfolioData.personal.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4 shadow-2xs"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
                <MessageSquare className="w-4 h-4 text-zinc-700" />
                <h3 className="font-semibold text-sm text-zinc-900">Send a Quick Message</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 text-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 text-zinc-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Hello Aryan, I came across your portfolio and would like to connect regarding an opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 text-zinc-800 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-white font-medium text-xs hover:bg-zinc-800 transition-colors shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message via Email</span>
              </button>

              {sentMessage && (
                <p className="text-xs text-emerald-700 font-medium pt-1">
                  ✓ Opening your email client to send this message to {portfolioData.personal.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
