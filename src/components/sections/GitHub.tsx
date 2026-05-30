"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

interface GitHubData {
  totalRepos: number;
  totalStars: number;
  languages: Record<string, number>;
  recentRepos: { name: string; description: string | null; language: string | null; url: string; updatedAt: string }[];
}

export function GitHub() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const res = await fetch(
          "https://api.github.com/users/AkankshaShirke3107/repos?per_page=100&sort=updated"
        );
        if (!res.ok) throw new Error("Failed to fetch");
        const repos = await res.json();

        const languages: Record<string, number> = {};
        let totalStars = 0;

        const recentRepos = repos.slice(0, 6).map((repo: Record<string, unknown>) => {
          if (typeof repo.stargazers_count === "number") {
            totalStars += repo.stargazers_count;
          }
          const lang = repo.language as string | null;
          if (lang) {
            languages[lang] = (languages[lang] || 0) + 1;
          }
          return {
            name: repo.name as string,
            description: repo.description as string | null,
            language: lang,
            url: repo.html_url as string,
            updatedAt: repo.updated_at as string,
          };
        });

        // Count languages from all repos
        repos.forEach((repo: Record<string, unknown>) => {
          const lang = repo.language as string | null;
          if (lang && !recentRepos.some((r: { name: string }) => r.name === repo.name)) {
            languages[lang] = (languages[lang] || 0) + 1;
          }
        });

        setData({
          totalRepos: repos.length,
          totalStars,
          languages,
          recentRepos,
        });
      } catch {
        // Fallback data
        setData({
          totalRepos: 8,
          totalStars: 1,
          languages: { Python: 4, TypeScript: 1, JavaScript: 1, "Jupyter Notebook": 1 },
          recentRepos: [],
        });
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
  }, []);

  const sortedLanguages = data
    ? Object.entries(data.languages).sort(([, a], [, b]) => b - a)
    : [];

  const totalLangCount = sortedLanguages.reduce((sum, [, count]) => sum + count, 0);

  const LANG_COLORS: Record<string, string> = {
    Python: "#3572A5",
    TypeScript: "#3178C6",
    JavaScript: "#F1E05A",
    "Jupyter Notebook": "#DA5B0B",
    HTML: "#E34C26",
    CSS: "#563D7C",
  };

  return (
    <section id="github" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// GitHub"
          title="Open source & activity"
          description="Building in public — real projects, real commits, real engineering."
        />

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        ) : data ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stats */}
            <GSAPReveal className="lg:col-span-1 space-y-4">
              <div className="p-6 rounded-xl bg-bg-surface border border-border">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4">
                    <span className="text-h2 gradient-text font-bold">{data.totalRepos}</span>
                    <p className="text-caption mt-1">Repositories</p>
                  </div>
                  <div className="text-center p-4">
                    <span className="text-h2 gradient-text font-bold">{data.totalStars}</span>
                    <p className="text-caption mt-1">Stars</p>
                  </div>
                </div>
              </div>

              {/* Language breakdown */}
              <div className="p-6 rounded-xl bg-bg-surface border border-border">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">
                  Languages Used
                </h4>

                {/* Language bar */}
                <div className="flex h-2 rounded-full overflow-hidden mb-4">
                  {sortedLanguages.map(([lang, count]) => (
                    <div
                      key={lang}
                      style={{
                        width: `${(count / totalLangCount) * 100}%`,
                        backgroundColor: LANG_COLORS[lang] || "#666",
                      }}
                      className="h-full"
                    />
                  ))}
                </div>

                <div className="space-y-2">
                  {sortedLanguages.map(([lang, count]) => (
                    <div key={lang} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: LANG_COLORS[lang] || "#666" }}
                        />
                        <span className="text-sm text-text-secondary">{lang}</span>
                      </div>
                      <span className="text-xs text-text-muted">
                        {Math.round((count / totalLangCount) * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GSAPReveal>

            {/* Recent repositories */}
            <GSAPReveal className="lg:col-span-2" stagger={0.08}>
              <div className="p-6 rounded-xl bg-bg-surface border border-border h-full">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-5">
                  Recent Repositories
                </h4>
                <div className="space-y-3">
                  {data.recentRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-4 p-4 rounded-lg hover:bg-bg-surface-light transition-colors duration-200 group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <svg className="w-4 h-4 text-text-muted shrink-0" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8V1.5zm-6.25 4h3.5a.75.75 0 110 1.5h-3.5a.75.75 0 010-1.5zm0-2h5.5a.75.75 0 110 1.5h-5.5a.75.75 0 010-1.5z" />
                          </svg>
                          <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors duration-200 truncate">
                            {repo.name}
                          </span>
                        </div>
                        {repo.description && (
                          <p className="text-xs text-text-muted line-clamp-1 ml-6">
                            {repo.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        {repo.language && (
                          <div className="flex items-center gap-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: LANG_COLORS[repo.language] || "#666" }}
                            />
                            <span className="text-xs text-text-muted">{repo.language}</span>
                          </div>
                        )}
                        <svg className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>

                {/* View all link */}
                <div className="mt-4 pt-4 border-t border-border">
                  <a
                    href="https://github.com/AkankshaShirke3107"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    View all repositories on GitHub
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                </div>
              </div>
            </GSAPReveal>
          </div>
        ) : null}
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
