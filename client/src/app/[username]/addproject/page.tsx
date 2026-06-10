"use client";

import AccountHeader from "@/components/Account/Header";
import axiosInstance from "@/components/utils/axiosInstance";
import { useEffect, useState } from "react";

interface GitHubRepo {
  name: string;
  full_name: string;
  private: boolean;
  owner: string;
  lastCommit: {
    name: string;
    date: string;
    message: string;
  } | null;
}

interface PageProps {
  params: Promise<{
    username: string;
  }>;
}

export default function Page({ params }: PageProps) {
  const [username, setUsername] = useState("");
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // resolve params
  useEffect(() => {
    const resolveParams = async () => {
      const resolved = await params;
      setUsername(resolved.username);
    };
    resolveParams();
  }, [params]);

  // fetch repos
  useEffect(() => {
    if (!username) return;

    const fetchRepos = async () => {
      try {
        const res = await axiosInstance.get("/github/projects");
        setGithubRepos(res.data.repos);
        setError(null);
      } catch (err) {
        setError("Failed to fetch repositories");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [username]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6">{error}</div>;

  return (
    <div>
      <AccountHeader username={username} />

      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* search */}
        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Search projects..."
            className="border rounded-md px-3 py-1 w-full max-w-sm focus:outline-none"
          />
          <p className="text-sm ml-4 whitespace-nowrap">
            Repositories: {githubRepos.length}
          </p>
        </div>

        {/* repo list */}
        <div className="border rounded-md border-gray-500 divide-gray-500 divide-y">
          {githubRepos.map((repo) => (
            <div
              key={repo.full_name}
              className="p-4 flex flex-col gap-2 hover:shadow-sm transition"
            >
              {/* repo header */}
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <h3 className="font-semibold text-sm md:text-base">
                    {repo.name}
                  </h3>

                  {!repo.private && (
                    <span className="text-xs border px-2 py-0.5 rounded">
                      Private
                    </span>
                  )}
                  <span>•</span>
                  {repo.lastCommit && (
                    <span className="text-xs text-gray-600">
                      {new Date(repo.lastCommit.date).toLocaleDateString()}
                    </span>

                  )}

                </div>
              </div>

           
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}