"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import AcceptedPapersModal from "./AcceptedPapersModal";
import PresenterCertificatesModal from "./PresenterCertificatesModal";
import participantCertificates from "../data/participantCertificates.json";
import registrationReceipts from "../data/registrationReceipts.json";

const submissionPortalUrl = "https://cmt3.research.microsoft.com/SICACS2026";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative bg-cover bg-center h-[88vh] overflow-hidden"
      style={{
        backgroundImage: "url('/assets/img/banner-bg.webp')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Parallax overlay that moves at a different rate than scroll */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      ></div>

      {/* Main content container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative h-full flex items-center justify-center">
        <div
          className="mx-auto text-center max-w-4xl"
          style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
        >
          <div className="bg-white/80 backdrop-blur-sm py-6 md:py-8 px-4 md:px-6 rounded-lg shadow-2xl border border-white/20 transition-all duration-500 hover:shadow-blue-500/10 animate-fadeIn">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1869b4] leading-tight transition-all duration-300">
              <span className="block mb-2 animate-slideUp">ICACS 2026</span>
              <span className="block text-xl md:text-2xl lg:text-3xl text-gray-800 animate-slideUp animation-delay-100">
                2<sup className="text-xs md:text-sm">nd</sup> International
                Conference on
              </span>
              <span className="block mt-2 text-[#fd7e14] animate-slideUp animation-delay-200">
                Artificial Intelligence, Communication Technologies & Smart
                Cities (Hybrid)
              </span>
            </h1>

            <p className="text-lg md:text-xl font-semibold mt-4 text-gray-800 animate-slideUp animation-delay-300">
              November 20, 2026 | CHARUSAT, India
            </p>

            <p className="mt-4 text-gray-700 text-base animate-fadeIn animation-delay-400">
              Bringing together researchers, practitioners, and industry experts
              to discuss the latest advancements in engineering and technology
              domains across multiple disciplines.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 md:gap-4 justify-center animate-fadeIn animation-delay-500">
              {/* <a
                href={submissionPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1869b4] hover:bg-[#145a96] text-white font-medium py-2 px-5 md:px-6 rounded-md transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 text-sm md:text-base"
              >
                Submit Paper
              </a> */}
              {/* <AcceptedPapersModal /> */}
              <PresenterCertificatesModal
                badge="New"
                triggerClassName="animate-glow-pulse group inline-flex items-center gap-2 bg-gradient-to-r from-[#1869b4] to-[#0d3e6b] hover:from-[#145a96] hover:to-[#0a3156] text-white font-semibold py-2.5 px-5 md:px-6 rounded-full shadow-lg hover:shadow-2xl ring-2 ring-white/40 hover:ring-white/70 transition-all duration-300 hover:-translate-y-1 text-sm md:text-base"
              />
              <PresenterCertificatesModal
                badge="New"
                certificates={participantCertificates}
                role="Participant"
                triggerLabel="Participation Certificates"
                triggerClassName="animate-glow-pulse group inline-flex items-center gap-2 bg-gradient-to-r from-[#1869b4] to-[#0d3e6b] hover:from-[#145a96] hover:to-[#0a3156] text-white font-semibold py-2.5 px-5 md:px-6 rounded-full shadow-lg hover:shadow-2xl ring-2 ring-white/40 hover:ring-white/70 transition-all duration-300 hover:-translate-y-1 text-sm md:text-base"
              />
              <PresenterCertificatesModal
                badge="New"
                certificates={registrationReceipts}
                role="Registration"
                iconName="Receipt"
                itemLabel="Receipt"
                triggerLabel="Registration Payment Receipts"
                modalTitle="Registration Payment Receipts - ICACS 2026"
                modalSubtitle="Find your name or paper ID below and download your registration payment receipt"
                triggerClassName="animate-glow-pulse group inline-flex items-center gap-2 bg-gradient-to-r from-[#1869b4] to-[#0d3e6b] hover:from-[#145a96] hover:to-[#0a3156] text-white font-semibold py-2.5 px-5 md:px-6 rounded-full shadow-lg hover:shadow-2xl ring-2 ring-white/40 hover:ring-white/70 transition-all duration-300 hover:-translate-y-1 text-sm md:text-base"
              />
              {/* <Link
                href="/schedules"
                className="bg-[#1869b4] hover:bg-[#145a96] inline-flex items-center gap-2 px-5 py-2 font-medium text-white text-sm shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:px-6 md:text-base rounded-md"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Schedules
              </Link> */}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200/70 animate-fadeIn animation-delay-500">
              <div className="flex items-center justify-center gap-4">
                <img
                  src="/assets/img/logos/gujcos_logo.jpeg"
                  alt="GUJCOST Logo"
                  className="h-10 md:h-12 w-auto object-contain rounded bg-white/60 p-1"
                />
                <img
                  src="/assets/img/logos/dst_logo.jpeg"
                  alt="DST Logo"
                  className="h-10 md:h-12 w-auto object-contain rounded bg-white/60 p-1"
                />
                <img
                  src="/assets/img/springer_logo.jpg"
                  alt="Springer Logo"
                  className="h-10 md:h-12 w-auto object-contain rounded bg-white/60 p-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
