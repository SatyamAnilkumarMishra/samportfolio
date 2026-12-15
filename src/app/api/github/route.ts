import { NextResponse } from 'next/server';

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'SatyamAnilkumarMishra';

interface GitHubStats {
  commits: number | null;
  contributions: number | null;
  repos: number;
  pullRequests: number;
  stars: number;
  source: 'graphql' | 'rest';
}

async function fetchGraphQLStats(token: string): Promise<GitHubStats> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          contributionCalendar {
            totalContributions
          }
        }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            stargazerCount
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'samportfolio',
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status}`);
  }

  const json = await res.json();
  if (json.errors || !json.data?.user) {
    throw new Error('Invalid GitHub GraphQL response');
  }

  const user = json.data.user;
  const stars = (user.repositories.nodes as Array<{ stargazerCount: number }>).reduce(
    (sum, repo) => sum + (repo.stargazerCount || 0),
    0
  );

  return {
    commits: user.contributionsCollection.totalCommitContributions,
    contributions: user.contributionsCollection.contributionCalendar.totalContributions,
    repos: user.repositories.totalCount,
    pullRequests: user.contributionsCollection.totalPullRequestContributions,
    stars,
    source: 'graphql',
  };
}

async function fetchRestStats(): Promise<GitHubStats> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'samportfolio',
  };

  const [userRes, reposRes, prsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=owner`, {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr`, {
      headers,
      next: { revalidate: 3600 },
    }),
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub REST user error: ${userRes.status}`);
  }

  const userData = await userRes.json();
  const reposData = reposRes.ok ? await reposRes.json() : [];
  const prsData = prsRes.ok ? await prsRes.json() : { total_count: 0 };

  const stars = Array.isArray(reposData)
    ? reposData
        .filter((repo: { fork?: boolean }) => !repo.fork)
        .reduce((sum: number, repo: { stargazers_count?: number }) => sum + (repo.stargazers_count || 0), 0)
    : 0;

  return {
    commits: null,
    contributions: null,
    repos: userData.public_repos ?? 0,
    pullRequests: prsData.total_count ?? 0,
    stars,
    source: 'rest',
  };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  try {
    if (token) {
      try {
        const stats = await fetchGraphQLStats(token);
        return NextResponse.json(stats);
      } catch {
        const fallbackStats = await fetchRestStats();
        return NextResponse.json(fallbackStats);
      }
    }

    const stats = await fetchRestStats();
    return NextResponse.json(stats);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch GitHub metrics' },
      { status: 500 }
    );
  }
}
