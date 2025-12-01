import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";

interface Repository {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
}

export function GitHub() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch("https://api.github.com/users/cuzin/repos?sort=stars&per_page=10");
        if (!response.ok) throw new Error("Failed to fetch repositories");
        
        const data = await response.json();
        const filteredRepos = data
          .filter((repo: any) => !repo.fork || repo.stargazers_count > 0)
          .map((repo: any) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            url: repo.html_url,
            language: repo.language,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
          }));
        setRepos(filteredRepos);
      } catch (err) {
        setError("Unable to load repositories");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const languageColors: Record<string, string> = {
    TypeScript: "bg-blue-100 text-blue-800",
    JavaScript: "bg-yellow-100 text-yellow-800",
    Python: "bg-purple-100 text-purple-800",
    Go: "bg-cyan-100 text-cyan-800",
    Shell: "bg-gray-100 text-gray-800",
    Java: "bg-red-100 text-red-800",
    Rust: "bg-orange-100 text-orange-800",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-3">
            <Github className="w-8 h-8 text-slate-300" />
            <h2 className="text-3xl font-display font-bold">GitHub Repositories</h2>
          </div>
          <p className="text-slate-300 text-lg">
            Open source projects and code repositories on GitHub. View, fork, and contribute.
          </p>
        </CardContent>
      </Card>

      {/* Loading State */}
      {loading && (
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="text-slate-600 mt-4">Loading repositories...</p>
          </CardContent>
        </Card>
      )}

      {/* Error State */}
      {error && (
        <Card className="border-slate-200 shadow-sm bg-red-50 border-red-200">
          <CardContent className="p-8 text-center">
            <p className="text-red-800">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Repositories Grid */}
      {!loading && !error && repos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo, idx) => (
            <Card key={repo.id} className="border-slate-200 shadow-sm hover:shadow-lg transition-all group">
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-indigo-600 transition-colors flex-1"
                    data-testid={`link-repo-${idx}`}
                  >
                    <Github className="w-5 h-5 flex-shrink-0" />
                    <h3 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors break-all">
                      {repo.name}
                    </h3>
                  </a>
                  <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {repo.description && (
                  <p className="text-sm text-slate-600 line-clamp-2">{repo.description}</p>
                )}

                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1" data-testid={`stars-${idx}`}>
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{repo.stars}</span>
                  </div>
                  <div className="flex items-center gap-1" data-testid={`forks-${idx}`}>
                    <GitFork className="w-4 h-4 text-slate-500" />
                    <span>{repo.forks}</span>
                  </div>
                </div>

                {repo.language && (
                  <Badge
                    className={`w-fit ${languageColors[repo.language] || "bg-slate-100 text-slate-800"}`}
                    variant="outline"
                  >
                    {repo.language}
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && repos.length === 0 && (
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-8 text-center">
            <p className="text-slate-600">No repositories found.</p>
          </CardContent>
        </Card>
      )}

      {/* Portfolio of Evidence Repository */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Portfolio of Evidence</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-slate-600">
            This repository contains the complete portfolio application with project documentation, certifications, tech stack, and REST API.
          </p>
          <a
            href="https://github.com/cuzin/M-Ahmed-Portfolio-of-Evidence"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            data-testid="link-portfolio-repo"
          >
            <Github className="w-5 h-5" />
            View Repository
            <ExternalLink className="w-4 h-4" />
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
