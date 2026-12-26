import React from "react";
import { Award, ExternalLink, FolderGit2, Terminal } from "lucide-react";
import { hackathons, HackathonEntry } from "../../data/hackathons";

interface HackathonsOutputProps {
  onOpenHackathonDetails?: (hackathon: HackathonEntry) => void;
  onViewCertificate?: (hackathon: HackathonEntry) => void;
}

export const HackathonsOutput: React.FC<HackathonsOutputProps> = ({
  onOpenHackathonDetails,
  onViewCertificate,
}) => {
  const scrollToSection = () => {
    const el = document.getElementById("hackathons");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="font-mono text-xs sm:text-sm space-y-3 py-1 text-[#E6E8EB] max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#30343C]">
        <div className="flex items-center gap-2 text-[#7EE787] font-semibold">
          <Terminal className="w-4 h-4" />
          <span>Hackathons &amp; Buildathons ({hackathons.length} entries)</span>
        </div>

        <button
          type="button"
          onClick={scrollToSection}
          className="text-xs text-[#7AA2F7] hover:underline"
        >
          Jump to visual showcase ↓
        </button>
      </div>

      <div className="space-y-2">
        {hackathons.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-lg bg-[#101114] border border-[#30343C] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div className="space-y-0.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#747C87] text-[11px]">{item.number}.</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenHackathonDetails
                      ? onOpenHackathonDetails(item)
                      : scrollToSection()
                  }
                  className="text-[#E6E8EB] hover:text-[#7EE787] font-semibold text-left"
                >
                  {item.projectName}
                </button>
                <span className="text-[11px] text-[#747C87]">
                  — {item.eventName}
                </span>
              </div>
              <div className="text-[11px] text-[#A0A7B2] truncate font-sans">
                {item.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 text-[11px]">
              {item.certificateUrl && (
                <button
                  type="button"
                  onClick={() =>
                    onViewCertificate
                      ? onViewCertificate(item)
                      : scrollToSection()
                  }
                  className="text-[#7EE787] hover:underline inline-flex items-center gap-1"
                >
                  <Award className="w-3 h-3" />
                  <span>cert</span>
                </button>
              )}
              {item.githubUrl && (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A0A7B2] hover:text-[#E6E8EB] inline-flex items-center gap-1"
                >
                  <FolderGit2 className="w-3 h-3" />
                  <span>repo</span>
                </a>
              )}
              {item.liveDemoUrl && (
                <a
                  href={item.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7AA2F7] hover:underline inline-flex items-center gap-1"
                >
                  <span>demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
