import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PULSECHECK_STAGES,
  RITUAL_ROAST_TIERS,
  PulseCheckStage,
  RitualRoastTier,
} from '../data/portfolioData';
import { PulseCheckDiagram, RitualRoastDiagram } from './ArchitectureDiagrams';

interface ProjectModalProps {
  project: 'pulsecheck' | 'ritual-roast' | null;
  pulseStage: PulseCheckStage['id'];
  onPulseStageChange: (stage: PulseCheckStage['id']) => void;
  ritualTier: RitualRoastTier['id'];
  onRitualTierChange: (tier: RitualRoastTier['id']) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  pulseStage,
  onPulseStageChange,
  ritualTier,
  onRitualTierChange,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPulse = project === 'pulsecheck';
  const activePulse = PULSECHECK_STAGES.find((s) => s.id === pulseStage) ?? PULSECHECK_STAGES[2];
  const activeRitual = RITUAL_ROAST_TIERS.find((t) => t.id === ritualTier) ?? RITUAL_ROAST_TIERS[0];

  const repoUrl = isPulse
    ? 'https://github.com/ykpsph/PulseCheck'
    : 'https://github.com/ykpsph/ritual-roast-aws';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1419]/60 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DFE3EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-sm border-b border-[#DFE3EA] px-6 sm:px-8 py-5">
          <div>
            <p className="text-xs font-medium text-[#646E7D] mb-1">
              {isPulse
                ? 'Flagship Deployment · AWS · Terraform · EKS · GitOps'
                : 'Architecture Comparison · Multi-AZ VPC · ECS Fargate · Serverless'}
            </p>
            <h2
              id="modal-project-title"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0F1419]"
            >
              {isPulse
                ? 'PulseCheck — Uptime & Resource Monitoring Platform'
                : 'Ritual Roast — One Application, Three AWS Architectures'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture inspector"
            className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#434C59] hover:text-[#0F1419] hover:bg-[#EEF0F4] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Interactive stage / architecture switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
              {isPulse
                ? PULSECHECK_STAGES.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onPulseStageChange(stage.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        pulseStage === stage.id
                          ? 'bg-white text-[#0F1419] shadow-xs'
                          : 'text-[#434C59] hover:text-[#0F1419]'
                      }`}
                    >
                      {stage.shortLabel}
                    </button>
                  ))
                : RITUAL_ROAST_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onRitualTierChange(tier.id)}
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

            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View Repository on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Enlarged interactive SVG Blueprint */}
          <div className="blueprint-grid rounded-xl border border-[#DFE3EA] p-4 sm:p-6 overflow-x-auto">
            <div className="min-w-[600px]">
              {isPulse ? (
                <PulseCheckDiagram stage={activePulse.id} />
              ) : (
                <RitualRoastDiagram tier={activeRitual.id} />
              )}
            </div>
          </div>

          {/* Specification Summary */}
          <div className="grid md:grid-cols-12 gap-8 pt-2">
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-lg font-semibold text-[#0F1419]">
                {isPulse ? activePulse.label : activeRitual.label}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#434C59]">
                {isPulse ? activePulse.summary : activeRitual.summary}
              </p>
              <ul className="space-y-2.5 pt-1">
                {(isPulse ? activePulse.highlights : activeRitual.highlights).map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[#434C59] flex gap-2.5">
                    <span className="text-[#1D4ED8] font-medium shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <dl className="divide-y divide-[#DFE3EA] border-t border-b border-[#DFE3EA] text-sm">
                {(isPulse
                  ? [
                      { k: 'Provisioning', v: activePulse.provisioning },
                      { k: 'Compute', v: activePulse.compute },
                      { k: 'Delivery', v: activePulse.delivery },
                      { k: 'Security', v: activePulse.security },
                      { k: 'Observability', v: activePulse.observability },
                    ]
                  : [
                      { k: 'Model', v: activeRitual.model },
                      { k: 'Compute', v: activeRitual.compute },
                      { k: 'Data Layer', v: activeRitual.dataLayer },
                      { k: 'Networking', v: activeRitual.networking },
                      { k: 'Ops Overhead', v: activeRitual.opsProfile },
                      { k: 'Cost Profile', v: activeRitual.costProfile },
                    ]
                ).map((row) => (
                  <div key={row.k} className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#646E7D] font-medium">{row.k}</dt>
                    <dd className="col-span-2 text-[#0F1419] leading-snug">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
