'use client';

import {
  WORKERS,
  type WorkerId,
  type WorkerNodeData,
} from '@/lib/observer-data';
import { COL_SPAN_CLASS, SPECTRUM_BG_CLASS } from '@/lib/spectrum-styles';
import type { ModalPayload } from '@/components/ObserverModal';

interface TimelineViewProps {
  selectedWorkerId: WorkerId;
  onSelectWorker: (id: WorkerId) => void;
  onOpenModal: (modal: ModalPayload) => void;
  onNavigateTab: (tab: 'context' | 'memory' | 'communication') => void;
}

export function TimelineView({
  selectedWorkerId,
  onSelectWorker,
  onOpenModal,
  onNavigateTab,
}: TimelineViewProps) {
  const selectedWorker: WorkerNodeData =
    WORKERS.find((w) => w.id === selectedWorkerId) ?? WORKERS[2];

  const handleOpenDiff = () => {
    onOpenModal({
      title: `${selectedWorker.name} · Diff & Korrelationsluckor`,
      subtitle: `${selectedWorker.role} · ${selectedWorker.attemptMeta}`,
      badge: selectedWorker.diagnosticCode,
      badgeTone: selectedWorker.diagnosticTone,
      summary: `${selectedWorker.diagnosticSummary} ${selectedWorker.diagnosticCause}`,
      sections: [
        {
          heading: 'OBSERVERADE KAPACITETSMÅTT',
          rows: [
            { label: 'Total Context Envelope', value: `${selectedWorker.totalSize} (${selectedWorker.totalTokens})`, tone: 'primary' },
            { label: 'Prefix-stabilitet (bytes)', value: selectedWorker.prefixStabilityBytes },
            { label: 'Context savings vs baseline', value: selectedWorker.contextSavings, tone: 'success' },
          ],
        },
        {
          heading: 'KORRELATIONSSTATUS (RSO-T03)',
          rows: [
            { label: 'knowledge_analysis (Worker 3)', value: 'traceId: unassigned', tone: 'warning' },
            { label: 'relation_classification (Worker 3)', value: 'traceId: unassigned', tone: 'warning' },
            { label: 'memory_commit (rev r19)', value: 'traceId: tr-84f2', tone: 'success' },
          ],
        },
      ],
      codeBlock: JSON.stringify(
        {
          actor: selectedWorker.id,
          role: selectedWorker.role,
          revision: selectedWorker.revisionLabel,
          envelopeBytes: selectedWorker.totalSize,
          diagnosticCode: selectedWorker.diagnosticCode,
          unassignedEvents: ['knowledge_analysis', 'relation_classification'],
        },
        null,
        2
      ),
      codeLabel: 'SNAPSHOT DIFF SAMMANFATTNING',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-timeline"
      aria-labelledby="tab-timeline"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
    >
      {/* Left Pane: Run Tree (3 cols) */}
      <section className="lg:col-span-3 flex flex-col gap-gutter-md">
        <article className="h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              RUN TREE · A008
            </h2>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
              5 aktörer
            </span>
          </header>

          <div className="flex flex-col gap-gutter-sm">
            {WORKERS.map((worker) => {
              const isSelected = worker.id === selectedWorkerId;
              const revColorClass =
                worker.revisionTone === 'danger'
                  ? 'text-danger'
                  : worker.revisionTone === 'warning'
                    ? 'text-warning'
                    : worker.revisionTone === 'primary'
                      ? 'text-dark-primary'
                      : 'text-dark-on-surface-variant';

              return (
                <button
                  key={worker.id}
                  type="button"
                  onClick={() => onSelectWorker(worker.id)}
                  className={`w-full text-left rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm transition-colors duration-120 ease-out border ${
                    isSelected
                      ? 'bg-dark-surface-container-high border-dark-primary'
                      : worker.id === 'master'
                        ? 'bg-dark-surface-container-high border-dark-outline-variant hover:bg-dark-surface-container-highest'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:bg-dark-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[worker.dotColor]}`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-sm text-dark-on-surface truncate">
                        {worker.name}
                      </span>
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant truncate">
                        {worker.role}
                      </span>
                    </div>
                  </div>
                  <span className={`font-mono text-mono-sm tabular-nums shrink-0 ${revColorClass}`}>
                    {worker.revisionLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legend for spectrum blocks */}
          <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex flex-wrap gap-gutter-md">
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-sm bg-spectrum-violet" aria-hidden="true" />
              <span className="font-body text-body-sm text-dark-on-surface-variant">Context</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-sm bg-spectrum-sky" aria-hidden="true" />
              <span className="font-body text-body-sm text-dark-on-surface-variant">Model</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-sm bg-spectrum-emerald" aria-hidden="true" />
              <span className="font-body text-body-sm text-dark-on-surface-variant">Tools</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-sm bg-spectrum-amber" aria-hidden="true" />
              <span className="font-body text-body-sm text-dark-on-surface-variant">Väntan</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-sm bg-spectrum-coral" aria-hidden="true" />
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Avvikelse / Gap
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Center Pane: Global Swimlanes & Treemap Execution Blocks (5 cols) */}
      <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              GLOBAL SWIMLANES · OBSERVED TIMELINE
            </h2>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
              00:00 → 02:17:34
            </span>
          </header>

          {/* Time Axis */}
          <div className="grid grid-cols-5 text-dark-on-surface-variant font-mono text-mono-sm tabular-nums border-b border-dark-outline-variant pb-gutter-xs">
            <span>00:00</span>
            <span>00:34</span>
            <span>01:08</span>
            <span>01:42</span>
            <span className="text-right">02:17</span>
          </div>

          {/* Swimlane Rows */}
          <div className="flex flex-col gap-gutter-md">
            {WORKERS.map((worker) => {
              const isSelected = worker.id === selectedWorkerId;
              const metaColor =
                worker.laneMetaTone === 'danger'
                  ? 'text-danger'
                  : worker.laneMetaTone === 'warning'
                    ? 'text-warning'
                    : 'text-dark-on-surface-variant';

              return (
                <div
                  key={worker.id}
                  onClick={() => onSelectWorker(worker.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectWorker(worker.id);
                    }
                  }}
                  className="flex flex-col gap-gutter-xs cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm transition-colors ${
                        isSelected
                          ? 'text-dark-primary'
                          : 'text-dark-on-surface group-hover:text-dark-primary'
                      }`}
                    >
                      {worker.laneTitle}
                      {isSelected ? ' (vald)' : ''}
                    </span>
                    <span className={`font-mono text-mono-sm tabular-nums ${metaColor}`}>
                      {worker.laneMeta}
                    </span>
                  </div>
                  <div
                    className={`grid grid-cols-12 gap-gutter-xs h-10 bg-dark-surface-container-lowest p-gutter-xs rounded-md border transition-colors ${
                      isSelected
                        ? 'border-dark-primary'
                        : 'border-dark-outline-variant group-hover:border-dark-outline'
                    }`}
                  >
                    {worker.blocks.map((block, idx) => {
                      const spanCls = COL_SPAN_CLASS[block.colSpan] ?? 'col-span-2';
                      if (!block.color) {
                        return <div key={idx} className={spanCls} />;
                      }
                      return (
                        <div
                          key={idx}
                          title={block.title}
                          className={`${spanCls} rounded-sm ${SPECTRUM_BG_CLASS[block.color]} flex items-center justify-center font-mono text-mono-sm text-dark-surface-container-lowest font-semibold truncate px-1`}
                        >
                          {block.label}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Context Envelope Treemap Strip */}
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-baseline justify-between gap-gutter-md">
            <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              KONTEXTPROPORTION · {selectedWorker.name.toUpperCase()} ENVELOPE
            </h2>
            <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums">
              {selectedWorker.totalSize} · {selectedWorker.totalTokens}
            </span>
          </header>

          <div className="grid grid-cols-12 gap-gutter-xs h-12 bg-dark-surface-container-lowest p-gutter-xs rounded-md border border-dark-outline-variant">
            {selectedWorker.proportions.map((seg) => (
              <div
                key={seg.label}
                className={`${COL_SPAN_CLASS[seg.colSpan] ?? 'col-span-2'} rounded-sm ${
                  SPECTRUM_BG_CLASS[seg.color]
                } p-gutter-xs flex flex-col justify-between overflow-hidden`}
              >
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  {seg.label}
                </span>
                {seg.kb && (
                  <span className="font-mono text-mono-sm text-dark-surface-container-lowest tabular-nums truncate">
                    {seg.kb}
                  </span>
                )}
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Right Pane: Inspector (4 cols) */}
      <section className="lg:col-span-4 flex flex-col gap-gutter-lg">
        <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
          <header className="flex items-baseline justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-headline text-headline-lg text-dark-on-surface">
                {selectedWorker.name}
              </h2>
              <p className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums truncate">
                {selectedWorker.attemptMeta}
              </p>
            </div>
            <span className="font-headline text-headline-lg text-dark-on-surface tabular-nums shrink-0">
              {selectedWorker.totalSize}
            </span>
          </header>

          {/* Diagnostic & Causation Chain */}
          <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span
                className={`font-label text-label-sm uppercase ${
                  selectedWorker.diagnosticTone === 'danger'
                    ? 'text-danger'
                    : selectedWorker.diagnosticTone === 'warning'
                      ? 'text-warning'
                      : selectedWorker.diagnosticTone === 'success'
                        ? 'text-success'
                        : 'text-dark-primary'
                }`}
              >
                {selectedWorker.diagnosticBadge}
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                {selectedWorker.diagnosticCode}
              </span>
            </div>
            <p className="font-body text-body-sm text-dark-on-surface">
              {selectedWorker.diagnosticSummary}
            </p>
            <p className="font-mono text-mono-sm text-dark-on-surface-variant text-balance">
              {selectedWorker.diagnosticCause}
            </p>
          </div>

          {/* Breakdown List */}
          <div className="flex flex-col gap-gutter-md">
            {selectedWorker.breakdown.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[row.color]}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-body text-body-md truncate ${
                      row.tone === 'muted' || row.tone === 'warning'
                        ? 'text-dark-on-surface-variant'
                        : 'text-dark-on-surface'
                    }`}
                  >
                    {row.label}
                  </span>
                </div>
                <span
                  className={`font-mono tabular-nums shrink-0 ${
                    row.tone === 'warning'
                      ? 'text-mono-sm text-warning'
                      : row.tone === 'muted'
                        ? 'text-mono-sm text-dark-on-surface-variant'
                        : 'text-mono-md text-dark-on-surface-variant'
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Footer Metrics */}
          <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Prefix-stabilitet (bytes)
              </span>
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                {selectedWorker.prefixStabilityBytes}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Context savings vs baseline
              </span>
              <span className="font-mono text-mono-md text-success tabular-nums">
                {selectedWorker.contextSavings}
              </span>
            </div>
          </div>
        </article>

        {/* Bottom Summary Action Card */}
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
          <header className="flex flex-col gap-gutter-xs min-w-0">
            <h3 className="font-title text-title-sm text-dark-on-surface">
              {selectedWorker.actionTitle}
            </h3>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              {selectedWorker.actionSubtitle}
            </p>
          </header>
          <footer className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() =>
                selectedWorker.id === 'w3' ? onNavigateTab('memory') : handleOpenDiff()
              }
              className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
            >
              <span>{selectedWorker.actionButtonLabel}</span>
            </button>
          </footer>
        </article>
      </section>
    </div>
  );
}
