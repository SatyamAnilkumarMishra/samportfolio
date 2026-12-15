'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { GitHubMetrics } from './GitHubMetrics';
import { User, Terminal } from 'lucide-react';
import Image from 'next/image';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 border-b border-[#20282D]/80 bg-[#080A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#20282D] pb-4 gap-4">
          <div>
            <div className="font-mono text-xs text-[#7CFF4F] tracking-widest uppercase mb-1">
              05 // ABOUT
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F1F3F4] tracking-tight font-sans">
              ABOUT SATYAM MISHRA
            </h2>
          </div>
        </div>

        {/* About Grid: Profile Image + Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Photo / Monogram Frame */}
          <div className="lg:col-span-4 bg-[#0D1114] border border-[#20282D] rounded-lg p-5 space-y-4">
            
            {/* Header bar */}
            <div className="flex items-center justify-between font-mono text-xs border-b border-[#20282D] pb-2 text-[#5F696F]">
              <span className="flex items-center gap-1.5 text-[#7CFF4F]">
                <User className="w-3.5 h-3.5" />
                PROFILE
              </span>
              <span>{PORTFOLIO_DATA.engineer.name}</span>
            </div>

            {/* Photo Box */}
            <div className="relative aspect-square w-full rounded border border-[#20282D] bg-[#080A0C] overflow-hidden flex flex-col items-center justify-center text-center p-4">
              {!imgError ? (
                <Image
                  src="/satyam-mishra.png"
                  alt="Satyam Mishra"
                  fill
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full space-y-3">
                  <div className="w-24 h-24 rounded-full bg-[#11171B] border border-[#20282D] flex items-center justify-center font-mono text-3xl font-extrabold text-[#7CFF4F]">
                    SM
                  </div>
                  <div className="font-mono text-xs text-[#9AA4AA]">
                    {PORTFOLIO_DATA.engineer.title}
                  </div>
                </div>
              )}
            </div>

            {/* Spec Card */}
            <div className="font-mono text-xs space-y-1.5 text-[#9AA4AA] pt-2 border-t border-[#20282D]">
              <div className="flex justify-between">
                <span>LOCATION:</span>
                <span className="text-[#F1F3F4]">{PORTFOLIO_DATA.engineer.location}</span>
              </div>
              <div className="flex justify-between">
                <span>STATUS:</span>
                <span className="text-[#7CFF4F] font-bold">{PORTFOLIO_DATA.engineer.availability}</span>
              </div>
              <div className="flex justify-between">
                <span>PRIMARY_FOCUS:</span>
                <span className="text-[#53D8FF]">AI & Backend Systems</span>
              </div>
            </div>

          </div>

          {/* Right Column: Statement & Engineering Philosophy */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Direct Statement */}
            <div className="bg-[#0D1114] border border-[#20282D] rounded-lg p-6 sm:p-8 space-y-4">
              <div className="font-mono text-xs text-[#7CFF4F] flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-[#7CFF4F]" />
                <span>// STATEMENT</span>
              </div>

              <blockquote className="text-xl sm:text-2xl font-semibold text-[#F1F3F4] font-sans leading-snug">
                &ldquo;I build fault-tolerant backends and practical AI systems end to end&mdash;from atomic concurrency control and distributed storage to evaluated LLM workflows.&rdquo;
              </blockquote>

              <p className="text-sm text-[#9AA4AA] font-sans leading-relaxed">
                Across projects like Stampede, Resilient File Storage, ClaimSense, and a zero-SDK MCP server, I focus on correctness under load, strict data validation, and automated testing rather than black-box abstractions.
              </p>
            </div>

            {/* Core Engineering Principles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#0D1114] border border-[#20282D] p-5 rounded-lg space-y-2">
                <div className="font-mono text-xs text-[#7CFF4F] font-bold">01 / CORRECTNESS &amp; CONCURRENCY</div>
                <p className="text-xs text-[#9AA4AA] leading-relaxed">
                  Enforce invariants at the right boundary&mdash;using atomic Redis Lua holds, transactional outboxes, and DynamoDB state machines so systems never oversell or corrupt state.
                </p>
              </div>

              <div className="bg-[#0D1114] border border-[#20282D] p-5 rounded-lg space-y-2">
                <div className="font-mono text-xs text-[#53D8FF] font-bold">02 / MEASURABLE AI &amp; GUARDRAILS</div>
                <p className="text-xs text-[#9AA4AA] leading-relaxed">
                  Pair LLM and ML systems with quantitative checks&mdash;async evaluation harnesses, leakage-free rolling backtests, closed-set schemas, and citation verification.
                </p>
              </div>

              <div className="bg-[#0D1114] border border-[#20282D] p-5 rounded-lg space-y-2">
                <div className="font-mono text-xs text-[#FFB84D] font-bold">03 / CLEAN PROTOCOLS &amp; PARSING</div>
                <p className="text-xs text-[#9AA4AA] leading-relaxed">
                  Work close to the underlying mechanics&mdash;from JSON-RPC 2.0 over stdio and S3 presigned multipart uploads to font-level PDF extraction with PyMuPDF and fontTools.
                </p>
              </div>

              <div className="bg-[#0D1114] border border-[#20282D] p-5 rounded-lg space-y-2">
                <div className="font-mono text-xs text-[#7CFF4F] font-bold">04 / TESTED &amp; VERIFIED</div>
                <p className="text-xs text-[#9AA4AA] leading-relaxed">
                  Back every system with real integration tests, pytest suites, and k6 benchmarks so APIs, data pipelines, and fine-tuned models hold up reliably in production.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* GitHub Metrics Snapshot */}
        <GitHubMetrics />

      </div>
    </section>
  );
};
