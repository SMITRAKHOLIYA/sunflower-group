"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Building2,
  Wallet,
} from "lucide-react";
import { AHMEDABAD_LOCALITIES, MOCK_PROPERTIES } from "@/data/mockData";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { useImmersive } from "@/components/shared/ImmersiveContext";
import { useFinePointerMotion } from "@/components/shared/MotionPrimitives";
import { MOTION } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const MODE_TABS = [
  { id: "sale", label: "Buy Homes" },
  { id: "commercial", label: "Commercial" },
  { id: "rent", label: "Ready / Lease" },
  { id: "sell", label: "Land / JV" },
] as const;

const BUDGET_OPTIONS = [
  { id: "all", label: "All Price Bands" },
  { id: "2cr-5cr", label: "₹2 Cr – ₹5 Cr" },
  { id: "5cr-plus", label: "₹5 Cr & Above" },
  { id: "lease", label: "Leasehold Spaces" },
] as const;

const LAND_JV_TYPES = [
  "Residential Redevelopment Plot",
  "Bungalow / Villa Land Parcel",
  "Commercial Highway Frontage Plot",
  "Township / Mixed-Use Land",
  "Joint Development Partnership",
];

export function FloatingPropertySearch() {
  const router = useRouter();
  const { effectsDisabled } = useImmersive();
  const fineMotion = useFinePointerMotion();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<"sale" | "rent" | "commercial" | "sell">("sale");
  const [locality, setLocality] = useState("all");
  const [budget, setBudget] = useState("all");
  const [query, setQuery] = useState("");
  const [sellerType, setSellerType] = useState(LAND_JV_TYPES[0]);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  // Global Cmd/Ctrl+K shortcut for instant portfolio finder
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) {
          closeModal();
        } else {
          openModal();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const previewMatchCount = useMemo(() => {
    if (mode === "sell") return 0;
    return MOCK_PROPERTIES.filter((p) => {
      if (p.purpose !== mode) return false;
      if (locality !== "all" && p.locality !== locality) return false;
      if (budget !== "all" && p.budgetBucket !== budget) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    }).length;
  }, [mode, locality, budget, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeModal();

    if (mode === "sell") {
      const params = new URLSearchParams();
      params.set("interest", "Land / Joint Development");
      if (locality !== "all") params.set("locality", locality);
      params.set("propertyType", sellerType);
      router.push(`/contact?${params.toString()}`);
      return;
    }

    const params = new URLSearchParams();
    params.set("purpose", mode);
    if (locality !== "all") params.set("locality", locality);
    if (budget !== "all") params.set("budget", budget);
    if (query.trim()) params.set("q", query.trim());
    router.push(`/properties?${params.toString()}`);
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-white/14 bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder:text-white/40 transition-colors focus:border-white/55 focus:bg-white/[0.07] focus:outline-none";

  return (
    <>
      {/* Fixed Bottom-Right Architectural Search Concierge Trigger */}
      <div className="group fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
        {!effectsDisabled && (
          <motion.span
            aria-hidden="true"
            animate={{
              scale: [1, 1.35, 1.35],
              opacity: [0.42, 0, 0],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 rounded-full border border-brand-orange/70"
          />
        )}

        <motion.button
          type="button"
          onClick={openModal}
          data-cursor="open"
          data-cursor-label="Finder"
          aria-label="Search properties or request valuation (Shortcut Command K)"
          aria-haspopup="dialog"
          whileHover={fineMotion ? { scale: 1.04 } : undefined}
          whileTap={!effectsDisabled ? { scale: 0.96 } : undefined}
          className="group relative inline-flex h-13 items-center gap-2.5 rounded-full border border-white/35 bg-obsidian/95 px-4 text-white shadow-[0_18px_42px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-white hover:text-obsidian hover:shadow-[0_18px_44px_-8px_rgba(255,255,255,0.28)] focus-visible:border-white focus-visible:bg-white focus-visible:text-obsidian sm:h-14"
        >
          <Search
            className="h-4.5 w-4.5 text-brand-orange transition-colors group-hover:text-obsidian group-focus-visible:text-obsidian"
            aria-hidden="true"
          />
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] sm:inline">
            Finder
          </span>
          <kbd className="hidden rounded-[2px] border border-white/20 bg-white/8 px-1.5 py-0.5 text-[9px] font-medium text-white/75 transition-colors group-hover:border-obsidian/20 group-hover:bg-obsidian/10 group-hover:text-obsidian group-focus-visible:border-obsidian/20 group-focus-visible:bg-obsidian/10 group-focus-visible:text-obsidian lg:inline-block">
            ⌘K
          </kbd>
        </motion.button>
      </div>

      {/* Native Accessible Modal Dialog */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="floating-search-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-white/14 bg-[#0A0A0C] p-0 text-white shadow-[0_32px_90px_-16px_rgba(0,0,0,0.92)] backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="relative max-h-[88dvh] overflow-y-auto p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="icon" size="xs" tone="light" decorative />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
                  SUNFLORA GROUP
                </p>
                <h1
                  id="floating-search-title"
                  className="font-editorial text-2xl font-medium tracking-tight text-white"
                >
                  Find a Development
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Close property search"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-white/40 hover:bg-white hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Segmented Mode Tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Property objective"
              className="inline-flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1"
            >
              {MODE_TABS.map((tab) => {
                const isActive = mode === tab.id;
                const isSellTab = tab.id === "sell";
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setMode(tab.id)}
                    className={cn(
                      "relative inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-medium tracking-wide transition-colors",
                      isActive
                        ? "text-obsidian font-semibold"
                        : "text-white/65 hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={effectsDisabled ? undefined : "finder-active-tab"}
                        transition={{ duration: 0.22, ease: MOTION.ease }}
                        className={cn(
                          "absolute inset-0 rounded-full",
                          isSellTab ? "bg-brand-orange" : "bg-white"
                        )}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {mode !== "sell" && (
              <span className="tabular-nums rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/65">
                {previewMatchCount} {previewMatchCount === 1 ? "match" : "matches"}
              </span>
            )}
          </div>

          {/* Search / Valuation Form */}
          <search className="mt-5">
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === "sell" ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-seller-type"
                      className="mb-1.5 block text-[11px] font-medium text-white/60"
                    >
                      Partnership Format
                    </label>
                    <div className="relative">
                      <Building2
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                        aria-hidden="true"
                      />
                      <select
                        id="modal-seller-type"
                        value={sellerType}
                        onChange={(e) => setSellerType(e.target.value)}
                        className={cn(
                          inputClass,
                          "appearance-none pr-9 [&>option]:bg-[#111114]"
                        )}
                      >
                        {LAND_JV_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-seller-locality"
                      className="mb-1.5 block text-[11px] font-medium text-white/60"
                    >
                      Corridor / Locality
                    </label>
                    <div className="relative">
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                        aria-hidden="true"
                      />
                      <select
                        id="modal-seller-locality"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className={cn(
                          inputClass,
                          "appearance-none pr-9 [&>option]:bg-[#111114]"
                        )}
                      >
                        <option value="all">Select Corridor / Locality</option>
                        {AHMEDABAD_LOCALITIES.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative">
                    <label htmlFor="modal-search-query" className="sr-only">
                      Search residence, landmark, or configuration
                    </label>
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                      aria-hidden="true"
                    />
                    <input
                      ref={inputRef}
                      id="modal-search-query"
                      type="search"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search penthouse, courtyard villa, Grade-A office..."
                      className={inputClass}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="relative">
                      <label htmlFor="modal-search-locality" className="sr-only">
                        Ahmedabad Locality
                      </label>
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                        aria-hidden="true"
                      />
                      <select
                        id="modal-search-locality"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className={cn(
                          inputClass,
                          "appearance-none pr-9 [&>option]:bg-[#111114]"
                        )}
                      >
                        <option value="all">All Prime Corridors</option>
                        {AHMEDABAD_LOCALITIES.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative">
                      <label htmlFor="modal-search-budget" className="sr-only">
                        Budget Tier
                      </label>
                      <Wallet
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                        aria-hidden="true"
                      />
                      <select
                        id="modal-search-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className={cn(
                          inputClass,
                          "appearance-none pr-9 [&>option]:bg-[#111114]"
                        )}
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {mode === "sell" ? (
                  <>
                    <span>Submit Land / JV Proposal</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explore Developments</span>
                  </>
                )}
              </button>
            </form>
          </search>

          {/* Subtle Corridor Quick Links */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/55">
            <span className="text-[11px] font-medium text-white/45">Quick links:</span>
            {AHMEDABAD_LOCALITIES.slice(0, 4).map((loc) => (
              <Link
                key={loc.id}
                href={`/properties?locality=${encodeURIComponent(loc.name)}`}
                onClick={closeModal}
                className="inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white"
              >
                <span>{loc.name.replace(" Road", "").replace(" (SBR)", "")}</span>
                <ArrowRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
