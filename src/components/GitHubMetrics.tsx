'use client';

import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { GitBranch, GitCommit, GitPullRequest, Code2, Star } from 'lucide-react';

interface GitHubStatsResponse {
  commits: number | null;
  contributions: number | null;
  repos: number;
  pullRequests: number;
  stars: number;
  source: 'graphql' | 'rest';
}

export const GitHubMetrics: React.FC = () => {
  const [data, setData] = useState<GitHubStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load'))))
      .then((json: GitHubStatsResponse) => {
        if (active) setData(json);
      })
      .catch(() => {
        // Keep fallback values if offline or rate-limited
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const formatValue = (val: number | null | undefined, fallback?: string) => {
    if (loading) return '...';
    if (typeof val === 'number') return val.toLocaleString();
    return fallback ?? '--';
  };

  const stats = [
    {
      label: 'COMMITS (1Y)',
      value: formatValue(data?.commits, data?.source === 'rest' ? 'N/A' : PORTFOLIO_DATA.metrics.totalCommits),
      icon: <GitCommit className="w-4 h-4 text-[#7CFF4F]" />,
      note: data?.source === 'rest' ? 'Requires GITHUB_TOKEN' : 'Last 12 months on GitHub',
    },
    {
      label: 'REPOSITORIES',
      value: formatValue(data?.repos, PORTFOLIO_DATA.metrics.activeRepositories),
      icon: <GitBranch className="w-4 h-4 text-[#53D8FF]" />,
      note: 'Owned repositories',
    },
    {
      label: 'PULL REQUESTS',
      value: formatValue(data?.pullRequests, PORTFOLIO_DATA.metrics.pullRequests),
      icon: <GitPullRequest className="w-4 h-4 text-[#7CFF4F]" />,
      note: data?.source === 'graphql' ? 'Last 12 months on GitHub' : 'Total authored PRs',
    },
    {
      label: data?.contributions !== null && data?.contributions !== undefined ? 'CONTRIBUTIONS (1Y)' : 'TOTAL STARS',
      value:
        data?.contributions !== null && data?.contributions !== undefined
          ? formatValue(data.contributions)
          : formatValue(data?.stars, '0'),
      icon: <Star className="w-4 h-4 text-[#FFB84D]" />,
      note:
        data?.contributions !== null && data?.contributions !== undefined
          ? `${data.stars.toLocaleString()} stars across repos`
          : 'Stars across owned repos',
    },
  ];

  return (
    <div className="bg-[#0D1114] border border-[#20282D] rounded-lg p-6 font-mono text-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#20282D] pb-3">
        <div className="flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-[#7CFF4F]" />
          <span className="text-[#F1F3F4] font-bold">GITHUB &amp; ENGINEERING ACTIVITY</span>
        </div>
        <a
          href={PORTFOLIO_DATA.engineer.socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] text-[#9AA4AA] hover:text-[#7CFF4F] transition-colors"
        >
          @SatyamAnilkumarMishra
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st) => (
          <div key={st.label} className="bg-[#080A0C] border border-[#20282D] p-4 rounded space-y-1.5">
            <div className="flex items-center justify-between">
              {st.icon}
            </div>
            <div className="text-2xl font-extrabold text-[#F1F3F4] tracking-tight font-sans">
              {st.value}
            </div>
            <div className="text-[11px] font-bold text-[#7CFF4F]">{st.label}</div>
            <div className="text-[10px] text-[#9AA4AA]">{st.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
