'use client';

import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface UserData {
  login: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  name: string;
  company?: string;
  location?: string;
  html_url: string;
}

export function UserProfile() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('/api/user');
        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <Card className="w-full max-w-md mx-auto p-8 bg-card border border-border">
        <div className="flex flex-col items-center gap-4">
          <div className="h-24 w-24 rounded-full bg-muted animate-pulse" />
          <div className="h-4 w-32 bg-muted animate-pulse rounded" />
          <div className="h-3 w-24 bg-muted animate-pulse rounded" />
        </div>
      </Card>
    );
  }

  if (error || !user) {
    return (
      <Card className="w-full max-w-md mx-auto p-6 bg-card border border-border">
        <p className="text-destructive text-center">Error loading user profile</p>
        <Button asChild className="w-full mt-4">
          <Link href="/">Go back</Link>
        </Button>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden border border-border bg-card">
      <div className="bg-gradient-to-r from-accent to-accent/50 h-24" />
      <div className="px-6 pb-6">
        <div className="flex flex-col items-center -mt-16 mb-6">
          <Avatar className="w-32 h-32 border-4 border-card">
            <AvatarImage src={user.avatar_url} alt={user.login} />
            <AvatarFallback>{user.login.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-1">{user.name || user.login}</h2>
          <p className="text-muted-foreground mb-2">@{user.login}</p>
          {user.bio && <p className="text-sm text-muted-foreground mb-3">{user.bio}</p>}

          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            {user.location && (
              <div className="flex items-center justify-center gap-2">
                <span>📍</span>
                <span>{user.location}</span>
              </div>
            )}
            {user.company && (
              <div className="flex items-center justify-center gap-2">
                <span>🏢</span>
                <span>{user.company}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6 pt-6 border-t border-border">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{user.public_repos}</p>
            <p className="text-xs text-muted-foreground mt-1">Repositories</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{user.followers}</p>
            <p className="text-xs text-muted-foreground mt-1">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{user.following}</p>
            <p className="text-xs text-muted-foreground mt-1">Following</p>
          </div>
        </div>

        <Button asChild className="w-full mb-3 bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={user.html_url} target="_blank">
            View on GitHub
          </Link>
        </Button>

        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href="/dashboard">View Repositories</Link>
        </Button>
      </div>
    </Card>
  );
}
