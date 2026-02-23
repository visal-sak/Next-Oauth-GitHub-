import { GitHubLoginButton } from '@/components/github-login-button';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-accent-foreground"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.545 2.914 1.209.092-.937.349-1.546.635-1.903-2.22-.253-4.555-1.113-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.817c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.191 20 14.435 20 10.017 20 4.484 15.522 0 10 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-3">GitHub Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Explore your repositories and GitHub profile
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
            <GitHubLoginButton />
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="text-sm">
              <p className="text-2xl font-bold text-accent mb-1">100%</p>
              <p className="text-muted-foreground text-xs">Secure</p>
            </div>
            <div className="text-sm">
              <p className="text-2xl font-bold text-accent mb-1">OAuth 2.0</p>
              <p className="text-muted-foreground text-xs">Verified</p>
            </div>
            <div className="text-sm">
              <p className="text-2xl font-bold text-accent mb-1">Real-time</p>
              <p className="text-muted-foreground text-xs">Data</p>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>We use GitHub OAuth to securely authenticate you.</p>
            <p className="mt-2">Your data is never stored on our servers.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
