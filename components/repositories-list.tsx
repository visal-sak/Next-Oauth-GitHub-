'use client';

import { useEffect, useState } from 'react';
import { RepoCard } from './repo-card';
import { Input } from '@/components/ui/input';
import { useState as useStateHook } from 'react';

interface Repository {
  id: number;
  name: string;
  description?: string;
  html_url: string;
  language?: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export function RepositoriesList() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('/api/repos');
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }
        const data = await response.json();
        setRepos(data);
        setFilteredRepos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  useEffect(() => {
    const filtered = repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.language?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.topics?.some((topic) =>
          topic.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
    setFilteredRepos(filtered);
  }, [searchTerm, repos]);

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Input
          placeholder="Search repositories by name, language, or topic..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-card border border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-48 bg-muted rounded-lg animate-pulse border border-border"
            />
          ))}
        </div>
      ) : filteredRepos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            {searchTerm ? 'No repositories match your search' : 'No repositories found'}
          </p>
        </div>
      ) : (
        <div>
          <p className="text-sm text-muted-foreground mb-4">
            Showing {filteredRepos.length} of {repos.length} repositories
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRepos.map((repo) => (
              <RepoCard
                key={repo.id}
                name={repo.name}
                description={repo.description}
                url={repo.html_url}
                language={repo.language}
                stargazers_count={repo.stargazers_count}
                forks_count={repo.forks_count}
                updated_at={repo.updated_at}
                topics={repo.topics}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
