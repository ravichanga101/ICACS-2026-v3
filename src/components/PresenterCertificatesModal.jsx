"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { X, Search, Download, Award, Receipt } from "lucide-react";
import presenterCertificates from "../data/presenterCertificates.json";

const ICONS = { Award, Receipt };

export default function PresenterCertificatesModal({
  certificates = presenterCertificates,
  role = "Presenter",
  triggerClassName = "animate-glow-pulse inline-flex items-center gap-2 bg-[#fd7e14] hover:bg-orange-600 text-white font-medium py-2 px-5 md:px-6 rounded-md transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 text-sm md:text-base",
  triggerLabel = `${role} Certificates`,
  badge = null,
  iconName = "Award",
  itemLabel = "Certificate",
  modalTitle = `${role} Certificates - ICACS 2026`,
  modalSubtitle = "Find your name below and download your certificate",
}) {
  const Icon = ICONS[iconName] || Award;
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");

  const closeModal = useCallback(() => setIsOpen(false), []);

  // Portals require a browser document, so only render the popup after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key and lock body scroll while the popup is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  // Reset the search when the popup is closed
  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  const filteredPresenters = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return certificates;
    return certificates.filter((presenter) =>
      presenter.name.toLowerCase().includes(normalizedQuery)
    );
  }, [query, certificates]);

  return (
    <>
      {/* Trigger button */}
      <span className="relative inline-flex">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={triggerClassName}
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20">
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          {triggerLabel}
        </button>
        {badge && (
          <span className="absolute -top-2.5 -right-2.5 flex h-5 min-w-[2.75rem] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md ring-2 ring-white animate-bounce">
            {badge}
          </span>
        )}
      </span>

      {/* Full-screen popup, portaled to <body> so it is never affected by
          transformed ancestors (e.g. the Hero section's parallax effect),
          which would otherwise break `position: fixed` sizing. */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6 animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificates-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="bg-white w-full h-full sm:h-[90vh] sm:max-w-5xl sm:rounded-2xl sm:shadow-2xl flex flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 bg-gradient-to-r from-[#1869b4] to-[#0d3e6b]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="hidden sm:flex flex-shrink-0 items-center justify-center w-10 h-10 rounded-full bg-white/15">
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="certificates-title"
                      className="text-sm sm:text-xl font-bold text-white leading-tight truncate"
                    >
                      {modalTitle}
                    </h2>
                    <p className="hidden sm:block text-xs text-white/70 mt-0.5">
                      {modalSubtitle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                  <span className="hidden sm:inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white whitespace-nowrap">
                    {certificates.length} {role}s
                  </span>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close popup"
                    title="Close (Esc)"
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <X size={24} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Search bar */}
              <div className="px-4 sm:px-6 py-3 border-b border-gray-200 bg-gray-50">
                <div className="relative max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Search by ${role.toLowerCase()} name...`}
                    aria-label={`Search by ${role.toLowerCase()} name`}
                    className="w-full pl-10 pr-9 py-2.5 text-sm border border-gray-300 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-[#1869b4] focus:border-transparent transition-shadow"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Scrollable list body */}
              <div className="overflow-auto flex-1 bg-gray-50 md:bg-white">
                {filteredPresenters.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-3">
                      <Search className="w-5 h-5 text-gray-400" />
                    </span>
                    <p className="text-gray-500">
                      No {role.toLowerCase()} found matching &ldquo;{query}&rdquo;.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Mobile: card list */}
                    <ul className="md:hidden p-3 space-y-3">
                      {filteredPresenters.map((presenter) => (
                        <li
                          key={presenter.id}
                          className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 flex items-center justify-between gap-3 transition-shadow hover:shadow-md"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 text-xs font-semibold text-white bg-[#1869b4] rounded-full">
                              {presenter.id}
                            </span>
                            <h3 className="text-sm font-semibold text-gray-900 truncate">
                              {presenter.name}
                            </h3>
                          </div>
                          <a
                            href={encodeURI(presenter.file)}
                            download
                            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fd7e14] hover:bg-orange-600 text-white text-xs font-medium rounded-md transition-colors shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                        </li>
                      ))}
                    </ul>

                    {/* Tablet/desktop: table */}
                    <table className="hidden md:table min-w-full border-collapse text-sm">
                      <thead className="sticky top-0 bg-gray-100 z-10">
                        <tr>
                          <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap">
                            Sr. No.
                          </th>
                          <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-200 min-w-[280px]">
                            {role} Name
                          </th>
                          <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap">
                            {itemLabel}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPresenters.map((presenter) => (
                          <tr
                            key={presenter.id}
                            className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors"
                          >
                            <td className="px-3 sm:px-4 py-3 border-b border-gray-100 text-gray-700">
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                                {presenter.id}
                              </span>
                            </td>
                            <td className="px-3 sm:px-4 py-3 border-b border-gray-100 text-gray-800">
                              {presenter.name}
                            </td>
                            <td className="px-3 sm:px-4 py-3 border-b border-gray-100">
                              <a
                                href={encodeURI(presenter.file)}
                                download
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#fd7e14] hover:bg-orange-600 text-white text-xs font-medium rounded-md transition-colors shadow-sm"
                              >
                                <Download className="w-3.5 h-3.5" />
                                Download
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 sm:px-6 py-3 border-t border-gray-200 bg-gray-50 text-xs sm:text-sm text-gray-600 flex items-center justify-between flex-wrap gap-2">
                <span>
                  Showing {filteredPresenters.length} of{" "}
                  {certificates.length} {role.toLowerCase()}s
                </span>
                <span className="hidden sm:inline">
                  Press{" "}
                  <kbd className="px-1.5 py-0.5 bg-gray-200 rounded border border-gray-300 font-semibold">
                    Esc
                  </kbd>{" "}
                  or click the close button to exit
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
