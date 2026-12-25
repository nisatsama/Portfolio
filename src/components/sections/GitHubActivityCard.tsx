import React, { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const GITHUB_USERNAME = "nisatsama";
const GITHUB_CONTRIB_SVG_URL = `https://contribkit.app/user/${GITHUB_USERNAME}.svg`;
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`;
const GITHUB_CONTRIBUTIONS_URL = `https://github.com/${GITHUB_USERNAME}?tab=overview`;

export const GitHubActivityCard: React.FC = () => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  return (
    <section
      aria-labelledby="github-activity-heading"
      className="rounded-lg bg-[#101114] border border-[#30343C] hover:border-[#7EE787]/40 transition-colors p-3.5 sm:p-4 space-y-3"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b border-[#30343C]/70">
        <div className="space-y-0.5">
          <h3
            id="github-activity-heading"
            className="text-xs font-mono font-semibold text-[#7EE787] flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            <span>github.activity</span>
          </h3>
          <div className="font-mono text-[11px] text-[#747C87]">
            <span className="text-[#A0A7B2]">nisat@github:~$</span> git activity
            --year
          </div>
        </div>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open nisatsama GitHub profile in a new tab"
          className="text-[11px] font-mono text-[#7AA2F7] hover:text-[#7EE787] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
        >
          <span>@{GITHUB_USERNAME}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Live Contribution Graph */}
      {status === "error" ? (
        <div
          role="status"
          className="rounded-md bg-[#17191D] border border-dashed border-[#30343C] p-4 text-center space-y-2"
        >
          <p className="text-xs font-sans text-[#A0A7B2]">
            Unable to load the live GitHub contribution calendar right now.
          </p>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1E2127] hover:bg-[#242831] border border-[#30343C] text-xs font-mono text-[#7EE787] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>View contributions on GitHub</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      ) : (
        <div className="overflow-x-auto pb-1">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Nisat Sama's full contribution activity on GitHub"
            className="block rounded-md bg-[#17191D]/70 border border-[#30343C]/60 hover:border-[#7EE787]/40 transition-colors p-2 sm:p-3 min-w-[560px] sm:min-w-0 [color-scheme:dark]"
          >
            <div className="relative w-full aspect-[688/126]">
              {status === "loading" && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded bg-[#1E2127]/70 animate-pulse"
                />
              )}
              <img
                src={GITHUB_CONTRIB_SVG_URL}
                alt="Live GitHub contribution calendar heatmap for Nisat Sama (nisatsama)"
                width={688}
                height={126}
                loading="lazy"
                onLoad={() => setStatus("loaded")}
                onError={() => setStatus("error")}
                className={`w-full h-full object-contain transition-opacity duration-200 ${
                  status === "loaded" ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </a>
        </div>
      )}

      {/* Static GitHub Navigation Links */}
      <div className="pt-2 border-t border-[#30343C]/60 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px]">
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A0A7B2] hover:text-[#7EE787] hover:underline inline-flex items-center gap-1 transition-colors"
        >
          <span>GitHub Profile</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
        <a
          href={GITHUB_REPOS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A0A7B2] hover:text-[#7AA2F7] hover:underline inline-flex items-center gap-1 transition-colors"
        >
          <span>Repositories</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
        <a
          href={GITHUB_CONTRIBUTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A0A7B2] hover:text-[#7EE787] hover:underline inline-flex items-center gap-1 transition-colors"
        >
          <span>Contributions</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>
    </section>
  );
};
