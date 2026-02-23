import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('github_token')?.value;

    if (!token) {
      return new Response('Unauthorized', { status: 401 });
    }

    const response = await fetch(
      'https://api.github.com/user/repos?sort=updated&per_page=100',
      {
        headers: {
          'Authorization': `token ${token}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      }
    );

    if (!response.ok) {
      return new Response('Failed to fetch repos', { status: response.status });
    }

    const repos = await response.json();
    return new Response(JSON.stringify(repos), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching repos:', error);
    return new Response('Internal server error', { status: 500 });
  }
}
