import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Maximize2,
  Menu,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  OTEL_DEMO_INFO,
  PROFILE,
  PROOF_METRICS,
  PULSECHECK_STAGES,
  RITUAL_ROAST_TIERS,
  SKILL_GROUPS,
  PulseCheckStage,
  RitualRoastTier,
} from './data/portfolioData';
import { PulseCheckDiagram, RitualRoastDiagram } from './components/ArchitectureDiagrams';
import { ProjectModal } from './components/ProjectModal';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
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

function PortraitImage() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EBF0F7] text-[#1E3A8A] p-8 text-center">
        <span className="font-display text-5xl font-bold tracking-tight mb-2">YS</span>
        <span className="text-sm font-medium text-[#434C59]">{PROFILE.name}</span>
        <span className="text-xs text-[#646E7D] mt-1">{PROFILE.location}</span>
      </div>
    );
  }

  return (
    <img
      src={PROFILE.portraitPath}
      alt="Portrait of Yakup Sipahi, Cloud Infrastructure and DevOps Engineer"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top"
    />
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulseStage, setPulseStage] = useState<PulseCheckStage['id']>('eks');
  const [ritualTier, setRitualTier] = useState<RitualRoastTier['id']>('ec2');
  const [modalProject, setModalProject] = useState<'pulsecheck' | 'ritual-roast' | null>(null);
  const [skillFilter, setSkillFilter] = useState<SkillFilterId>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activePulse = PULSECHECK_STAGES.find((s) => s.id === pulseStage) ?? PULSECHECK_STAGES[2];
  const activeRitual = RITUAL_ROAST_TIERS.find((t) => t.id === ritualTier) ?? RITUAL_ROAST_TIERS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const visibleSkills = SKILL_GROUPS.filter((g) => matchSkillFilter(g.category, skillFilter));

  const marqueeText =
    'AWS & Huawei Cloud · Terraform IaC · Kubernetes & EKS · GitOps with ArgoCD · Multi-AZ VPC · Serverless Modernization · FinOps Right-Sizing · Observability · ';

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0F1419] flex flex-col">
      {/* Top Bar Contract: exactly 3 zones (wordmark — 4 nav links — 1 primary CTA) */}
      <header className="sticky top-0 z-40 bg-[#F6F7F9]/92 backdrop-blur-md border-b border-[#DFE3EA]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#0F1419] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#434C59]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0F1419] underline-offset-8 hover:underline decoration-[#1D4ED8] decoration-2 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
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
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F1419] hover:bg-[#E8EBF0] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#DFE3EA] bg-white px-5 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="mt-3 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typography Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#434C59]">
                  {PROFILE.targetRoles}
                  <span aria-hidden="true" className="mx-2 text-[#9AA3B2]">
                    ·
                  </span>
                  {PROFILE.location}
                </p>

                <h1 className="text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.025em] text-[#0F1419] max-w-2xl">
                  {PROFILE.headline}
                </h1>

                <p className="text-base sm:text-[17px] leading-[1.65] text-[#434C59] max-w-[60ch]">
                  {PROFILE.subhead}
                </p>
              </div>

              <div className="pt-8 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F1419] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Deployments
                  </a>
                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#0F1419] bg-white border border-[#CFD5DE] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Preview CV
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Quiet inline social & contact links */}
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
                  <span aria-hidden="true" className="hidden sm:inline text-[#C9CFD9]">
                    /
                  </span>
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
            </div>

            {/* Right Visual Portrait Column */}
            <div className="lg:col-span-5 flex">
              <div className="w-full aspect-[4/4.6] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden bg-white border border-[#DFE3EA] flex flex-col">
                <div className="flex-1 min-h-0 bg-[#EDF1F7]">
                  <PortraitImage />
                </div>
                <div className="px-5 py-3.5 bg-white border-t border-[#DFE3EA] flex items-center justify-between gap-3 text-xs text-[#434C59]">
                  <span className="font-medium text-[#0F1419] truncate">
                    AWS Certified Solutions Architect
                  </span>
                  <span className="font-mono tabular-nums text-[#646E7D] shrink-0">
                    Associate · 2026
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width verified proof strip below hero split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#DFE3EA] divide-y sm:divide-y-0 lg:divide-x divide-[#DFE3EA] bg-white rounded-xl overflow-hidden border">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="p-5 sm:p-6 flex flex-col gap-1.5">
                <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-sm font-semibold text-[#0F1419]">{metric.label}</span>
                <span className="text-xs leading-relaxed text-[#646E7D]">{metric.context}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quiet Typographic Section Divider Marquee */}
        <div
          className="border-y border-[#DFE3EA] bg-white py-3 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="marquee-track text-xs font-mono text-[#646E7D] tracking-wide">
            <span className="pr-2">{marqueeText}</span>
            <span className="pr-2">{marqueeText}</span>
            <span className="pr-2">{marqueeText}</span>
            <span className="pr-2">{marqueeText}</span>
          </div>
        </div>

        {/* 01. Featured Cloud Deployments */}
        <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#1D4ED8]">01. Selected Cloud Deployments</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419]">
                Architecture in production stages
              </h2>
            </div>
            <p className="text-sm text-[#434C59] max-w-md">
              Toggle between deployment stages and AWS architectures below to inspect how networking, security, compute, and delivery evolve.
            </p>
          </div>

          {/* Flagship Case Study 1: PulseCheck */}
          <article className="bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-[#DFE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-[#646E7D]">
                  Flagship Project · AWS · Terraform · Ansible · EKS · ArgoCD
                </p>
                <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F1419]">
                  PulseCheck — AWS Deployment & GitOps Platform
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#434C59]">
                  Full-stack uptime and AWS resource monitoring platform (React, FastAPI, PostgreSQL, SQS worker) built progressively across three maturity stages — from manual AWS Console setup to reproducible Terraform/Ansible IaC and Helm-driven GitOps on Amazon EKS.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalProject('pulsecheck')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F1419] bg-[#F6F7F9] border border-[#CFD5DE] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Inspect Blueprint
                </button>
                <a
                  href="https://github.com/ykpsph/PulseCheck"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  GitHub Repo
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Stage Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        pulseStage === stage.id
                          ? 'bg-white text-[#0F1419] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      {stage.shortLabel}
                    </button>
                  ))}
                </div>
                <p className="text-xs font-mono text-[#646E7D]">{activePulse.label}</p>
              </div>

              {/* Blueprint Canvas */}
              <div className="blueprint-grid rounded-xl border border-[#DFE3EA] p-4 sm:p-6 overflow-x-auto">
                <div className="min-w-[580px]">
                  <PulseCheckDiagram stage={activePulse.id} />
                </div>
              </div>

              {/* Stage Notes */}
              <div className="grid lg:grid-cols-12 gap-8 pt-1">
                <div className="lg:col-span-6 space-y-3">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#434C59]">
                    {activePulse.summary}
                  </p>
                  <ul className="space-y-2">
                    {activePulse.highlights.map((bullet) => (
                      <li key={bullet} className="text-sm text-[#434C59] leading-relaxed flex gap-2.5">
                        <span className="text-[#1D4ED8] font-medium shrink-0" aria-hidden="true">
                          –
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-6">
                  <dl className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA] text-sm">
                    <div className="py-2.5 grid grid-cols-3 gap-3">
                      <dt className="text-[#646E7D] font-medium">Provisioning</dt>
                      <dd className="col-span-2 text-[#0F1419]">{activePulse.provisioning}</dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-3">
                      <dt className="text-[#646E7D] font-medium">Delivery</dt>
                      <dd className="col-span-2 text-[#0F1419]">{activePulse.delivery}</dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-3">
                      <dt className="text-[#646E7D] font-medium">Security</dt>
                      <dd className="col-span-2 text-[#0F1419]">{activePulse.security}</dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-3">
                      <dt className="text-[#646E7D] font-medium">Observability</dt>
                      <dd className="col-span-2 text-[#0F1419]">{activePulse.observability}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </article>

          {/* Flagship Case Study 2: Ritual Roast AWS */}
          <article className="bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-[#DFE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-[#646E7D]">
                  Architecture Study · Multi-AZ VPC · ECS Fargate · Serverless
                </p>
                <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F1419]">
                  Ritual Roast — One Application, Three AWS Architectures
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#434C59]">
                  Designed and deployed the same full-stack web application across three distinct AWS paradigms — traditional IaaS, managed containers, and event-driven serverless — to compare scalability, security boundaries, operational effort, and idle cost.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalProject('ritual-roast')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F1419] bg-[#F6F7F9] border border-[#CFD5DE] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Inspect Blueprint
                </button>
                <a
                  href="https://github.com/ykpsph/ritual-roast-aws"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  GitHub Repo
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Architecture Tier Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        ritualTier === tier.id
                          ? 'bg-white text-[#0F1419] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      {tier.shortLabel}
                    </button>
                  ))}
                </div>
                <p className="text-xs font-mono text-[#646E7D]">{activeRitual.model}</p>
              </div>

              {/* Blueprint Canvas */}
              <div className="blueprint-grid rounded-xl border border-[#DFE3EA] p-4 sm:p-6 overflow-x-auto">
                <div className="min-w-[580px]">
                  <RitualRoastDiagram tier={activeRitual.id} />
                </div>
              </div>

              {/* Side-by-Side Architecture Comparison Matrix */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[#DFE3EA] text-xs font-semibold text-[#646E7D]">
                      <th className="py-3 pr-4 w-[140px]">Dimension</th>
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <th
                          key={tier.id}
                          className={`py-3 px-4 transition-colors ${
                            ritualTier === tier.id ? 'text-[#1D4ED8] bg-[#EFF4FF]/60' : 'text-[#0F1419]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setRitualTier(tier.id)}
                            className="text-left font-semibold hover:text-[#1D4ED8] transition-colors"
                          >
                            {tier.shortLabel}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE3EA] text-[13px] leading-snug">
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#646E7D]">Compute</td>
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <td
                          key={tier.id}
                          className={`py-3 px-4 text-[#0F1419] ${
                            ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                          }`}
                        >
                          {tier.compute}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#646E7D]">Data Layer</td>
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <td
                          key={tier.id}
                          className={`py-3 px-4 text-[#0F1419] ${
                            ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                          }`}
                        >
                          {tier.dataLayer}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#646E7D]">Ops Overhead</td>
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <td
                          key={tier.id}
                          className={`py-3 px-4 text-[#434C59] ${
                            ritualTier === tier.id ? 'bg-[#EFF4FF]/40' : ''
                          }`}
                        >
                          {tier.opsProfile}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#646E7D]">Cost Profile</td>
                      {RITUAL_ROAST_TIERS.map((tier) => (
                        <td
                          key={tier.id}
                          className={`py-3 px-4 text-[#434C59] ${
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
          </article>

          {/* Secondary Lab Entry: OpenTelemetry Demo (transparently positioned) */}
          <div className="bg-white rounded-2xl border border-[#DFE3EA] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#646E7D]">{OTEL_DEMO_INFO.kicker}</p>
              <h3 className="text-xl font-bold tracking-tight text-[#0F1419]">
                {OTEL_DEMO_INFO.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#434C59]">{OTEL_DEMO_INFO.summary}</p>
              <p className="text-xs text-[#646E7D] pt-1">
                {OTEL_DEMO_INFO.stack.join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2.5 shrink-0">
              <a
                href={OTEL_DEMO_INFO.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F1419] bg-[#F6F7F9] border border-[#CFD5DE] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
              >
                View Fork
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={OTEL_DEMO_INFO.upstreamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#646E7D] hover:text-[#1D4ED8] underline underline-offset-4 whitespace-nowrap"
              >
                Upstream CNCF repo
              </a>
            </div>
          </div>
        </section>

        {/* 02. Experience */}
        <section id="experience" className="border-t border-[#DFE3EA] bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#1D4ED8]">02. Experience</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419]">
                Production operations & software engineering
              </h2>
            </div>

            <div className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA]">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="py-8 sm:py-10 grid md:grid-cols-12 gap-6 md:gap-8"
                >
                  <div className="md:col-span-4 space-y-1">
                    <p className="text-sm font-mono tabular-nums text-[#646E7D]">{item.period}</p>
                    <h3 className="text-xl font-bold text-[#0F1419] tracking-tight">{item.role}</h3>
                    <p className="text-sm font-medium text-[#434C59]">
                      {item.company}
                      <span aria-hidden="true" className="mx-1.5 text-[#9AA3B2]">
                        ·
                      </span>
                      {item.location}
                    </p>
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    {item.summary && (
                      <p className="text-[15px] leading-relaxed text-[#434C59]">{item.summary}</p>
                    )}
                    {item.bullets.length > 0 && (
                      <ul className="space-y-3">
                        {item.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="text-sm sm:text-[15px] leading-relaxed text-[#434C59] flex gap-3"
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
              ))}
            </div>
          </div>
        </section>

        {/* 03. Technical Skills */}
        <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#1D4ED8]">03. Technical Stack</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419]">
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
                className="p-5 sm:px-7 sm:py-5 grid md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <h3 className="md:col-span-4 text-sm font-semibold text-[#0F1419]">
                  {group.category}
                </h3>
                <p className="md:col-span-8 text-sm leading-7 text-[#434C59]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Credentials, Education & Languages */}
        <section id="credentials" className="border-t border-[#DFE3EA] bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-16">
            {/* Certifications */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#1D4ED8]">04. Credentials</p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419]">
                    Certifications & verification
                  </h2>
                </div>
                <a
                  href={PROFILE.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View Credly Profile
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="overflow-x-auto border-t border-b border-[#DFE3EA]">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-[#DFE3EA] text-xs font-semibold text-[#646E7D]">
                      <th className="py-3.5 pr-4">Certification</th>
                      <th className="py-3.5 px-4">Issuer</th>
                      <th className="py-3.5 px-4">Level</th>
                      <th className="py-3.5 pl-4 text-right">Certificate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE3EA] text-sm">
                    {CERTIFICATIONS.map((cert) => (
                      <tr
                        key={cert.name}
                        className={cert.featured ? 'bg-[#EFF4FF]/45' : ''}
                      >
                        <td className="py-4 pr-4 font-semibold text-[#0F1419]">
                          {cert.name}
                          {cert.date && (
                            <span className="ml-2 text-xs font-mono font-normal tabular-nums text-[#646E7D]">
                              {cert.date}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-[#434C59]">{cert.issuer}</td>
                        <td className="py-4 px-4 text-[#646E7D]">{cert.credential}</td>
                        <td className="py-4 pl-4 text-right">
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
            </div>

            {/* Education & Languages */}
            <div className="grid md:grid-cols-12 gap-10 md:gap-12 pt-4">
              <div className="md:col-span-7 space-y-5">
                <h3 className="text-xl font-bold tracking-tight text-[#0F1419]">Education</h3>
                <div className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA]">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.program}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0F1419]">{edu.program}</p>
                        <p className="text-sm text-[#434C59]">{edu.institution}</p>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#646E7D] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 space-y-5">
                <h3 className="text-xl font-bold tracking-tight text-[#0F1419]">Languages</h3>
                <div className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA]">
                  {PROFILE.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="py-4 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="font-semibold text-[#0F1419]">{lang.name}</span>
                      <span className="text-[#434C59]">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Band */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="bg-[#0F1419] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium text-[#93B4F5]">Let’s connect</p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Hiring for Cloud, Infrastructure, or DevOps roles?
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#CBD2DC]">
                Based in Istanbul and available for remote or on-site roles. Reach out directly by email or phone, or download the latest PDF resume.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1419] bg-white rounded-lg hover:bg-[#EFF4FF] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <div className="flex items-center justify-center lg:justify-end gap-4 text-xs text-[#CBD2DC]">
                <a href={PROFILE.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {PROFILE.phone}
                </a>
                <span aria-hidden="true" className="text-[#434C59]">
                  ·
                </span>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvDownloadName}
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DFE3EA] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#646E7D]">
          <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F1419] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F1419] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F1419] transition-colors"
            >
              Credly
            </a>
            <a
              href={PROFILE.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F1419] transition-colors"
            >
              Medium
            </a>
          </div>
        </div>
      </footer>

      {/* Architecture Blueprint Lightbox Modal */}
      <ProjectModal
        project={modalProject}
        pulseStage={pulseStage}
        onPulseStageChange={setPulseStage}
        ritualTier={ritualTier}
        onRitualTierChange={setRitualTier}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}
