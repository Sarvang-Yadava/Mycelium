"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  Compass,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  getSpeciesDisplayMeta,
  SPECIES_TRAIT_PROFILES,
  TRAIT_GROUPS,
  type TraitGroupId,
} from "@/data/plantDetective";
import type { ImageInvestigationResult } from "@/app/api/myco/investigate-image/route";
import { TraitGlyph } from "./TraitGlyph";
import { TypewriterText } from "./TypewriterText";

export function PlantDetectiveLab() {
  const router = useRouter();
  const [selected, setSelected] = useState<Partial<Record<TraitGroupId, string>>>({});
  const [activeTraitInfo, setActiveTraitInfo] = useState<{
    label: string;
    meaning: string;
    example: string;
  } | null>(null);

  // Real Phase 2 Image-Assisted Investigation
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imgLoading, setImgLoading] = useState(false);
  const [imgError, setImgError] = useState<string | null>(null);
  const [imgResult, setImgResult] = useState<ImageInvestigationResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const toggleTrait = (
    groupId: TraitGroupId,
    optionId: string,
    info: { label: string; meaning: string; example: string }
  ) => {
    setActiveTraitInfo(info);
    setSelected((prev) => {
      if (prev[groupId] === optionId) {
        const next = { ...prev };
        delete next[groupId];
        return next;
      }
      return { ...prev, [groupId]: optionId };
    });
  };

  const selectedEntries = Object.entries(selected) as Array<[TraitGroupId, string]>;

  const candidates = useMemo(() => {
    return SPECIES_TRAIT_PROFILES.map((profile) => {
      const meta = getSpeciesDisplayMeta(profile.topicId);
      if (!meta) return null;
      let matched = 0;
      const matchedLabels: string[] = [];
      for (const [gId, optId] of selectedEntries) {
        if (profile.traits[gId]?.includes(optId)) {
          matched++;
          const opt = TRAIT_GROUPS.find((g) => g.id === gId)?.options.find(
            (o) => o.id === optId
          );
          if (opt) matchedLabels.push(opt.label);
        }
      }
      return { profile, meta, matched, matchedLabels };
    })
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .sort((a, b) => b.matched - a.matched);
  }, [selectedEntries]);

  const topMatchCount = candidates[0]?.matched ?? 0;
  const strongCandidates =
    selectedEntries.length === 0
      ? candidates
      : candidates.filter((c) => c.matched === topMatchCount && c.matched > 0);
  const insufficientMatch =
    selectedEntries.length > 0 && strongCandidates.length === 0;

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setImgError(null);
    setImgResult(null);
    setPreviewUrl(URL.createObjectURL(file));
    setImgLoading(true);
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch("/api/myco/investigate-image", {
        method: "POST",
        body: form,
      });
      const json = (await res.json()) as ImageInvestigationResult & { error?: string };
      if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
      setImgResult(json);
    } catch (err) {
      setImgError(err instanceof Error ? err.message : "Could not analyze image.");
    } finally {
      setImgLoading(false);
    }
  };

  const openAtlas = (topicId: string) => {
    router.push("/#atlas");
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("mycelium:open-topic", { detail: { topicId } }));
    }, 360);
  };

  const askMycoAbout = (question: string) => {
    window.dispatchEvent(
      new CustomEvent("mycelium:ask-myco", { detail: { question, mode: "investigate" } })
    );
  };

  return (
    <div className="space-y-12">
      {/* Phase 2: Real Image-Assisted Plant Investigation */}
      <section className="space-y-4 border-b border-botanical-sage/20 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#ffd166] uppercase">
              Phase 02 · Multimodal Vision + Kew WCVP Check
            </p>
            <h3 className="mt-1 font-serif text-[clamp(1.65rem,1.3rem+1.1vw,2.25rem)] text-white">
              Photo-Assisted Investigation
            </h3>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void handleFileChange(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={imgLoading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#b8f2b0] px-5 py-2.5 font-sans text-[0.86rem] font-medium text-[#09140e] transition-transform hover:scale-[1.03] disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            <span>{imgLoading ? "Analyzing Photo..." : "Upload Plant Photo"}</span>
          </button>
        </div>

        <p className="max-w-[66ch] font-sans text-[0.94rem] text-botanical-moss/88">
          Powered by server-side Gemini 3.5 Flash Lite vision cross-checked against Kew&apos;s local 1.45M WCVP checklist. Never claims certainty from a single image.
        </p>

        {imgError && (
          <p className="border-l-2 border-[#f2b8a2] pl-3 font-sans text-[0.88rem] text-[#f2b8a2]">
            {imgError}
          </p>
        )}

        {(previewUrl || imgResult) && (
          <div className="grid gap-6 pt-2 md:grid-cols-12">
            {previewUrl && (
              <div className="md:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Uploaded plant photograph for investigation"
                  className="max-h-72 w-full rounded-[18px] object-cover shadow-xl"
                />
              </div>
            )}

            <div className={`space-y-4 ${previewUrl ? "md:col-span-8" : "md:col-span-12"}`}>
              {imgLoading && (
                <div className="flex items-center gap-2 font-serif text-lg italic text-[#b8f2b0]">
                  <Camera className="h-4 w-4 animate-pulse" />
                  <span>Inspecting visible leaf traits &amp; verifying taxonomy against WCVP...</span>
                </div>
              )}

              {imgResult && (
                <div className="space-y-4">
                  <p className="border-l-2 border-[#ffd166] pl-3 font-sans text-[0.84rem] text-[#fae6b1]">
                    {imgResult.safetyNotice}
                  </p>

                  <div>
                    <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#b8f2b0] uppercase">
                      Visual Observations (from photo)
                    </p>
                    <ul className="mt-1.5 space-y-1 font-sans text-[0.9rem] text-white/92">
                      {imgResult.visualObservations.map((obs) => (
                        <li key={obs}>
                          • <TypewriterText text={obs} speedMs={14} step={3} showCursor={false} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[0.66rem] tracking-[0.16em] text-[#ffd166] uppercase">
                      Possible Matches (Uncertain — verify traits)
                    </p>
                    <div className="mt-2 space-y-3">
                      {imgResult.possibleMatches.length === 0 ? (
                        <p className="font-sans text-[0.88rem] text-white/75">
                          No confident candidate plant suggested — try a clearer photo showing leaves, flowers, or stems.
                        </p>
                      ) : (
                        imgResult.possibleMatches.map((m) => (
                          <div key={m.suggestedName} className="bg-white/[0.05] px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-serif text-[1.15rem] italic text-white">
                                {m.suggestedName}
                              </span>
                              <span className="font-mono text-[0.64rem] text-[#b8f2b0] uppercase">
                                {m.confidence} confidence
                                {m.wcvpVerified ? ` · WCVP ${m.wcvpStatus} (${m.family})` : " · unverified name"}
                              </span>
                            </div>
                            <p className="mt-1 font-sans text-[0.86rem] text-botanical-moss/90">
                              <TypewriterText text={m.reasoning} speedMs={14} step={2} />
                            </p>
                            {m.powoUrl && (
                              <a
                                href={m.powoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1.5 inline-flex items-center gap-1 font-mono text-[0.66rem] text-[#ffd166] uppercase hover:underline"
                              >
                                <span>Kew POWO Record</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[0.64rem] tracking-[0.14em] text-[#9ee0a3] uppercase">
                        Confirmed WCVP Info
                      </p>
                      <ul className="mt-1 space-y-1 font-sans text-[0.82rem] text-white/85">
                        {imgResult.confirmedInfo.map((ci) => (
                          <li key={ci}>• {ci}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[0.64rem] tracking-[0.14em] text-[#f2cf66] uppercase">
                        Missing Information Needed
                      </p>
                      <ul className="mt-1 space-y-1 font-sans text-[0.82rem] text-white/85">
                        {imgResult.missingInfo.map((mi) => (
                          <li key={mi}>• {mi}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Phase 1: Visual Trait-Based Plant Detective */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#b8f2b0] uppercase">
                Phase 01 · Observable Characteristics
              </p>
              <h3 className="mt-1 font-serif text-[clamp(1.65rem,1.3rem+1.1vw,2.25rem)] text-white">
                Select Visible Plant Traits
              </h3>
            </div>
            {selectedEntries.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelected({});
                  setActiveTraitInfo(null);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.7rem] text-[#b8f2b0] uppercase hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset ({selectedEntries.length})</span>
              </button>
            )}
          </div>

          {activeTraitInfo && (
            <div className="border-l-2 border-[#b8f2b0] bg-white/[0.04] px-4 py-3">
              <p className="font-serif text-[1.1rem] text-[#ccf7c6]">
                {activeTraitInfo.label}
              </p>
              <p className="mt-0.5 font-sans text-[0.88rem] text-white/88">
                <TypewriterText key={activeTraitInfo.label} text={activeTraitInfo.meaning} speedMs={14} step={2} />
              </p>
              <p className="mt-1 font-mono text-[0.68rem] text-botanical-sage uppercase">
                Example: {activeTraitInfo.example}
              </p>
            </div>
          )}

          <div className="space-y-7">
            {TRAIT_GROUPS.map((group) => (
              <div key={group.id} className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-botanical-sage/18 pb-1.5">
                  <span className="font-serif text-[1.18rem] text-white">{group.label}</span>
                  <span className="font-sans text-[0.78rem] text-botanical-sage">{group.shortHint}</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.options.map((opt) => {
                    const active = selected[group.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          toggleTrait(group.id, opt.id, {
                            label: opt.label,
                            meaning: opt.meaning,
                            example: opt.example,
                          })
                        }
                        className={`flex cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2 text-left transition-all ${
                          active
                            ? "bg-[#b8f2b0] text-[#09140e]"
                            : "bg-white/[0.05] text-white/92 hover:bg-white/[0.11]"
                        }`}
                      >
                        <TraitGlyph glyph={opt.glyph} active={active} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-sans text-[0.9rem] font-medium">
                              {opt.label}
                            </span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                          </div>
                          <p
                            className={`line-clamp-1 font-sans text-[0.72rem] ${
                              active ? "text-[#142a1d]" : "text-white/60"
                            }`}
                          >
                            {opt.example}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Live Candidate Species Panel */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex items-baseline justify-between gap-2 border-b border-botanical-sage/20 pb-2">
            <p className="font-mono text-[0.7rem] tracking-[0.18em] text-[#ffd166] uppercase">
              Candidate Species ({selectedEntries.length === 0 ? candidates.length : strongCandidates.length})
            </p>
            <span className="font-sans text-[0.76rem] text-botanical-sage">
              {selectedEntries.length} trait(s) selected
            </span>
          </div>

          {insufficientMatch ? (
            <div className="bg-white/[0.04] p-5">
              <p className="font-serif text-[1.15rem] text-[#f7e7ba]">
                No indexed specimen matches that exact combination.
              </p>
              <p className="mt-1.5 font-sans text-[0.88rem] text-white/75">
                More characteristics or a photograph are needed — MYCELIUM never fabricates species matches. Remove a conflicting trait or upload a photo above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {strongCandidates.map(({ profile, meta, matched, matchedLabels }) => (
                <article
                  key={profile.topicId}
                  className="space-y-2.5 bg-white/[0.045] p-4 transition-colors hover:bg-white/[0.08]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-[1.28rem] leading-tight text-white">
                        {meta.title}
                      </p>
                      <p className="font-serif text-[0.95rem] italic text-[#b8f2b0]">
                        {meta.speciesMeta?.scientificName}
                      </p>
                    </div>
                    {selectedEntries.length > 0 && (
                      <span className="shrink-0 font-mono text-[0.66rem] text-[#ffd166] uppercase">
                        {matched}/{selectedEntries.length} match
                      </span>
                    )}
                  </div>

                  <p className="font-sans text-[0.86rem] leading-relaxed text-botanical-moss/90">
                    {profile.visualNote}
                  </p>

                  {matchedLabels.length > 0 && (
                    <p className="font-mono text-[0.64rem] text-[#9ee0a3] uppercase">
                      Matched: {matchedLabels.join(" · ")}
                    </p>
                  )}

                  <p className="border-l-2 border-botanical-sage/45 pl-2.5 font-sans text-[0.8rem] italic text-white/75">
                    Clue: {profile.diagnosticClue}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => openAtlas(profile.topicId)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.68rem] text-[#b8f2b0] uppercase hover:underline"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Open Atlas Entry</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        askMycoAbout(
                          `Why does ${meta.speciesMeta?.scientificName ?? meta.title} have these observable features?`
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.68rem] text-[#ffd166] uppercase hover:underline"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Investigate w/ Myco</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
