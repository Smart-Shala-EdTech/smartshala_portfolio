"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Images,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { MarketingCard } from "@/components/common/MarketingCard";
import { featuredProjects, type ProjectGalleryItem } from "@/data/marketing";
import { cn } from "@/lib/utils";

function formatIndex(index: number, total: number) {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function ProjectVisual({
  item,
  sizes,
  fit = "cover",
  className,
}: {
  item: ProjectGalleryItem;
  sizes: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const positionClass =
    item.orientation === "portrait" ? "object-center" : "object-top";

  return (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      unoptimized
      sizes={sizes}
      className={cn(
        fit === "contain"
          ? "object-contain p-1.5"
          : cn("object-cover", positionClass),
        className,
      )}
    />
  );
}

function ProjectGallery({
  gallery,
  subtitle,
  activeSlideIndex,
  onSelectSlide,
}: {
  gallery: ProjectGalleryItem[];
  subtitle?: string;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
}) {
  const currentSlide = gallery[activeSlideIndex] ?? gallery[0];
  if (!currentSlide) return null;

  const isPortrait = currentSlide.orientation === "portrait";

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-primary">
            Project Screens &amp; Showcase
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-secondary">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold tracking-wider text-secondary">
            {formatIndex(activeSlideIndex, gallery.length)}
          </span>
          <button
            type="button"
            onClick={() => onSelectSlide((activeSlideIndex - 1 + gallery.length) % gallery.length)}
            className="grid size-8 place-items-center rounded-full border border-border bg-surface text-secondary transition hover:border-brand-primary hover:text-brand-primary"
            aria-label="Previous project screenshot"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectSlide((activeSlideIndex + 1) % gallery.length)}
            className="grid size-8 place-items-center rounded-full border border-border bg-surface text-secondary transition hover:border-brand-primary hover:text-brand-primary"
            aria-label="Next project screenshot"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Preview Frame */}
      <div className="overflow-hidden rounded-xl border border-border bg-bg shadow-card">
        <div className="flex items-center justify-between border-b border-dashed border-border bg-surface px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
          <p className="truncate px-3 text-xs font-semibold text-primary">
            {currentSlide.title}
          </p>
          <span className="font-mono text-[11px] text-secondary">
            0{activeSlideIndex + 1}
          </span>
        </div>

        {isPortrait ? (
          <div className="grid items-center gap-6 bg-[radial-gradient(circle_at_24%_30%,rgba(168,197,160,0.3),transparent_52%),linear-gradient(135deg,rgba(45,122,79,0.08),rgba(224,123,57,0.05))] px-6 py-6 md:aspect-[19/10] md:grid-cols-[auto_1fr] md:gap-10 md:px-10">
            <div className="relative mx-auto aspect-[9/19.5] h-[320px] overflow-hidden rounded-2xl border-2 border-primary/80 bg-primary shadow-card md:h-[380px]">
              <ProjectVisual
                item={currentSlide}
                sizes="220px"
                fit="cover"
              />
            </div>
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-surface/90 px-3 py-1 text-xs font-semibold text-brand-primary">
                <Smartphone size={13} aria-hidden="true" />
                Mobile App · Screen {formatIndex(activeSlideIndex, gallery.length)}
              </span>
              <div>
                <h4 className="font-display text-2xl font-bold text-primary">
                  {currentSlide.title}
                </h4>
                <p className="mt-2 max-w-md text-sm leading-6 text-secondary">
                  {currentSlide.caption}
                </p>
              </div>
              {currentSlide.highlights && currentSlide.highlights.length > 0 && (
                <ul className="space-y-2 border-t border-dashed border-border pt-4">
                  {currentSlide.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm font-medium text-primary"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : (
          <div className="relative aspect-[19/10] w-full bg-bg">
            <ProjectVisual
              item={currentSlide}
              sizes="(max-width: 768px) 100vw, 900px"
              fit="cover"
            />
          </div>
        )}

        <div className="border-t border-dashed border-border bg-surface px-4 py-3">
          <p className="text-xs leading-5 text-secondary">{currentSlide.caption}</p>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div
        className={cn(
          "mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3",
          gallery.length <= 4 ? "lg:grid-cols-4" : "lg:grid-cols-6",
        )}
      >
        {gallery.map((item, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => onSelectSlide(idx)}
              className={cn(
                "group/thumb overflow-hidden rounded-lg border text-left transition",
                isActive
                  ? "border-brand-primary ring-2 ring-brand-primary/20 bg-surface"
                  : "border-border bg-bg/70 hover:border-brand-soft",
              )}
              aria-label={`View screenshot ${idx + 1}: ${item.title}`}
              aria-pressed={isActive}
            >
              <div className="relative aspect-[19/10] w-full overflow-hidden bg-bg">
                <ProjectVisual
                  item={item}
                  sizes="160px"
                  className="transition duration-150 group-hover/thumb:scale-[1.03]"
                />
              </div>
              <p className="truncate px-2 py-1.5 text-[11px] font-medium text-primary">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeProject = featuredProjects[activeProjectIndex] ?? featuredProjects[0];
  const totalProjects = featuredProjects.length;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function selectProject(index: number) {
    setActiveProjectIndex(index);
    setActiveSlideIndex(0);
  }

  function openProjectModal(slideIndex = 0) {
    setActiveSlideIndex(slideIndex);
    setOpen(true);
  }

  const hasGallery = Boolean(activeProject.gallery && activeProject.gallery.length > 0);
  const leadVisual = activeProject.gallery?.[0];

  return (
    <section id="featured-projects" className="section-band scroll-mt-24">
      <div className="container-grid">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold text-brand-secondary">Featured work</p>
            <h2 className="font-display text-[length:var(--text-h2)] font-semibold leading-tight">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-secondary">
              Real-world solutions built for businesses, organizations, and growing enterprises.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-xs font-semibold tracking-wider text-secondary">
              {formatIndex(activeProjectIndex, totalProjects)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectProject((activeProjectIndex - 1 + totalProjects) % totalProjects)}
                className="grid size-9 place-items-center rounded-full border border-border bg-surface text-secondary transition hover:border-brand-primary hover:text-brand-primary"
                aria-label="Previous project"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectProject((activeProjectIndex + 1) % totalProjects)}
                className="grid size-9 place-items-center rounded-full border border-border bg-surface text-secondary transition hover:border-brand-primary hover:text-brand-primary"
                aria-label="Next project"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Switcher Tabs */}
        <div
          className="mx-auto mb-6 flex max-w-6xl flex-wrap gap-2"
          role="tablist"
          aria-label="Select featured project"
        >
          {featuredProjects.map((project, index) => {
            const isActive = index === activeProjectIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectProject(index)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition",
                  isActive
                    ? "border-brand-primary bg-brand-primary text-surface shadow-sm"
                    : "border-border bg-surface text-secondary hover:border-brand-soft hover:text-primary",
                )}
              >
                <span className="font-mono text-[11px] opacity-80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{project.name}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Project Card */}
        <div className="mx-auto max-w-6xl">
          <MarketingCard className="group overflow-hidden p-0">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              {/* Left Panel */}
              <div className="relative min-h-[380px] overflow-hidden border-b border-dashed border-border bg-surface p-6 text-primary lg:border-b-0 lg:border-r md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(168,197,160,0.34),transparent_35%),linear-gradient(135deg,rgba(45,122,79,0.14),rgba(224,123,57,0.08))]" />
                <div className="relative flex h-full flex-col justify-between gap-6">
                  <div>
                    <Badge color="culture" className="w-fit bg-surface/95">
                      {activeProject.category}
                    </Badge>
                    <p className="mt-5 text-sm font-semibold text-brand-primary">
                      {activeProject.tagline}
                    </p>
                    <h3 className="mt-1.5 max-w-md font-display text-3xl font-bold leading-tight md:text-4xl">
                      {activeProject.name}
                    </h3>
                  </div>

                  {hasGallery && leadVisual && (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => openProjectModal(0)}
                        className="group/preview relative block w-full overflow-hidden rounded-xl border border-border bg-bg text-left shadow-card transition hover:border-brand-primary"
                        aria-label={`Open ${activeProject.name} screenshot gallery`}
                      >
                        {leadVisual.orientation === "portrait" ? (
                          <div className="grid aspect-[19/10] w-full grid-cols-[auto_1fr] items-center gap-4 bg-[radial-gradient(circle_at_24%_30%,rgba(168,197,160,0.3),transparent_55%),linear-gradient(135deg,rgba(45,122,79,0.08),rgba(224,123,57,0.05))] px-4 py-3">
                            <div className="relative aspect-[9/19.5] h-full max-h-[200px] overflow-hidden rounded-xl border-2 border-primary/80 bg-primary shadow-card">
                              <ProjectVisual
                                item={leadVisual}
                                sizes="140px"
                                fit="cover"
                                className="transition duration-200 group-hover/preview:scale-[1.02]"
                              />
                            </div>
                            <div className="min-w-0 space-y-2">
                              <span className="inline-flex items-center gap-1 rounded-full border border-brand-primary/25 bg-surface/90 px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary">
                                <Smartphone size={11} aria-hidden="true" />
                                Mobile &amp; Admin Suite
                              </span>
                              <p className="font-display text-base font-bold leading-snug text-primary">
                                {leadVisual.title}
                              </p>
                              <p className="line-clamp-2 text-xs leading-4 text-secondary">
                                {leadVisual.caption}
                              </p>
                              {leadVisual.highlights && leadVisual.highlights.length > 0 && (
                                <ul className="hidden space-y-1 pt-1 sm:block">
                                  {leadVisual.highlights.slice(0, 2).map((point) => (
                                    <li
                                      key={point}
                                      className="flex items-center gap-1.5 text-[11px] font-medium text-primary"
                                    >
                                      <CheckCircle2
                                        size={12}
                                        className="shrink-0 text-brand-primary"
                                        aria-hidden="true"
                                      />
                                      <span className="truncate">{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="relative aspect-[19/10] w-full">
                            <ProjectVisual
                              item={leadVisual}
                              sizes="(max-width: 1024px) 100vw, 520px"
                              fit="cover"
                              className="transition duration-200 group-hover/preview:scale-[1.02]"
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between border-t border-dashed border-border bg-surface/95 px-3 py-2">
                          <span className="text-xs font-semibold text-primary">
                            {leadVisual.title}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-primary">
                            <Images size={13} aria-hidden="true" />
                            {activeProject.gallery?.length} screens
                          </span>
                        </div>
                      </button>

                      <div
                        className={cn(
                          "grid gap-1.5",
                          (activeProject.gallery?.length ?? 0) <= 4 ? "grid-cols-4" : "grid-cols-6",
                        )}
                      >
                        {activeProject.gallery?.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => openProjectModal(idx)}
                            className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-bg transition hover:border-brand-primary"
                            aria-label={`Preview ${item.title}`}
                          >
                            <ProjectVisual
                              item={item}
                              sizes="90px"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-border bg-surface/90 p-3 shadow-card">
                      <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        Client
                      </p>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {activeProject.client}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-surface/90 p-3 shadow-card">
                      <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        Industry
                      </p>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {activeProject.industry}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel */}
              <div className="flex flex-col justify-between p-6 md:p-8 lg:p-10">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.highlights.map((highlight, idx) => (
                      <span
                        key={highlight}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-xs font-semibold",
                          idx === 0 &&
                            "border-brand-primary/20 bg-brand-primary/10 text-brand-primary",
                          idx === 1 &&
                            "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary",
                          idx >= 2 && "border-border bg-bg text-primary",
                        )}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-base leading-7 text-secondary">
                    {activeProject.description}
                  </p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    {activeProject.cardOutcomes.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="rounded-lg border border-dashed border-border bg-bg p-4 transition duration-150 ease-out group-hover:-translate-y-0.5 group-hover:border-brand-soft"
                        >
                          <Icon size={22} className="text-brand-primary" aria-hidden="true" />
                          <p className="mt-3 text-sm font-semibold leading-5 text-primary">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                  <Button type="button" onClick={() => openProjectModal(0)}>
                    View Project <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                  <p className="text-sm text-secondary">{activeProject.ctaCaption}</p>
                </div>
              </div>
            </div>
          </MarketingCard>
        </div>

        {/* Modal */}
        {open && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-primary/64 p-3 backdrop-blur-sm md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-overview-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="relative my-auto flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
              {/* Header */}
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-border bg-surface/95 px-6 py-4 backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-secondary">
                    {activeProject.category}
                  </p>
                  <h2
                    id="project-overview-title"
                    className="mt-0.5 font-display text-xl font-bold text-primary md:text-2xl"
                  >
                    Project Overview — {activeProject.name}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-xs font-semibold text-surface shadow-sm transition hover:bg-brand-primary-hover md:text-sm"
                  >
                    Start a Similar Project <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="grid size-10 place-items-center rounded-lg border border-border text-secondary transition hover:border-brand-primary hover:text-brand-primary"
                    aria-label="Close project details"
                    onClick={() => setOpen(false)}
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 space-y-8 overflow-y-auto p-6 md:p-8">
                {/* Metadata strip */}
                <div className="grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-bg/70 p-4 md:grid-cols-3 md:divide-x md:divide-y-0 md:p-5">
                  <div className="px-3 py-2 first:pl-0 md:py-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      Client
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-primary md:text-lg">
                      {activeProject.client}
                    </p>
                  </div>
                  <div className="px-3 py-2 md:py-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      Industry
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-primary md:text-lg">
                      {activeProject.industry}
                    </p>
                  </div>
                  <div className="col-span-2 px-3 py-2 md:col-span-1 md:py-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      {activeProject.metadataThirdLabel}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-primary md:text-lg">
                      {activeProject.metadataThirdValue}
                    </p>
                  </div>
                </div>

                {/* Comparison */}
                <div>
                  <h3 className="mb-4 font-display text-lg font-semibold text-primary">
                    Problem &amp; Resolution
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Bottleneck */}
                    <div className="rounded-xl border border-brand-secondary/30 bg-[#FCF5EE] p-5 md:p-6">
                      <div className="mb-3 flex items-center gap-2.5 text-brand-secondary">
                        <AlertTriangle size={20} aria-hidden="true" />
                        <h4 className="font-display text-lg font-bold">The Bottleneck</h4>
                      </div>
                      <ul className="space-y-2.5 text-sm leading-6 text-secondary">
                        {activeProject.bottlenecks.map((item) => (
                          <li key={item.title} className="flex items-start gap-2">
                            <span className="font-bold text-brand-secondary">•</span>
                            <span>
                              <strong>{item.title}:</strong> {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* SmartShala Solution */}
                    <div className="rounded-xl border border-brand-primary/30 bg-[#F2F8F4] p-5 md:p-6">
                      <div className="mb-3 flex items-center gap-2.5 text-brand-primary">
                        <Sparkles size={20} aria-hidden="true" />
                        <h4 className="font-display text-lg font-bold">The SmartShala Solution</h4>
                        <Badge className="ml-auto bg-emerald-100 text-emerald-800">
                          {activeProject.solutionBadge}
                        </Badge>
                      </div>
                      <ul className="space-y-2.5 text-sm leading-6 text-secondary">
                        {activeProject.solutions.map((item) => (
                          <li key={item.title} className="flex items-start gap-2">
                            <span className="font-bold text-brand-primary">•</span>
                            <span>
                              <strong>{item.title}:</strong> {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Impact cards */}
                <div>
                  <h3 className="mb-4 font-display text-lg font-semibold text-primary">
                    Impact &amp; Measured Results
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {activeProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border bg-surface p-5 text-center shadow-card md:p-6 md:text-left"
                      >
                        <p
                          className={cn(
                            "font-display text-4xl font-extrabold md:text-5xl",
                            metric.accent === "secondary"
                              ? "text-brand-secondary"
                              : "text-brand-primary",
                          )}
                        >
                          {metric.value}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-primary">{metric.label}</p>
                        <p className="mt-1 text-xs leading-5 text-secondary">{metric.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Gallery (when available) */}
                {activeProject.gallery && activeProject.gallery.length > 0 && (
                  <ProjectGallery
                    gallery={activeProject.gallery}
                    subtitle={activeProject.gallerySubtitle}
                    activeSlideIndex={activeSlideIndex}
                    onSelectSlide={setActiveSlideIndex}
                  />
                )}

                {/* Key Features */}
                <div>
                  <h3 className="mb-4 font-display text-lg font-semibold text-primary">
                    Key Features
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {activeProject.keyFeatures.map((feature) => {
                      const Icon = feature.icon;
                      return (
                        <div
                          key={feature.label}
                          className="rounded-xl border border-border bg-bg/50 p-5 transition duration-150 hover:border-brand-soft hover:bg-surface"
                        >
                          <div className="mb-3 grid size-11 place-items-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                            <Icon size={22} aria-hidden="true" />
                          </div>
                          <h4 className="text-base font-semibold text-primary">{feature.label}</h4>
                          <p className="mt-1.5 text-xs leading-5 text-secondary">
                            {feature.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Services Provided */}
                <div>
                  <h3 className="mb-3 font-display text-lg font-semibold text-primary">
                    Services Provided
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.servicesProvided.map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary"
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col items-center justify-between gap-6 rounded-xl bg-brand-primary p-6 text-surface shadow-card md:flex-row md:p-8">
                <div>
                  <h4 className="font-display text-xl font-bold text-surface md:text-2xl">
                    {activeProject.modalFooter.title}
                  </h4>
                  <p className="mt-1 text-sm text-surface/85">
                    {activeProject.modalFooter.description}
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-surface px-6 py-3 text-sm font-bold text-brand-primary shadow-sm transition hover:bg-bg"
                >
                  Book a 15-Min Discovery Call <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
