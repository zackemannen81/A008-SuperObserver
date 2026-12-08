'use client';

import { useState } from 'react';
import {
  RETRIEVAL_CANDIDATES,
  RETRIEVAL_STAGES,
} from '@/lib/observer-data';
import { SPECTRUM_BG_CLASS } from '@/lib/spectrum-styles';
import type { ModalPayload } from '@/components/ObserverModal';

interface RetrievalInspectorViewProps {
  onOpenModal: (modal: ModalPayload) => void;
}

export function RetrievalInspectorView({
  onOpenModal,
}: RetrievalInspectorViewProps) {
  const [selectedStageId, setSelectedStageId] = useState<string>('filter');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('cand-v18');

  const selectedCandidate =
    RETRIEVAL_CANDIDATES.find((c) => c.id === selectedCandidateId) ??
    RETRIEVAL_CANDIDATES[0];

  const selectedStage =
    RETRIEVAL_STAGES.find((s) => s.id === selectedStageId) ?? RETRIEVAL_STAGES[3];

  const handleOpenSourceRef = () => {
    onOpenModal({
      title: selectedCandidate.sourceRef,
      subtitle: `${selectedCandidate.title} · knowledgeRevision: ${selectedCandidate.revision}`,
      badge: selectedCandidate.status,
      badgeTone:
        selectedCandidate.status === 'EXCLUDED'
          ? 'danger'
          : selectedCandidate.status === 'INCLUDED'
            ? 'success'
            : 'warning',
      summary: selectedCandidate.overrideBody,
      codeBlock: selectedCandidate.sourceExcerpt,
      codeLabel: 'KÄLLREFERENS · READ-ONLY UTDRAG',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-retrieval"
      aria-labelledby="tab-retrieval"
      className="flex flex-col gap-gutter-lg"
    >
      {/* Pipeline Stage Strip */}
      <section
        aria-label="Retrieval-pipeline"
        className="grid grid-cols-2 md:grid-cols-6 gap-gutter-sm"
      >
        {RETRIEVAL_STAGES.map((stage) => {
          const isSelected = stage.id === selectedStageId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedStageId(stage.id)}
              className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
                isSelected
                  ? 'border-dark-primary'
                  : 'border-dark-outline-variant hover:border-dark-outline'
              }`}
            >
              <span
                className={`font-label text-label-sm ${
                  isSelected ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                }`}
              >
                {stage.step}
              </span>
              <span
                className={`font-mono text-mono-md tabular-nums ${
                  stage.metricTone === 'danger' ? 'text-danger' : 'text-dark-on-surface'
                }`}
              >
                {stage.metric}
              </span>
            </button>
          );
        })}
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Candidate Decision List (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                  KANDIDATBESLUT · {selectedStage.step.replace(' (vald)', '')} STAGE
                </h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {selectedStage.description}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                scoringPolicyVersion: unavailable
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {RETRIEVAL_CANDIDATES.map((cand) => {
                const isSelected = cand.id === selectedCandidateId;
                const statusColor =
                  cand.status === 'EXCLUDED'
                    ? 'text-danger'
                    : cand.status === 'INCLUDED'
                      ? 'text-success'
                      : 'text-warning';

                return (
                  <button
                    key={cand.id}
                    type="button"
                    onClick={() => setSelectedCandidateId(cand.id)}
                    className={`w-full text-left rounded-md p-gutter-md flex items-center justify-between gap-gutter-md border transition-colors duration-120 ease-out ${
                      isSelected
                        ? 'bg-dark-surface-container-high border-dark-primary'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[cand.dotColor]}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-mono text-mono-md truncate ${
                            cand.status === 'REDACTED'
                              ? 'text-dark-on-surface-variant'
                              : 'text-dark-on-surface'
                          }`}
                        >
                          {cand.title}
                        </span>
                        <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                          {cand.reasonCodes}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-gutter-sm shrink-0">
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          cand.scoreLabel === 'unknown'
                            ? 'text-warning'
                            : 'text-dark-on-surface-variant'
                        }`}
                      >
                        {cand.scoreLabel}
                      </span>
                      <span
                        className={`px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm whitespace-nowrap ${statusColor}`}
                      >
                        {cand.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Score & Contribution Breakdown (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-baseline justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-md text-dark-on-surface truncate">
                  {selectedCandidate.title}
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  knowledgeRevision: {selectedCandidate.revision} · eligibility:{' '}
                  {selectedCandidate.eligibility}
                </p>
              </div>
              <span
                className={`font-headline text-headline-md tabular-nums shrink-0 ${
                  selectedCandidate.status === 'EXCLUDED'
                    ? 'text-danger'
                    : selectedCandidate.status === 'INCLUDED'
                      ? 'text-success'
                      : 'text-warning'
                }`}
              >
                {selectedCandidate.status}
              </span>
            </header>

            {selectedCandidate.overrideTitle && (
              <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className={`font-label text-label-sm uppercase ${
                    selectedCandidate.status === 'EXCLUDED'
                      ? 'text-danger'
                      : selectedCandidate.status === 'REDACTED'
                        ? 'text-warning'
                        : 'text-dark-primary'
                  }`}
                >
                  {selectedCandidate.overrideTitle}
                </span>
                <p className="font-body text-body-sm text-dark-on-surface text-balance">
                  {selectedCandidate.overrideBody}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                OBSERVERADE BIDRAG (ICKE-ADDITIV)
              </span>

              {selectedCandidate.contributions.map((item) => {
                const valueTone =
                  item.tone === 'success'
                    ? 'text-success text-mono-md'
                    : item.tone === 'danger'
                      ? 'text-danger text-mono-md'
                      : item.tone === 'warning'
                        ? 'text-warning text-mono-sm'
                        : 'text-dark-on-surface-variant text-mono-sm';

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[item.color]}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-body text-body-md truncate ${
                          item.tone === 'muted'
                            ? 'text-dark-on-surface-variant'
                            : 'text-dark-on-surface'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span className={`font-mono tabular-nums shrink-0 ${valueTone}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Threshold
              </span>
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                {selectedCandidate.threshold}
              </span>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs min-w-0">
              <h3 className="font-title text-title-sm text-dark-on-surface">Källreferens</h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant truncate">
                {selectedCandidate.sourceRef}
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleOpenSourceRef}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
              >
                <span>Öppna ref</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
