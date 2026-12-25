import React from "react";
import {
  mergedContributions,
  reportedIssues,
  codeReviews,
} from "../../data/opensource";
import {
  GitMerge,
  CircleDot,
  CheckCircle2,
  MessageSquareCode,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { GitHubActivityCard } from "./GitHubActivityCard";

export const OpenSourceOutput: React.FC = () => {
  const openIssuesCount = reportedIssues.filter((i) => i.status === "Open").length;
  const closedIssuesCount = reportedIssues.filter(
    (i) => i.status === "Closed"
  ).length;

  return (
    <section
      aria-labelledby="opensource-heading"
      className="font-mono text-xs sm:text-sm space-y-5 py-1 text-[#E6E8EB] max-w-4xl"
    >
      {/* Header */}
      <div className="space-y-2 pb-3 border-b border-[#30343C]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2
            id="opensource-heading"
            className="text-sm sm:text-base font-bold text-[#7EE787] flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4 text-[#7EE787]" />
            <span>Open Source</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-[#7EE787]">
              {mergedContributions.length} Merged
            </span>
            <span className="text-[#30343C]">·</span>
            <span className="text-[#E5C07B]">{openIssuesCount} Open</span>
            {closedIssuesCount > 0 && (
              <>
                <span className="text-[#30343C]">·</span>
                <span className="text-[#B4A0F7]">
                  {closedIssuesCount} Closed
                </span>
              </>
            )}
            <span className="text-[#30343C]">·</span>
            <span className="text-[#7AA2F7]">
              {codeReviews.length} Review
            </span>
          </div>
        </div>

        <p className="text-xs font-sans text-[#A0A7B2] leading-relaxed">
          Verified pull requests, independently reported issues, and technical
          code reviews submitted to established open-source repositories owned by
          other developers and organizations.
        </p>
      </div>

      {/* Live GitHub Contribution Graph */}
      <GitHubActivityCard />

      {/* 1. Merged Contributions */}
      <section aria-labelledby="oss-merged-heading" className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3
            id="oss-merged-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[#7EE787] flex items-center gap-1.5"
          >
            <GitMerge className="w-3.5 h-3.5" />
            <span>Merged Contributions</span>
          </h3>
          <span className="text-[11px] text-[#747C87]">
            {mergedContributions.length} PRs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mergedContributions.map((pr) => (
            <article
              key={pr.id}
              className="p-3.5 rounded-lg bg-[#101114] border border-[#30343C] hover:border-[#7EE787]/50 transition-colors flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#747C87] truncate">
                    {pr.repository}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#E6E8EB]">
                    {pr.label}{" "}
                    <span className="text-[#7EE787] font-mono text-xs font-medium">
                      #{pr.prNumber}
                    </span>
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#7EE787]/15 text-[#7EE787] border border-[#7EE787]/30">
                  <GitMerge className="w-2.5 h-2.5" />
                  {pr.status}
                </span>
              </div>

              {pr.title && (
                <div className="text-xs font-sans font-medium text-[#E6E8EB]/95 leading-snug">
                  {pr.title}
                </div>
              )}

              <p className="text-xs font-sans text-[#A0A7B2] leading-relaxed">
                {pr.description}
              </p>

              <div className="pt-2 mt-auto border-t border-[#30343C]/60 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                {pr.category ? (
                  <span className="text-[#747C87] font-mono text-[10px] uppercase tracking-wider">
                    [{pr.category}]
                  </span>
                ) : (
                  <span />
                )}

                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View merged pull request #${pr.prNumber} in ${pr.repository} on GitHub`}
                  className="text-[#7AA2F7] hover:text-[#7EE787] hover:underline inline-flex items-center gap-1"
                >
                  <span>View PR #{pr.prNumber}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Issues Reported */}
      <section aria-labelledby="oss-issues-heading" className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h3
            id="oss-issues-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[#E5C07B] flex items-center gap-1.5"
          >
            <CircleDot className="w-3.5 h-3.5" />
            <span>Issues Reported</span>
          </h3>
          <span className="text-[11px] text-[#747C87]">
            {reportedIssues.length} external issues
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {reportedIssues.map((issue) => {
            const isClosed = issue.status === "Closed";
            return (
              <article
                key={issue.id}
                className={`p-3.5 rounded-lg bg-[#101114] border border-[#30343C] transition-colors flex flex-col gap-2 ${
                  isClosed
                    ? "hover:border-[#B4A0F7]/50"
                    : "hover:border-[#E5C07B]/50"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#747C87] truncate">
                      {issue.repository}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#E6E8EB]">
                      {issue.label}{" "}
                      <span
                        className={`font-mono text-xs font-medium ${
                          isClosed ? "text-[#B4A0F7]" : "text-[#E5C07B]"
                        }`}
                      >
                        #{issue.issueNumber}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${
                      isClosed
                        ? "bg-[#B4A0F7]/15 text-[#B4A0F7] border-[#B4A0F7]/30"
                        : "bg-[#E5C07B]/15 text-[#E5C07B] border-[#E5C07B]/30"
                    }`}
                  >
                    {isClosed ? (
                      <CheckCircle2 className="w-2.5 h-2.5" />
                    ) : (
                      <CircleDot className="w-2.5 h-2.5" />
                    )}
                    {isClosed && issue.resolution
                      ? `${issue.status} · ${issue.resolution}`
                      : issue.status}
                  </span>
                </div>

                <div className="text-xs font-sans font-medium text-[#E6E8EB]/95 leading-snug">
                  {issue.title}
                </div>

                <p className="text-xs font-sans text-[#A0A7B2] leading-relaxed">
                  {issue.description}
                </p>

                <div className="pt-2 mt-auto border-t border-[#30343C]/60 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#747C87] font-mono text-[10px] uppercase tracking-wider">
                    [{issue.category}]
                  </span>

                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${issue.status.toLowerCase()} issue #${issue.issueNumber} in ${issue.repository} on GitHub`}
                    className={`text-[#7AA2F7] hover:underline inline-flex items-center gap-1 ${
                      isClosed ? "hover:text-[#B4A0F7]" : "hover:text-[#E5C07B]"
                    }`}
                  >
                    <span>View Issue #{issue.issueNumber}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Code Reviews */}
      <section aria-labelledby="oss-reviews-heading" className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h3
            id="oss-reviews-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[#7AA2F7] flex items-center gap-1.5"
          >
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span>Code Reviews</span>
          </h3>
          <span className="text-[11px] text-[#747C87]">
            {codeReviews.length} review
          </span>
        </div>

        <div className="space-y-2">
          {codeReviews.map((review) => (
            <article
              key={review.id}
              className="p-3 rounded-lg bg-[#101114] border border-[#30343C] hover:border-[#7AA2F7]/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="space-y-0.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-[#747C87]">
                    {review.repository}
                  </span>
                  <span className="text-[#30343C]">·</span>
                  <span className="text-xs font-semibold text-[#E6E8EB]">
                    {review.title}{" "}
                    <span className="text-[#7AA2F7] font-mono font-medium">
                      #{review.prNumber}
                    </span>
                  </span>
                </div>
                <p className="text-xs font-sans text-[#A0A7B2]">
                  {review.description}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#7AA2F7]/15 text-[#7AA2F7] border border-[#7AA2F7]/30">
                  <MessageSquareCode className="w-2.5 h-2.5" />
                  {review.status}
                </span>

                <a
                  href={review.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View technical code review on pull request #${review.prNumber} in ${review.repository} on GitHub`}
                  className="text-[11px] text-[#7AA2F7] hover:underline inline-flex items-center gap-1"
                >
                  <span>View PR</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};
