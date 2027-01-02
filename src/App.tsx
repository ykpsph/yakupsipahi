import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PULSECHECK_STAGES,
  RITUAL_ROAST_TIERS,
  SKILL_GROUPS,
  PulseCheckStage,
  RitualRoastTier,
} from './data/portfolioData';
import PulseCheckFlowAnimator from './components/PulseCheckFlowAnimator';
import PulseCheckEcsFlowAnimator from './components/PulseCheckEcsFlowAnimator';

type SlideId =
  | 'overview'
  | 'pulsecheck'
  | 'ritual-roast'
  | 'experience'
  | 'skills'
  | 'credentials';

interface SlideMeta {
  id: SlideId;
  label: string;
  shortLabel: string;
}

const SLIDES: SlideMeta[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'pulsecheck', label: 'PulseCheck', shortLabel: 'PulseCheck' },
  { id: 'ritual-roast', label: 'Ritual Roast AWS', shortLabel: 'Ritual Roast' },
  { id: 'experience', label: 'Experience', shortLabel: 'Experience' },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills' },
  { id: 'credentials', label: 'Certifications & Education', shortLabel: 'Certs & Education' },
];

const NAV_ITEMS: { id: SlideId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'pulsecheck', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Certifications & Education' },
];

const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'cloud', label: 'Cloud Platforms' },
  { id: 'infra', label: 'Containers & IaC' },
  { id: 'delivery', label: 'CI/CD & Observability' },
  { id: 'code', label: 'Code & Data' },
] as const;

type SkillFilterId = (typeof SKILL_FILTERS)[number]['id'];

function matchSkillFilter(category: string, filter: SkillFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'cloud') return category === 'AWS Services' || category === 'Huawei Cloud';
  if (filter === 'infra')
    return category === 'Containers & Orchestration' || category === 'Infrastructure as Code & Config';
  if (filter === 'delivery')
    return category === 'CI/CD & GitOps' || category === 'Observability & Monitoring';
  return category === 'Programming, Databases & OS';
}

