import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import { HackathonEntry } from "../../data/hackathons";

interface HackathonDetailModalProps {
  hackathon: HackathonEntry | null;
  onClose: () => void;
  onViewCertificate: (hackathon: HackathonEntry) => void;
}

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  kind: "thumbnail" | "screenshot";
}

export const HackathonDetailModal: React.FC<HackathonDetailModalProps> = ({
  hackathon,
  onClose,
  onViewCertificate,
}) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveMediaIndex(0);
    setLightboxOpen(false);
  }, [hackathon?.id]);

  useEffect(() => {
    if (!hackathon) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hackathon, lightboxOpen, onClose]);

  if (!hackathon) return null;

  const gallery: GalleryItem[] = [
    ...(hackathon.thumbnail
      ? [
          {
            src: hackathon.thumbnail,
            alt: hackathon.thumbnailAlt,
            caption: `Project visual illustration (${hackathon.thumbnailFilename})`,
            kind: "thumbnail" as const,
          },
        ]
      : []),
    ...hackathon.screenshots.map((shot) => ({
      ...shot,
      kind: "screenshot" as const,
    })),
  ];

  const activeMedia = gallery[activeMediaIndex] || null;
  const hasMultipleMedia = gallery.length > 1;

  const goPrev = () =>
    setActiveMediaIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  const goNext = () =>
    setActiveMediaIndex((prev) => (prev + 1) % gallery.length);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`hackathon-modal-title-${hackathon.id}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-xl bg-[#17191D] border border-[#30343C] terminal-glow flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Window Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#1E2127] border-b border-[#30343C] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-[#FF5F56] hover:brightness-110 transition"
                title="Close details"
              />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="font-mono text-xs text-[#A0A7B2] truncate">
              <span className="text-[#7EE787]">$</span> cat ~/hackathons/
              <span className="text-[#E6E8EB]">{hackathon.slug}</span>/README.md
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#A0A7B2] hover:text-[#E6E8EB] hover:bg-[#242831] transition-colors shrink-0"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Title & Primary Actions */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-[#30343C]/80">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="text-[#747C87] font-semibold">
                  {hackathon.number}
                </span>
                <span className="text-[#30343C]">/</span>
                <span className="text-[#7EE787] font-medium">
                  {hackathon.eventName}
                </span>
                {hackathon.shortLabel && (
                  <>
                    <span className="text-[#30343C]">·</span>
                    <span className="text-[#A0A7B2] uppercase tracking-wider text-[10px]">
                      {hackathon.shortLabel}
                    </span>
                  </>
                )}
              </div>

              <h2
                id={`hackathon-modal-title-${hackathon.id}`}
                className="text-xl sm:text-2xl font-bold text-[#E6E8EB] tracking-tight"
              >
                {hackathon.projectName}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {hackathon.githubUrl && (
                <a
                  href={hackathon.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#1E2127] hover:bg-[#242831] border border-[#30343C] text-xs font-mono text-[#E6E8EB] flex items-center gap-1.5 transition-colors"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-[#A0A7B2]" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-[#747C87]" />
                </a>
              )}

              {hackathon.liveDemoUrl && (
                <a
                  href={hackathon.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#7EE787] hover:bg-[#7EE787]/90 text-xs font-mono font-semibold text-[#101114] flex items-center gap-1.5 transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}

              {hackathon.certificateUrl && (
                <button
                  onClick={() => onViewCertificate(hackathon)}
                  className="px-3 py-1.5 rounded-lg bg-[#1E2127] hover:bg-[#242831] border border-[#7EE787]/40 text-xs font-mono text-[#7EE787] flex items-center gap-1.5 transition-colors"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              )}
            </div>
          </div>

          {/* Pending Entry Notice */}
          {hackathon.detailsPending && (
            <div className="p-3.5 rounded-lg bg-[#E5C07B]/10 border border-[#E5C07B]/35 flex items-start gap-2.5 text-xs text-[#E5C07B]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-mono font-semibold">
                  Project details pending verification
                </div>
                <p className="text-[#E6E8EB]/90 font-sans leading-relaxed">
                  {hackathon.pendingNotice ||
                    "Project details are being updated."}
                </p>
              </div>
            </div>
          )}

          {/* Media Gallery */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#747C87] uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#7AA2F7]" />
                <span>
                  {activeMedia?.kind === "thumbnail"
                    ? "Project Illustration"
                    : activeMedia
                    ? "Application Screenshot"
                    : "Project Visual"}
                </span>
              </span>
              {gallery.length > 0 && (
                <span>
                  {activeMediaIndex + 1} / {gallery.length}
                </span>
              )}
            </div>

            {activeMedia ? (
              <div className="space-y-2">
                <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-[#101114] border border-[#30343C] group">
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    className="w-full h-full object-cover object-top"
                  />

                  <button
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#101114]/85 hover:bg-[#101114] border border-[#30343C] text-[11px] font-mono text-[#E6E8EB] flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                    title="View full screenshot"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Expand</span>
                  </button>

                  {hasMultipleMedia && (
                    <>
                      <button
                        onClick={goPrev}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md bg-[#101114]/85 border border-[#30343C] text-[#E6E8EB] hover:text-[#7EE787]"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={goNext}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md bg-[#101114]/85 border border-[#30343C] text-[#E6E8EB] hover:text-[#7EE787]"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                <p className="text-xs font-mono text-[#A0A7B2] leading-relaxed">
                  {activeMedia.caption}
                </p>

                {hasMultipleMedia && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {gallery.map((item, idx) => (
                      <button
                        key={`${item.src}-${idx}`}
                        onClick={() => setActiveMediaIndex(idx)}
                        className={`relative w-24 aspect-video rounded overflow-hidden border transition-colors ${
                          idx === activeMediaIndex
                            ? "border-[#7EE787]"
                            : "border-[#30343C] opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-video w-full rounded-lg bg-[#101114] border border-dashed border-[#30343C] flex flex-col items-center justify-center p-6 text-center space-y-2">
                <div className="font-mono text-xs text-[#747C87]">
                  ~/hackathons/thumbnails/{hackathon.thumbnailFilename}
                </div>
                <div className="font-mono text-sm text-[#A0A7B2]">
                  Thumbnail & screenshots not yet uploaded
                </div>
              </div>
            )}
          </div>

          {/* Event Metadata Grid */}
          {hackathon.metadata && hackathon.metadata.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 p-3.5 rounded-lg bg-[#101114] border border-[#30343C]">
              {hackathon.metadata.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#747C87]">
                    {item.label}
                  </div>
                  <div className="text-xs font-mono text-[#E6E8EB] font-medium">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#7EE787] font-semibold">
              Overview
            </h3>
            <p className="text-sm font-sans text-[#E6E8EB] leading-relaxed">
              {hackathon.description}
            </p>
          </div>

          {/* Problem & Solution */}
          {(hackathon.problem || hackathon.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {hackathon.problem && (
                <div className="p-4 rounded-lg bg-[#101114] border border-[#30343C] space-y-1.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#E5C07B] font-semibold">
                    Problem Addressed
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#A0A7B2] leading-relaxed">
                    {hackathon.problem}
                  </p>
                </div>
              )}

              {hackathon.solution && (
                <div className="p-4 rounded-lg bg-[#101114] border border-[#30343C] space-y-1.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#7AA2F7] font-semibold">
                    Proposed Solution
                  </h3>
                  <p className="text-xs sm:text-sm font-sans text-[#A0A7B2] leading-relaxed">
                    {hackathon.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          {hackathon.features.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#7EE787] font-semibold">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs sm:text-sm text-[#A0A7B2]">
                {hackathon.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#7EE787] font-mono font-bold select-none">
                      ›
                    </span>
                    <span className="font-sans leading-relaxed text-[#E6E8EB]/90">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Highlights */}
          {hackathon.technicalHighlights &&
            hackathon.technicalHighlights.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#7AA2F7] font-semibold">
                  Technical Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs sm:text-sm text-[#A0A7B2]">
                  {hackathon.technicalHighlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#7AA2F7] font-mono font-bold select-none">
                        #
                      </span>
                      <span className="font-sans leading-relaxed text-[#E6E8EB]/90">
                        {hl}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Contribution & Team */}
          {(hackathon.contributions ||
            (hackathon.teamMembers && hackathon.teamMembers.length > 0)) && (
            <div className="p-4 rounded-lg bg-[#101114] border border-[#30343C] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B4A0F7] font-semibold">
                <Users className="w-3.5 h-3.5" />
                <span>Contribution & Team</span>
              </div>

              {hackathon.contributions && (
                <p className="text-xs sm:text-sm font-sans text-[#E6E8EB] leading-relaxed">
                  {hackathon.contributions}
                </p>
              )}

              {hackathon.teamMembers && hackathon.teamMembers.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {hackathon.teamMembers.map((member) => (
                    <div
                      key={member.name}
                      className="p-2.5 rounded-md bg-[#17191D] border border-[#30343C]/80"
                    >
                      <div className="text-xs font-mono font-semibold text-[#E6E8EB]">
                        {member.name}
                      </div>
                      <div className="text-[11px] font-sans text-[#A0A7B2] mt-0.5">
                        {member.role}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Technology Stack */}
          {hackathon.technologies.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#747C87] font-semibold">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {hackathon.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#101114] border border-[#30343C] text-xs font-mono text-[#E6E8EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Architecture / Scope Accuracy Note */}
          {hackathon.architectureNote && (
            <div className="p-3.5 rounded-lg bg-[#1E2127]/70 border border-[#30343C] text-xs font-sans text-[#A0A7B2] leading-relaxed">
              <span className="font-mono font-semibold text-[#E5C07B] mr-1.5">
                Implementation note:
              </span>
              {hackathon.architectureNote}
            </div>
          )}

          {/* Certificate Status Bar */}
          <div className="pt-3 border-t border-[#30343C]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
            {hackathon.certificateUrl ? (
              <>
                <span className="text-[#7EE787] flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    Certificate uploaded (
                    {hackathon.certificateMeta?.title || "Verified"})
                  </span>
                </span>
                <button
                  onClick={() => onViewCertificate(hackathon)}
                  className="text-[#7EE787] hover:underline text-left sm:text-right"
                >
                  Open full-size viewer →
                </button>
              </>
            ) : (
              <span className="text-[#747C87]">
                Certificate not available yet.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxOpen && activeMedia && (
        <div
          className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-[#17191D] border border-[#30343C] text-[#E6E8EB] hover:text-[#7EE787]"
            aria-label="Close expanded screenshot"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeMedia.src}
            alt={activeMedia.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg border border-[#30343C]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
