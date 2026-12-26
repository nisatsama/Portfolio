import React from "react";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FolderGit2,
  Terminal,
} from "lucide-react";
import { HackathonEntry } from "../../data/hackathons";

interface HackathonCardProps {
  hackathon: HackathonEntry;
  onOpenDetails: (hackathon: HackathonEntry) => void;
  onViewCertificate: (hackathon: HackathonEntry) => void;
}

const ACCENT_STYLES: Record<
  HackathonEntry["accent"],
  { borderHover: string; eventText: string }
> = {
  green: {
    borderHover: "hover:border-[#7EE787]/60",
    eventText: "text-[#7EE787]",
  },
  yellow: {
    borderHover: "hover:border-[#E5C07B]/60",
    eventText: "text-[#E5C07B]",
  },
  blue: {
    borderHover: "hover:border-[#7AA2F7]/60",
    eventText: "text-[#7AA2F7]",
  },
  purple: {
    borderHover: "hover:border-[#B4A0F7]/60",
    eventText: "text-[#B4A0F7]",
  },
  red: {
    borderHover: "hover:border-[#FF7B72]/60",
    eventText: "text-[#FF7B72]",
  },
};

export const HackathonCard: React.FC<HackathonCardProps> = ({
  hackathon,
  onOpenDetails,
  onViewCertificate,
}) => {
  const accent = ACCENT_STYLES[hackathon.accent];
  const previewSrc = hackathon.thumbnail || hackathon.screenshots[0]?.src || null;
  const previewAlt = hackathon.thumbnail
    ? hackathon.thumbnailAlt
    : hackathon.screenshots[0]?.alt || hackathon.thumbnailAlt;
  const isScreenshotPreview = !hackathon.thumbnail && Boolean(hackathon.screenshots[0]);

  const visibleTech = hackathon.technologies.slice(0, 4);
  const remainingTechCount = Math.max(
    0,
    hackathon.technologies.length - visibleTech.length
  );

  return (
    <article
      className={`group rounded-xl bg-[#17191D] border border-[#30343C] ${accent.borderHover} transition-colors duration-200 overflow-hidden flex flex-col`}
    >
      {/* 16:9 Media Frame */}
      <button
        type="button"
        onClick={() => onOpenDetails(hackathon)}
        className="relative aspect-video w-full overflow-hidden bg-[#101114] border-b border-[#30343C] text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EE787]"
        aria-label={`Open details for ${hackathon.projectName}`}
      >
        {previewSrc ? (
          <>
            <img
              src={previewSrc}
              alt={previewAlt}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/75 via-transparent to-transparent pointer-events-none" />
            {isScreenshotPreview && (
              <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-[#101114]/85 border border-[#30343C]/90 font-mono text-[10px] text-[#A0A7B2]">
                App preview
              </span>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-4 bg-[#101114]">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#747C87]">
              <span>~/hackathons/{hackathon.slug}</span>
              <span>{hackathon.year}</span>
            </div>
            <div className="space-y-1">
              <div className={`font-mono text-xs font-semibold ${accent.eventText}`}>
                &gt;_ {hackathon.projectName}
              </div>
              <div className="font-mono text-[11px] text-[#747C87]">
                {hackathon.detailsPending
                  ? "Details awaiting verification"
                  : `Thumbnail pending (${hackathon.thumbnailFilename})`}
              </div>
            </div>
            <div className="font-mono text-[10px] text-[#747C87]/80">
              [{hackathon.thumbnailFilename}]
            </div>
          </div>
        )}
      </button>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        {/* Event Name & Index */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <span className={`font-medium truncate ${accent.eventText}`}>
              {hackathon.eventName}
            </span>
            <span className="text-[#747C87] shrink-0">{hackathon.number}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(hackathon)}
            className="text-left flex items-center gap-1.5 group/title"
          >
            <h3 className="text-base sm:text-lg font-bold text-[#E6E8EB] group-hover/title:text-[#7EE787] transition-colors tracking-tight">
              {hackathon.projectName}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-[#747C87] opacity-0 group-hover/title:opacity-100 group-hover/title:text-[#7EE787] transition-all shrink-0" />
          </button>
        </div>

        {/* Concise Description */}
        <p className="text-xs sm:text-sm font-sans text-[#A0A7B2] leading-relaxed line-clamp-3">
          {hackathon.description}
        </p>

        {/* Compact Tech Stack */}
        {visibleTech.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-[#101114] border border-[#30343C] font-mono text-[10px] text-[#E6E8EB]/90"
              >
                {tech}
              </span>
            ))}
            {remainingTechCount > 0 && (
              <span className="px-2 py-0.5 rounded bg-[#1E2127] border border-[#30343C] font-mono text-[10px] text-[#747C87]">
                +{remainingTechCount}
              </span>
            )}
          </div>
        ) : (
          <div className="font-mono text-[11px] text-[#747C87] italic pt-0.5">
            Stack awaiting repository verification
          </div>
        )}

        {/* Certificate Indicator */}
        <div className="pt-1 mt-auto">
          {hackathon.certificateUrl ? (
            <button
              type="button"
              onClick={() => onViewCertificate(hackathon)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7EE787] hover:underline"
            >
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>Certificate Available · View</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#747C87]">
              <span>Certificate not available yet</span>
            </span>
          )}
        </div>

        {/* Action Bar */}
        <div className="pt-3 border-t border-[#30343C]/80 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(hackathon)}
            className="px-2.5 py-1.5 rounded-md bg-[#7EE787] hover:bg-[#7EE787]/90 text-[#101114] font-mono text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <Terminal className="w-3 h-3" />
            <span>Details</span>
          </button>

          {hackathon.githubUrl && (
            <a
              href={hackathon.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-md bg-[#1E2127] hover:bg-[#242831] border border-[#30343C] text-[#E6E8EB] hover:text-[#7EE787] font-mono text-xs flex items-center gap-1.5 transition-colors"
              title={`Open ${hackathon.projectName} repository on GitHub`}
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#A0A7B2]" />
              <span>GitHub</span>
            </a>
          )}

          {hackathon.liveDemoUrl && (
            <a
              href={hackathon.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-md bg-[#1E2127] hover:bg-[#242831] border border-[#30343C] text-[#7AA2F7] hover:underline font-mono text-xs flex items-center gap-1 transition-colors"
              title={`Open ${hackathon.projectName} live demo`}
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