function PortraitAvatar() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EBF0F7] text-[#1E3A8A] p-4 text-center">
        <span className="font-display text-3xl font-bold tracking-tight">YS</span>
      </div>
    );
  }

  return (
    <img
      src={PROFILE.portraitPath}
      alt="Portrait of Yakup Sipahi, Cloud Engineer and DevOps Engineer"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top scale-[1.03]"
    />
  );
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulseStage, setPulseStage] = useState<PulseCheckStage['id']>('eks');
  const [ritualTier, setRitualTier] = useState<RitualRoastTier['id']>('ec2');
  const [activeExpId, setActiveExpId] = useState<string>('clous');
  const [skillFilter, setSkillFilter] = useState<SkillFilterId>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeSlide = SLIDES[activeIndex];
  const isProjectActive = activeSlide.id === 'pulsecheck' || activeSlide.id === 'ritual-roast';

  const goToIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
    setActiveIndex(clamped);
    setMobileMenuOpen(false);
  };

  const goToSlide = (id: SlideId) => {
    const idx = SLIDES.findIndex((s) => s.id === id);
    if (idx !== -1) goToIndex(idx);
  };

  const goPrev = () => goToIndex(activeIndex - 1);
  const goNext = () => goToIndex(activeIndex + 1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inControl =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.getAttribute('role') === 'tab');

      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        return;
      }
      if (inControl) return;
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const activePulse = PULSECHECK_STAGES.find((s) => s.id === pulseStage) ?? PULSECHECK_STAGES[2];
  const activeRitual = RITUAL_ROAST_TIERS.find((t) => t.id === ritualTier) ?? RITUAL_ROAST_TIERS[0];
  const activeExp = EXPERIENCE.find((e) => e.id === activeExpId) ?? EXPERIENCE[1];
  const visibleSkills = SKILL_GROUPS.filter((g) => matchSkillFilter(g.category, skillFilter));

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#F6F7F9] text-[#0F1419] flex flex-col">
      {/* Top Bar Contract: exactly 3 zones (wordmark — clean single-line nav links — 1 primary CTA) */}
      <header className="shrink-0 z-40 bg-white border-b border-[#DFE3EA]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-15 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => goToSlide('overview')}
            className="font-display text-lg font-bold tracking-tight text-[#0F1419] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#434C59]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === 'pulsecheck' ? isProjectActive : activeSlide.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#1D4ED8] text-[#0F1419] font-semibold'
                      : 'border-transparent hover:text-[#0F1419]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F1419] hover:bg-[#EEF0F4] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#DFE3EA] bg-white px-5 py-3 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === 'pulsecheck' ? isProjectActive : activeSlide.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(item.id)}
                  className={`w-full text-left py-2 text-sm font-medium ${
                    isActive ? 'text-[#1D4ED8] font-semibold' : 'text-[#0F1419]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="mt-2 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
          </nav>
        )}
      </header>

      {/* Main Horizontal Slide Deck Viewport */}
      <main className="relative flex-1 min-h-0 overflow-hidden">
        {/* Desktop Side Arrow Controls */}
        <button
          type="button"
          onClick={goPrev}
          disabled={activeIndex === 0}
          aria-label="Previous section"
          className="hidden xl:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#DFE3EA] text-[#0F1419] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-25 disabled:pointer-events-none transition-colors shadow-xs absolute left-5 top-1/2 -translate-y-1/2 z-30"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={activeIndex === SLIDES.length - 1}
          aria-label="Next section"
          className="hidden xl:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#DFE3EA] text-[#0F1419] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-25 disabled:pointer-events-none transition-colors shadow-xs absolute right-5 top-1/2 -translate-y-1/2 z-30"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Sliding Track */}
        <div
          className="slide-track flex h-full w-full"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {/* SLIDE 0: OVERVIEW */}
          <section
            aria-label="Overview"
            className="w-full h-full shrink-0 overflow-y-auto md:overflow-hidden flex items-center"
          >
            <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-6">
              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-8 sm:gap-12">
                {/* Left Copy */}
                <div className="space-y-5 max-w-2xl">
                  <p className="text-sm font-medium text-[#434C59]">
                    {PROFILE.targetRoles}
                    <span aria-hidden="true" className="mx-2 text-[#9AA3B2]">
                      ·
                    </span>
                    {PROFILE.location}
                  </p>

                  <h1 className="text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#0F1419]">
                    {PROFILE.headline}
                  </h1>

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#434C59] max-w-[58ch]">
                    {PROFILE.subhead}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => goToSlide('pulsecheck')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F1419] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore Projects
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={PROFILE.cvPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0F1419] bg-white border border-[#CFD5DE] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      Preview CV
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Inline contact & social links */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#434C59] pt-2 border-t border-[#DFE3EA]">
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1D4ED8] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1D4ED8] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.links.credly}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1D4ED8] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      Credly <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.links.medium}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1D4ED8] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      Medium <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="hover:text-[#1D4ED8] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap font-medium text-[#0F1419]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                          Email copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          {PROFILE.email}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Refined Portrait Frame */}
                <div className="shrink-0 self-start sm:self-center">
                  <div className="w-44 aspect-[4/5] sm:w-52 lg:w-60 rounded-3xl overflow-hidden bg-white border border-[#D5DCE6] shadow-md shadow-[#0F1419]/8 p-1.5">
                    <div className="w-full h-full rounded-[18px] overflow-hidden bg-[#EDF1F7]">
                      <PortraitAvatar />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SLIDE 1: PULSECHECK */}
          <section
            aria-label="PulseCheck"
            className="w-full h-full shrink-0 overflow-y-auto"
          >
            <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-6 space-y-5">
              <div className="bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
                <div className="px-6 py-5 border-b border-[#DFE3EA] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      Project 1 of 2 · AWS · Terraform · CloudFormation · EKS · ECS Fargate
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1419]">
                      PulseCheck — AWS Deployment &amp; GitOps Platform
                    </h2>
                    <p className="text-sm leading-snug text-[#434C59]">
                      Uptime and AWS resource monitoring platform (React, FastAPI, PostgreSQL, SQS worker) deployed across four progressive stages — from AWS Console to Terraform/Ansible IaC, GitOps on Amazon EKS, and serverless ECS Fargate with CloudFormation.
                    </p>
                  </div>
                  <a
                    href="https://github.com/ykpsph/PulseCheck"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                  >
                    GitHub Repo
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="px-6 py-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="PulseCheck deployment stages"
                      className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg"
                    >
                      {PULSECHECK_STAGES.map((stage) => (
                        <button
                          key={stage.id}
                          role="tab"
                          aria-selected={pulseStage === stage.id}
                          type="button"
                          onClick={() => setPulseStage(stage.id)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            pulseStage === stage.id
                              ? 'bg-white text-[#0F1419] shadow-xs'
                              : 'text-[#434C59] hover:text-[#0F1419]'
                          }`}
                        >
                          {stage.shortLabel}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-[#646E7D]">{activePulse.label}</span>
                  </div>

                  <div className="grid lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6 space-y-3">
                      <p className="text-sm leading-snug text-[#434C59]">{activePulse.summary}</p>
                      <ul className="space-y-2">
                        {activePulse.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-[13px] text-[#434C59] leading-snug flex gap-2"
                          >
                            <span className="text-[#1D4ED8] font-medium shrink-0" aria-hidden="true">
                              –
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-6">
                      <dl className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA] text-[13px]">
                        <div className="py-2 grid grid-cols-3 gap-3">
                          <dt className="text-[#646E7D] font-medium">Provisioning</dt>
                          <dd className="col-span-2 text-[#0F1419] leading-snug">
                            {activePulse.provisioning}
                          </dd>
                        </div>
                        <div className="py-2 grid grid-cols-3 gap-3">
                          <dt className="text-[#646E7D] font-medium">Compute</dt>
                          <dd className="col-span-2 text-[#0F1419] leading-snug">
                            {activePulse.compute}
                          </dd>
                        </div>
                        <div className="py-2 grid grid-cols-3 gap-3">
                          <dt className="text-[#646E7D] font-medium">Delivery</dt>
                          <dd className="col-span-2 text-[#0F1419] leading-snug">
                            {activePulse.delivery}
                          </dd>
                        </div>
                        <div className="py-2 grid grid-cols-3 gap-3">
                          <dt className="text-[#646E7D] font-medium">Security</dt>
                          <dd className="col-span-2 text-[#0F1419] leading-snug">
                            {activePulse.security}
                          </dd>
                        </div>
                        <div className="py-2 grid grid-cols-3 gap-3">
                          <dt className="text-[#646E7D] font-medium">Observability</dt>
                          <dd className="col-span-2 text-[#0F1419] leading-snug">
                            {activePulse.observability}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#646E7D]">
                    Interactive Architecture Diagrams
                  </p>
                  <div
                    role="tablist"
                    aria-label="Select PulseCheck architecture diagram"
                    className="inline-flex items-center gap-1 p-1 bg-[#E5E8EF] rounded-lg"
                  >
                    <button
                      role="tab"
                      aria-selected={pulseStage !== 'ecs'}
                      type="button"
                      onClick={() => setPulseStage('eks')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        pulseStage !== 'ecs'
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      03 · EKS + GitOps
                    </button>
                    <button
                      role="tab"
                      aria-selected={pulseStage === 'ecs'}
                      type="button"
                      onClick={() => setPulseStage('ecs')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        pulseStage === 'ecs'
                          ? 'bg-white text-[#7C3AED] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      04 · ECS Fargate + CFN
                    </button>
                  </div>
                </div>

                {pulseStage === 'ecs' ? (
                  <PulseCheckEcsFlowAnimator />
                ) : (
                  <PulseCheckFlowAnimator />
                )}
              </div>
            </div>
          </section>

          {/* SLIDE 2: RITUAL ROAST AWS */}
          <section
            aria-label="Ritual Roast AWS"
            className="w-full h-full shrink-0 overflow-y-auto md:overflow-hidden flex items-center"
          >
            <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-4">
              <div className="bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
                <div className="px-6 py-5 border-b border-[#DFE3EA] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      Project 2 of 2 · Multi-AZ VPC · ECS Fargate · Serverless
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1419]">
                      Ritual Roast — One Application, Three AWS Architectures
                    </h2>
                    <p className="text-sm leading-snug text-[#434C59]">
                      Deployed the same full-stack web application across three AWS paradigms to compare scalability, network isolation, operational effort, and idle cost.
                    </p>
                  </div>
                  <a
                    href="https://github.com/ykpsph/ritual-roast-aws"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                  >
                    GitHub Repo
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="px-6 py-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Ritual Roast AWS architectures"
                      className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg"
                    >
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          role="tab"
                          aria-selected={ritualTier === tier.id}
                          type="button"
                          onClick={() => setRitualTier(tier.id)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            ritualTier === tier.id
                              ? 'bg-white text-[#0F1419] shadow-xs'
                              : 'text-[#434C59] hover:text-[#0F1419]'
                          }`}
                        >
                          {tier.shortLabel}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-[#646E7D]">{activeRitual.model}</span>
                  </div>

                  <p className="text-sm leading-snug text-[#434C59]">{activeRitual.summary}</p>

                  {/* Comparison Table */}
                  <div className="overflow-x-auto border-t border-b border-[#DFE3EA]">
                    <table className="w-full text-left border-collapse text-[13px] min-w-[600px]">
                      <thead>
                        <tr className="border-b border-[#DFE3EA] text-xs font-semibold text-[#646E7D]">
                          <th className="py-2 pr-4 w-[124px]">Dimension</th>
                          {RITUAL_ROAST_TIERS.map((tier) => (
                            <th
                              key={tier.id}
                              className={`py-2 px-3 transition-colors ${
                                ritualTier === tier.id
                                  ? 'text-[#1D4ED8] bg-[#EFF4FF]/65'
                                  : 'text-[#0F1419]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => setRitualTier(tier.id)}
                                className="text-left font-semibold hover:text-[#1D4ED8]"
                              >
                                {tier.shortLabel}
                              </button>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DFE3EA] text-xs leading-snug">
                        <tr>
                          <td className="py-2.5 pr-4 font-medium text-[#646E7D]">Compute</td>
                          {RITUAL_ROAST_TIERS.map((tier) => (
                            <td
                              key={tier.id}
                              className={`py-2.5 px-3 text-[#0F1419] ${
                                ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                              }`}
                            >
                              {tier.compute}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-2.5 pr-4 font-medium text-[#646E7D]">Data Layer</td>
                          {RITUAL_ROAST_TIERS.map((tier) => (
                            <td
                              key={tier.id}
                              className={`py-2.5 px-3 text-[#0F1419] ${
                                ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                              }`}
                            >
                              {tier.dataLayer}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-2.5 pr-4 font-medium text-[#646E7D]">Ops Overhead</td>
                          {RITUAL_ROAST_TIERS.map((tier) => (
                            <td
                              key={tier.id}
                              className={`py-2.5 px-3 text-[#434C59] ${
                                ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                              }`}
                            >
                              {tier.opsProfile}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="py-2.5 pr-4 font-medium text-[#646E7D]">Cost Profile</td>
                          {RITUAL_ROAST_TIERS.map((tier) => (
                            <td
                              key={tier.id}
                              className={`py-2.5 px-3 text-[#434C59] ${
                                ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                              }`}
                            >
                              {tier.costProfile}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SLIDE 3: EXPERIENCE */}
          <section
            aria-label="Experience"
            className="w-full h-full shrink-0 overflow-y-auto md:overflow-hidden flex items-center"
          >
            <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-4 space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#1D4ED8]">Experience</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1419]">
                    Production operations & engineering
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Select work experience"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#DDE2EA] border border-[#C8D0DC] rounded-xl"
                >
                  {EXPERIENCE.map((item) => (
                    <button
                      key={item.id}
                      role="tab"
                      aria-selected={activeExpId === item.id}
                      type="button"
                      onClick={() => setActiveExpId(item.id)}
                      className={`px-3.5 py-1.5 text-xs rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        activeExpId === item.id
                          ? 'bg-white text-[#0F1419] font-semibold shadow-sm'
                          : 'text-[#333C49] font-medium hover:text-[#0F1419] hover:bg-white/60'
                      }`}
                    >
                      {item.id === 'independent' ? 'Independent' : item.company}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#DFE3EA] p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-3 border-b border-[#DFE3EA]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F1419] tracking-tight">
                      {activeExp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#434C59]">
                      {activeExp.company}
                      <span aria-hidden="true" className="mx-1.5 text-[#9AA3B2]">
                        ·
                      </span>
                      {activeExp.location}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm font-mono tabular-nums text-[#646E7D] shrink-0">
                    {activeExp.period}
                  </span>
                </div>

                {activeExp.summary && (
                  <p className="text-sm leading-relaxed text-[#434C59] max-w-3xl">
                    {activeExp.summary}
                  </p>
                )}

                {activeExp.bullets.length > 0 && (
                  <ul className="grid md:grid-cols-2 gap-x-7 gap-y-3">
                    {activeExp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="text-[13px] leading-snug text-[#434C59] flex gap-2"
                      >
                        <span className="text-[#1D4ED8] font-medium shrink-0" aria-hidden="true">
                          –
                        </span>
                        <span>
                          {bullet.topic && (
                            <strong className="font-semibold text-[#0F1419]">
                              {bullet.topic}:{' '}
                            </strong>
                          )}
                          {bullet.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          {/* SLIDE 4: SKILLS */}
          <section
            aria-label="Technical Stack"
            className="w-full h-full shrink-0 overflow-y-auto md:overflow-hidden flex items-center"
          >
            <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-4 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#1D4ED8]">Technical Stack</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1419]">
                    Tools & cloud platforms
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter technical skills"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9ECF1] rounded-lg"
                >
                  {SKILL_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      role="tab"
                      aria-selected={skillFilter === f.id}
                      type="button"
                      onClick={() => setSkillFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        skillFilter === f.id
                          ? 'bg-white text-[#0F1419] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#DFE3EA] divide-y divide-[#DFE3EA]">
                {visibleSkills.map((group) => (
                  <div
                    key={group.category}
                    className="px-6 py-3 grid md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
                  >
                    <h3 className="md:col-span-4 text-sm font-semibold text-[#0F1419]">
                      {group.category}
                    </h3>
                    <p className="md:col-span-8 text-[13px] leading-relaxed text-[#434C59]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SLIDE 5: CERTIFICATIONS & EDUCATION */}
          <section
            aria-label="Certifications & Education"
            className="w-full h-full shrink-0 overflow-y-auto md:overflow-hidden flex items-center"
          >
            <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#1D4ED8]">Certifications & Education</p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1419]">
                    Certifications, education & contact
                  </h2>
                </div>
                <a
                  href={PROFILE.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View Credly Profile
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid lg:grid-cols-12 gap-5 items-start">
                {/* Certifications table */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#DFE3EA] text-xs font-semibold text-[#646E7D]">
                        <th className="py-2.5 pl-5 pr-3">Certification</th>
                        <th className="py-2.5 px-3">Issuer</th>
                        <th className="py-2.5 pl-3 pr-5 text-right">Link</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFE3EA] text-[13px]">
                      {CERTIFICATIONS.map((cert) => (
                        <tr key={cert.name} className={cert.featured ? 'bg-[#EFF4FF]/50' : ''}>
                          <td className="py-2.5 pl-5 pr-3 font-semibold text-[#0F1419]">
                            {cert.name}
                            {cert.date && (
                              <span className="ml-2 text-xs font-mono font-normal tabular-nums text-[#646E7D]">
                                {cert.date}
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-[#434C59]">{cert.issuer}</td>
                          <td className="py-2.5 pl-3 pr-5 text-right">
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap"
                            >
                              Verify
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Education, Languages & Contact */}
                <div className="lg:col-span-5 space-y-3.5">
                  <div className="bg-white rounded-2xl border border-[#DFE3EA] p-4 space-y-2">
                    <h3 className="text-sm font-bold text-[#0F1419]">Education</h3>
                    <div className="divide-y divide-[#EEF0F4] text-xs">
                      {EDUCATION.map((edu) => (
                        <div key={edu.program} className="py-1.5 flex justify-between gap-3">
                          <div>
                            <p className="font-semibold text-[#0F1419]">{edu.program}</p>
                            <p className="text-[#434C59]">{edu.institution}</p>
                          </div>
                          <span className="font-mono tabular-nums text-[#646E7D] shrink-0">
                            {edu.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#DFE3EA] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0F1419]">Languages</span>
                    <span className="text-[#434C59]">
                      {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                    </span>
                  </div>

                  <div className="bg-[#0F1419] text-white rounded-2xl p-4 flex flex-col gap-2.5">
                    <p className="text-sm font-semibold">Open to Cloud / DevOps roles</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F1419] bg-white rounded-lg hover:bg-[#EFF4FF] transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        {PROFILE.email}
                      </a>
                      <a
                        href={PROFILE.phoneHref}
                        className="text-xs text-[#CBD2DC] hover:text-white tabular-nums transition-colors"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Compact Bottom Slide Control Bar */}
      <footer className="shrink-0 bg-white border-t border-[#DFE3EA]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-13 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F1419] rounded-lg border border-[#DFE3EA] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Prev
          </button>

          <div className="hidden md:flex items-center gap-1">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToIndex(idx)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeIndex === idx
                    ? 'bg-[#EFF4FF] text-[#1D4ED8] font-semibold'
                    : 'text-[#646E7D] hover:text-[#0F1419]'
                }`}
              >
                {slide.shortLabel}
              </button>
            ))}
          </div>

          <span className="md:hidden text-xs font-mono tabular-nums text-[#434C59]">
            {activeIndex + 1} / {SLIDES.length} · {activeSlide.shortLabel}
          </span>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-xs font-mono tabular-nums text-[#646E7D]">
              {activeIndex + 1} / {SLIDES.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={activeIndex === SLIDES.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F1419] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
