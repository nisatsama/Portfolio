import React, { useEffect, useRef, useState } from "react";
import { TopNav } from "./components/TopNav";
import { TerminalWindow, TerminalWindowRef } from "./components/TerminalWindow";
import { TerminalFooter } from "./components/TerminalFooter";
import { HackathonsSection } from "./components/hackathons/HackathonsSection";
import { HackathonDetailModal } from "./components/hackathons/HackathonDetailModal";
import { CertificateModal } from "./components/hackathons/CertificateModal";
import { hackathons, HackathonEntry } from "./data/hackathons";
import { profile } from "./data/profile";

export function App() {
  const terminalRef = useRef<TerminalWindowRef>(null);
  const [selectedHackathon, setSelectedHackathon] =
    useState<HackathonEntry | null>(null);
  const [certificateHackathon, setCertificateHackathon] =
    useState<HackathonEntry | null>(null);

  // Sync URL hash (#hackathons and #hackathons/<slug>) with browser history
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#hackathons/")) {
        const slug = hash.replace("#hackathons/", "").trim();
        const match = hackathons.find((h) => h.slug === slug || h.id === slug);
        setSelectedHackathon(match || null);
      } else {
        setSelectedHackathon(null);
        if (hash === "#hackathons") {
          requestAnimationFrame(() => {
            document
              .getElementById("hackathons")
              ?.scrollIntoView({ behavior: "smooth" });
          });
        }
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleOpenHackathonDetails = (hackathon: HackathonEntry) => {
    setSelectedHackathon(hackathon);
    const targetHash = `#hackathons/${hackathon.slug}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
  };

  const handleCloseHackathonDetails = () => {
    setSelectedHackathon(null);
    if (window.location.hash.startsWith("#hackathons/")) {
      window.history.pushState(null, "", "#hackathons");
    }
  };

  const handleNavigateToHackathons = () => {
    if (window.location.hash !== "#hackathons") {
      window.history.pushState(null, "", "#hackathons");
    }
    document.getElementById("hackathons")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavClick = (command: string) => {
    if (command === "hackathons") {
      handleNavigateToHackathons();
      return;
    }
    terminalRef.current?.runCommand(command);
  };

  return (
    <div className="min-h-screen bg-[#101114] text-[#E6E8EB] flex flex-col font-sans selection:bg-[#7EE787]/20 selection:text-[#7EE787]">
      {/* 3-Zone Top Bar */}
      <TopNav onNavClick={handleNavClick} />

      {/* Main Developer Workstation Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 flex flex-col items-center">
        {/* Workstation Header Intro */}
        <section className="w-full max-w-5xl text-center sm:text-left mb-6 sm:mb-8 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#30343C]/80">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#E6E8EB] mt-1">
                {profile.name} — Engineering Console
              </h1>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#A0A7B2]">
              <span className="px-2.5 py-1 rounded-md bg-[#17191D] border border-[#30343C]">
                Java 21 LTS
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#17191D] border border-[#30343C]">
                Spring Boot 3
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#17191D] border border-[#30343C] hidden md:inline">
                Apache Kafka
              </span>
            </div>
          </div>
        </section>

        {/* Central Terminal Window */}
        <section className="w-full flex justify-center mb-10 sm:mb-12" aria-label="Terminal Console">
          <TerminalWindow
            ref={terminalRef}
            onOpenHackathonDetails={handleOpenHackathonDetails}
            onViewCertificate={setCertificateHackathon}
          />
        </section>

        {/* Dedicated Hackathons & Buildathons Showcase */}
        <HackathonsSection
          onOpenDetails={handleOpenHackathonDetails}
          onViewCertificate={setCertificateHackathon}
          onRunCommand={handleNavClick}
        />

        {/* Minimal Terminal Footer */}
        <TerminalFooter />
      </main>

      {/* Hackathon Details Modal */}
      <HackathonDetailModal
        hackathon={selectedHackathon}
        onClose={handleCloseHackathonDetails}
        onViewCertificate={setCertificateHackathon}
      />

      {/* Full-Size Certificate Viewer Modal */}
      <CertificateModal
        hackathon={certificateHackathon}
        onClose={() => setCertificateHackathon(null)}
      />
    </div>
  );
}

export default App;
