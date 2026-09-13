"use client";

import { useState, useEffect } from "react";
import { Star, GitFork, ExternalLink, Terminal, RefreshCw, AlertCircle, Check, Copy } from "lucide-react";
import { GithubIcon } from "./Icons";
import { portfolioData } from "@/data/portfolioData";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
}

export default function GitHubShowcase() {
  const [username, setUsername] = useState<string>("aryankumar");
  const [customUser, setCustomUser] = useState<string>("aryankumar");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedClone, setCopiedClone] = useState<string | null>(null);

  const fetchUserRepos = async (userToFetch: string) => {
    if (!userToFetch.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(userToFetch.trim())}/repos?sort=updated&per_page=6`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`GitHub user "${userToFetch}" not found.`);
        } else if (response.status === 403) {
          throw new Error("GitHub API rate limit reached. Please check back shortly.");
        }
        throw new Error("Failed to load GitHub repositories.");
      }

      const data: GitHubRepo[] = await response.json();
      setRepos(data);
      setUsername(userToFetch.trim());
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error fetching repositories";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserRepos("aryankumar");
  }, []);

  const handleCopyClone = (url: string, repoName: string) => {
    navigator.clipboard.writeText(`git clone ${url}.git`);
    setCopiedClone(repoName);
    setTimeout(() => setCopiedClone(null), 2000);
  };

  return (
    <section id="github" className="py-16 md:py-24 border-b border-zinc-100 bg-zinc-50/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              <GithubIcon className="w-3.5 h-3.5 text-zinc-700" />
              Live GitHub Repositories
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              Live GitHub Activity
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-1.5 max-w-xl">
              Connected to the GitHub REST API. Inspect live public repositories, commit activity, and clone commands in real time.
            </p>
          </div>

          {/* Username switcher input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchUserRepos(customUser);
            }}
            className="flex items-center gap-2"
          >
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400 font-mono">
                @
              </span>
              <input
                type="text"
                value={customUser}
                onChange={(e) => setCustomUser(e.target.value)}
                placeholder="Enter GitHub handle"
                className="pl-6 pr-3 py-1.5 text-xs bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 text-zinc-800 font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
              <span>{loading ? "Syncing..." : "Sync"}</span>
            </button>
          </form>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{error}</p>
              <p className="mt-0.5 text-amber-700">
                Displaying curated project repositories from resume above. You can enter your specific GitHub handle anytime.
              </p>
            </div>
          </div>
        )}

        {/* Live Repositories Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-xl border border-zinc-200 bg-white p-5 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-zinc-200 rounded"></div>
                  <div className="h-3 w-full bg-zinc-100 rounded"></div>
                  <div className="h-3 w-3/4 bg-zinc-100 rounded"></div>
                </div>
                <div className="h-4 w-20 bg-zinc-100 rounded"></div>
              </div>
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-300 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sm text-zinc-900 hover:text-zinc-700 hover:underline flex items-center gap-1.5 truncate"
                    >
                      <GithubIcon className="w-3.5 h-3.5 shrink-0 text-zinc-600" />
                      <span className="truncate">{repo.name}</span>
                    </a>

                    <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono shrink-0">
                      <span className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <GitFork className="w-3 h-3 text-zinc-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 line-clamp-2 mb-4 leading-relaxed">
                    {repo.description || "No description provided for this repository."}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    {repo.language || "Code"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopyClone(repo.html_url, repo.name)}
                      title="Copy clone command"
                      className="p-1 text-zinc-500 hover:text-zinc-900 rounded hover:bg-zinc-100 transition-colors text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedClone === repo.name ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-zinc-500 hover:text-zinc-900 rounded hover:bg-zinc-100 transition-colors"
                      title="Open repository"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white border border-zinc-200 rounded-xl">
            <GithubIcon className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
            <p className="text-zinc-700 font-medium text-sm">No public repositories found for @{username}.</p>
            <p className="text-xs text-zinc-500 mt-1">Enter your GitHub username above to sync live repositories.</p>
          </div>
        )}
      </div>
    </section>
  );
}
