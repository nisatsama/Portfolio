import React, { useEffect } from "react";
import { Award, Download, ExternalLink, FileText, X } from "lucide-react";
import { HackathonEntry } from "../../data/hackathons";

interface CertificateModalProps {
  hackathon: HackathonEntry | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  hackathon,
  onClose,
}) => {
  useEffect(() => {
    if (!hackathon) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hackathon, onClose]);

  if (!hackathon || !hackathon.certificateUrl || !hackathon.certificateType) {
    return null;
  }

  const meta = hackathon.certificateMeta;
  const downloadName =
    meta?.downloadFilename ||
    `${hackathon.slug}-certificate.${hackathon.certificateType === "pdf" ? "pdf" : "png"}`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${hackathon.eventName} certificate viewer`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-xl bg-[#17191D] border border-[#30343C] terminal-glow flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Chrome Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#1E2127] border-b border-[#30343C] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-[#FF5F56] hover:brightness-110 transition"
                title="Close certificate viewer"
              />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#E6E8EB] truncate">
              {hackathon.certificateType === "pdf" ? (
                <FileText className="w-3.5 h-3.5 text-[#7AA2F7] shrink-0" />
              ) : (
                <Award className="w-3.5 h-3.5 text-[#7EE787] shrink-0" />
              )}
              <span className="truncate">
                {meta?.title || "Certificate"} — {hackathon.eventName}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#A0A7B2] hover:text-[#E6E8EB] hover:bg-[#242831] transition-colors shrink-0"
            aria-label="Close certificate viewer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Content Area */}
        <div className="flex-1 overflow-auto bg-[#101114] p-3 sm:p-5 flex items-center justify-center min-h-[260px]">
          {hackathon.certificateType === "pdf" ? (
            <iframe
              src={hackathon.certificateUrl}
              title={`${hackathon.eventName} certificate PDF`}
              className="w-full h-[65vh] rounded-lg border border-[#30343C] bg-white"
            />
          ) : (
            <img
              src={hackathon.certificateUrl}
              alt={`${meta?.title || "Certificate"} for ${hackathon.eventName} awarded to Nisat Sama`}
              className="max-w-full max-h-[65vh] w-auto h-auto object-contain rounded-lg border border-[#30343C] shadow-lg"
            />
          )}
        </div>

        {/* Metadata & Action Footer */}
        <div className="px-4 py-3.5 bg-[#17191D] border-t border-[#30343C] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="space-y-0.5 text-xs min-w-0">
            <div className="font-mono text-[#E6E8EB] font-medium truncate">
              {meta?.issuer || hackathon.eventName}
            </div>
            <div className="font-mono text-[11px] text-[#747C87] flex flex-wrap items-center gap-x-3 gap-y-0.5">
              {meta?.eventDate && <span>Event: {meta.eventDate}</span>}
              {meta?.issuedDate && <span>Issued: {meta.issuedDate}</span>}
              {meta?.certificateId && (
                <span className="text-[#A0A7B2]">ID: {meta.certificateId}</span>
              )}
              {meta?.note && <span className="text-[#A0A7B2]">{meta.note}</span>}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={hackathon.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#1E2127] hover:bg-[#242831] border border-[#30343C] text-xs font-mono text-[#E6E8EB] flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#7AA2F7]" />
              <span>Open Original</span>
            </a>

            <a
              href={hackathon.certificateUrl}
              download={downloadName}
              className="px-3 py-1.5 rounded-lg bg-[#7EE787] hover:bg-[#7EE787]/90 text-xs font-mono font-semibold text-[#101114] flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
