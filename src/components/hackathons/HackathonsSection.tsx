import React, { useState } from "react";
import { Award, Terminal } from "lucide-react";
import { hackathons, HackathonEntry } from "../../data/hackathons";
import { HackathonCard } from "./HackathonCard";

type HackathonFilter = "all" | "live" | "certified";

interface HackathonsSectionProps {
  onOpenDetails: (hackathon: HackathonEntry) => void;
  onViewCertificate: (hackathon: HackathonEntry) => void;
  onRunCommand?: (cmd: string) => void;
}

export const HackathonsSection: React.FC<HackathonsSectionProps> = ({
  onOpenDetails,
  onViewCertificate,
  onRunCommand,
}) => {
  const [filter, setFilter] = useState<HackathonFilter>("all");

  const liveCount = hackathons.filter((h) => Boolean(h.liveDemoUrl)).length;
  const certifiedCount = hackathons.filter((h) => Boolean(h.certificateUrl)).length;

  const filteredHackathons = hackathons.filter((h) => {
    if (filter === "live") return Boolean(h.liveDemoUrl);
    if (filter === "certified") return Boolean(h.certificateUrl);
    return true;
  });

  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="w-full max-w-5xl mx-auto pt-6 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="space-y-3 pb-5 mb-6 border-b border-[#30343C]/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[#7EE787]">
              <Terminal className="w-3.5 h-3.5" />
              <span>~/hackathons $ ls -la</span>
            </div>

            <h2
              id="hackathons-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#E6E8EB]"
            >
              Hackathons &amp; Buildathons
            </h2>

            <p className="text-sm font-sans text-[#A0A7B2] leading-relaxed">
              Building practical solutions, experimenting with emerging technologies,
              and turning ideas into working prototypes through hackathons and
              collaborative engineering.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 font-mono text-xs shrink-0"
            role="tablist"
            aria-label="Filter hackathon projects"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              className={`px-2.5 py-1 rounded-md border transition-colors ${
                filter === "all"
                  ? "bg-[#1E2127] text-[#7EE787] border-[#7EE787]/50 font-semibold"
                  : "bg-[#17191D] text-[#A0A7B2] border-[#30343C] hover:text-[#E6E8EB]"
              }`}
            >
              all ({hackathons.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={filter === "live"}
              onClick={() => setFilter("live")}
              className={`px-2.5 py-1 rounded-md border transition-colors ${
                filter === "live"
                  ? "bg-[#1E2127] text-[#7AA2F7] border-[#7AA2F7]/50 font-semibold"
                  : "bg-[#17191D] text-[#A0A7B2] border-[#30343C] hover:text-[#7AA2F7]"
              }`}
            >
              live demo ({liveCount})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={filter === "certified"}
              onClick={() => setFilter("certified")}
              className={`px-2.5 py-1 rounded-md border transition-colors inline-flex items-center gap-1 ${
                filter === "certified"
                  ? "bg-[#1E2127] text-[#E5C07B] border-[#E5C07B]/50 font-semibold"
                  : "bg-[#17191D] text-[#A0A7B2] border-[#30343C] hover:text-[#E5C07B]"
              }`}
            >
              <Award className="w-3 h-3" />
              <span>certificates ({certifiedCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filteredHackathons.map((entry) => (
          <HackathonCard
            key={entry.id}
            hackathon={entry}
            onOpenDetails={onOpenDetails}
            onViewCertificate={onViewCertificate}
          />
        ))}
      </div>

      {/* Subtle Terminal Footer Hint */}
      <div className="mt-5 pt-3 border-t border-[#30343C]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[#747C87]">
        <span>
          Showing {filteredHackathons.length} of {hackathons.length} entries ·
          Click any project for screenshots, technical breakdown &amp; certificates.
        </span>
        {onRunCommand && (
          <button
            type="button"
            onClick={() => onRunCommand("hackathons")}
            className="text-[#7EE787] hover:underline text-left sm:text-right shrink-0"
          >
            $ run in terminal →
          </button>
        )}
      </div>
    </section>
  );
};
