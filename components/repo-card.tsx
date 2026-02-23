'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

interface RepoCardProps {
  name: string;
  description?: string;
  url: string;
  language?: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export function RepoCard({
  name,
  description,
  url,
  language,
  stargazers_count,
  forks_count,
  updated_at,
  topics = [],
}: RepoCardProps) {
  const updatedDate = new Date(updated_at);
  const isRecentlyUpdated = Date.now() - updatedDate.getTime() < 7 * 24 * 60 * 60 * 1000;

  const languageColors: Record<string, string> = {
    TypeScript: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
    JavaScript: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
    Python: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    Go: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-100',
    Rust: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
    Java: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  };

  const languageColor = languageColors[language || ''] || 'bg-muted text-muted-foreground';

  return (
    <Link href={url} target="_blank">
      <Card className="p-5 h-full border border-border hover:border-accent hover:shadow-md transition-all duration-200 cursor-pointer bg-card hover:bg-muted/50">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-foreground hover:text-accent transition-colors truncate flex-1">
            {name}
          </h3>
          {isRecentlyUpdated && (
            <Badge className="ml-2 shrink-0 bg-accent/20 text-accent border-0">New</Badge>
          )}
        </div>

        {description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
        )}

        {topics.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {topics.slice(0, 3).map((topic) => (
              <Badge
                key={topic}
                variant="secondary"
                className="text-xs font-normal bg-muted text-muted-foreground border-0"
              >
                {topic}
              </Badge>
            ))}
            {topics.length > 3 && (
              <Badge variant="secondary" className="text-xs font-normal bg-muted text-muted-foreground border-0">
                +{topics.length - 3}
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center gap-3 mb-3">
          {language && (
            <Badge className={`text-xs font-normal border-0 ${languageColor}`}>
              {language}
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span>⭐</span>
              <span>{stargazers_count}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🔀</span>
              <span>{forks_count}</span>
            </div>
          </div>
          <div className="text-xs">
            {updatedDate.toLocaleDateString()}
          </div>
        </div>
      </Card>
    </Link>
  );
}
