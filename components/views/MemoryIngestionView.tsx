'use client';

import { useState } from 'react';
import {
  MEMORY_PIPELINE_STEPS,
  MEMORY_PROPOSALS,
  type MemoryProposal,
} from '@/lib/observer-data';
import { SPECTRUM_BG_CLASS } from '@/lib/spectrum-styles';
import type { ModalPayload } from '@/components/ObserverModal';

interface MemoryIngestionViewProps {
  onOpenModal: (modal: ModalPayload) => void;
}

export function MemoryIngestionView({ onOpenModal }: MemoryIngestionViewProps) {
  const [selectedStepId, setSelectedStepId] = useState<string>('step-4');
  const [selectedProposalId, setSelectedProposalId] = useState<string>('prop-91d');

  const selectedProposal: MemoryProposal =
    MEMORY_PROPOSALS.find((p) => p.id === selectedProposalId) ?? MEMORY_PROPOSALS[3];

  const selectedStep =
    MEMORY_PIPELINE_STEPS.find((s) => s.id === selectedStepId) ??
    MEMORY_PIPELINE_STEPS[3];

  const handleOpenTraceModal = () => {
    onOpenModal({
      title: 'Regressionstest RSO-T03 · Trace-propagering',
      subtitle: 'Post-output memory ingestion · Worker 3 · rev r18 → r19',
      badge: '2 GAPS',
      badgeTone: 'warning',
      summary:
        'Chatresultatet och slutcommit har verifierat traceId (tr-84f2), medan mellanliggande asynkrona steg (knowledge_analysis och relation_classification) kördes med traceId: unassigned. Observern gissar aldrig koppling via tidsstämpel.',
      sections: [
        {
          heading: 'TRACE-KEDJA PER STEG',
          rows: MEMORY_PIPELINE_STEPS.map((step) => ({
            label: step.label,
            value: step.value,
            tone: step.tone === 'warning' ? 'warning' : step.tone === 'primary' ? 'primary' : 'success',
          })),
        },
      ],
      codeBlock: JSON.stringify(
        {
          regressionTest: 'RSO-T03',
          chatTraceId: 'tr-84f2',
          unassignedStages: ['knowledge_analysis', 'relation_classification'],
          commitTraceId: 'tr-84f2',
          revisionTransition: 'r18 -> r19',
          timestampHeuristicGuessing: false,
        },
        null,
        2
      ),
      codeLabel: 'RSO-T03 KORRELATIONSPROTOKOLL',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-memory"
      aria-labelledby="tab-memory"
      className="flex flex-col gap-gutter-lg"
    >
      {/* Memory Ingestion Pipeline Strip */}
      <section
        aria-label="Memory ingestion-kedja"
        className="grid grid-cols-2 md:grid-cols-6 gap-gutter-sm"
      >
        {MEMORY_PIPELINE_STEPS.map((step) => {
          const isSelected = step.id === selectedStepId;
          const borderClass =
            step.tone === 'warning'
              ? 'border-warning'
              : isSelected || step.tone === 'primary'
                ? 'border-dark-primary'
                : 'border-dark-outline-variant hover:border-dark-outline';
          const labelColor =
            step.tone === 'warning'
              ? 'text-warning'
              : step.tone === 'primary'
                ? 'text-dark-primary'
                : 'text-dark-on-surface-variant';
          const valueColor =
            step.tone === 'warning'
              ? 'text-warning'
              : step.tone === 'primary'
                ? 'text-dark-on-surface'
                : 'text-success';

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelectedStepId(step.id)}
              className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${borderClass}`}
            >
              <span className={`font-label text-label-sm ${labelColor}`}>{step.label}</span>
              <span className={`font-mono text-mono-sm tabular-nums ${valueColor}`}>
                {step.value}
              </span>
            </button>
          );
        })}
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left/Center: Proposals & Outcomes (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                  MODELLFÖRSLAG VS. ACCEPTERADE BINDINGS
                </h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {selectedStep.label}: {selectedStep.detail}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                Inga privata reasoningströmmar
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {MEMORY_PROPOSALS.map((prop) => {
                const isSelected = prop.id === selectedProposalId;
                const badgeColor =
                  prop.status === 'ACCEPTED'
                    ? 'text-success'
                    : prop.status === 'REJECTED'
                      ? 'text-danger'
                      : 'text-warning';

                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => setSelectedProposalId(prop.id)}
                    className={`w-full text-left rounded-md p-gutter-md flex items-center justify-between gap-gutter-md border transition-colors duration-120 ease-out ${
                      isSelected
                        ? 'bg-dark-surface-container-high border-dark-primary'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[prop.dotColor]}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-md text-dark-on-surface truncate">
                          {prop.title}
                        </span>
                        <span
                          className={`font-body text-body-sm truncate ${
                            prop.status === 'UNASSIGNED'
                              ? 'text-warning'
                              : 'text-dark-on-surface-variant'
                          }`}
                        >
                          {prop.subtitle}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm shrink-0 whitespace-nowrap ${badgeColor}`}
                    >
                      {prop.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Correlation Gap & Separate Outcomes (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-baseline justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  Korrelation
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  RSO-T03 · Post-output memory
                </p>
              </div>
              <span className="font-mono text-mono-md text-warning">2 GAPS</span>
            </header>

            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-warning">
                SYNLIGT KORRELATIONSGAP
              </span>
              <p className="font-body text-body-sm text-dark-on-surface text-balance">
                <span className="font-mono text-warning">knowledge_analysis</span> och{' '}
                <span className="font-mono text-warning">relation_classification</span> saknar
                traceId, medan commit har <span className="font-mono text-success">tr-84f2</span>.
                Observer gissar ej via tidsstämpel.
              </p>
            </div>

            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-dark-primary">
                VALT FÖRSLAG · {selectedProposal.id}
              </span>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                {selectedProposal.detail}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface">
                  Svarsutfall (Chat)
                </span>
                <span className="font-mono text-mono-md text-success tabular-nums">
                  completed (02:17:12)
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface">
                  Memory ingestion
                </span>
                <span className="font-mono text-mono-md text-success tabular-nums">
                  committed r19 (02:17:34)
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  Reinforcement vid läsning
                </span>
                <span className="font-mono text-mono-sm text-success">disabled (RSO-01)</span>
              </div>
            </div>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Revisionsövergång
              </span>
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                r18 → r19
              </span>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-dark-on-surface">
                Regressionstest RSO-T03
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Propagera traceId till efterarbete
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleOpenTraceModal}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
              >
                <span>Visa trace</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
