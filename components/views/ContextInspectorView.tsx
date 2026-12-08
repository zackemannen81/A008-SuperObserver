'use client';

import { useState } from 'react';
import {
  ITERATION_SNAPSHOTS,
  type DiffFilterKind,
  type DiffRowItem,
} from '@/lib/observer-data';
import type { ModalPayload } from '@/components/ObserverModal';

interface ContextInspectorViewProps {
  iteration: number;
  onOpenModal: (modal: ModalPayload) => void;
}

export function ContextInspectorView({
  iteration,
  onOpenModal,
}: ContextInspectorViewProps) {
  const [filter, setFilter] = useState<DiffFilterKind>('all');
  const [selectedSurface, setSelectedSurface] = useState<'A' | 'B' | 'C' | 'D' | 'E'>('C');

  const snapshot = ITERATION_SNAPSHOTS[iteration] ?? ITERATION_SNAPSHOTS[4];

  const counts = {
    all: snapshot.diffs.length,
    added: snapshot.diffs.filter((d) => d.kind === 'added').length,
    removed: snapshot.diffs.filter((d) => d.kind === 'removed').length,
    changed: snapshot.diffs.filter((d) => d.kind === 'changed').length,
  };

  const visibleDiffs =
    filter === 'all'
      ? snapshot.diffs
      : snapshot.diffs.filter((row) => row.kind === filter);

  const handleInspectDiffRow = (row: DiffRowItem) => {
    onOpenModal({
      title: row.title,
      subtitle: `${snapshot.baseSnap} → ${snapshot.currentSnap} · Iteration ${String(
        snapshot.iteration
      ).padStart(2, '0')}`,
      badge: row.badge,
      badgeTone:
        row.badgeTone === 'success'
          ? 'success'
          : row.badgeTone === 'danger'
            ? 'danger'
            : row.badgeTone === 'warning'
              ? 'warning'
              : 'primary',
      summary: row.detailSummary,
      sections: [
        {
          heading: 'METADATA FÖRST (RSO-07)',
          rows: [
            { label: 'Orsak / Reason', value: row.reason },
            { label: 'Storleksdelta', value: row.delta, tone: row.deltaTone },
            { label: 'Envelope Digest', value: snapshot.digest, tone: 'primary' },
          ],
        },
      ],
    });
  };

  const handleCompareWorker1 = () => {
    onOpenModal({
      title: 'Jämförelse: Worker 1 vs. Worker 2 Envelope',
      subtitle: 'Jaccard-overlap: 0.42 (fragment-ID) · RSO-02 Isoleringskontroll',
      badge: '0.42 JACCARD',
      badgeTone: 'primary',
      summary:
        'Worker 1 (ContextBuilder, 118.4 KB) och Worker 2 (ProtocolAdapter, 142.8 KB) delar enbart gemensamma charter-ankare. Inga korsläckta arbetsytefragment observerades.',
      sections: [
        {
          heading: 'FRAGMENTJÄMFÖRELSE',
          rows: [
            { label: 'Worker 1 (ContextBuilder)', value: '118.4 KB · rev r18', tone: 'success' },
            { label: 'Worker 2 (ProtocolAdapter)', value: '142.8 KB · rev r17 !', tone: 'danger' },
            { label: 'Gemensamma ankarfragment', value: '5 st (charter + system)' },
            { label: 'Exklusiva för Worker 1', value: '9 st (context_build)' },
            { label: 'Exklusiva för Worker 2', value: '6 st (inkl. r17 protocol)', tone: 'warning' },
          ],
        },
      ],
      codeBlock: JSON.stringify(
        {
          jaccardOverlap: 0.42,
          worker1: { revision: 'r18', sizeKb: 118.4, fragments: 14 },
          worker2: { revision: 'r17', sizeKb: 142.8, fragments: 11 },
          crossLeakage: 0,
        },
        null,
        2
      ),
      codeLabel: 'DIFF-MATRIS · READ-ONLY',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-context"
      aria-labelledby="tab-context"
      className="flex flex-col gap-gutter-lg"
    >
      {/* RSO-04: Five Strictly Separated Context Surfaces */}
      <section
        aria-label="RSO-04 Separerade kontextytor"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md"
      >
        <button
          type="button"
          onClick={() => setSelectedSurface('A')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedSurface === 'A'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span
            className={`font-label text-label-sm uppercase ${
              selectedSurface === 'A' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            (A) PERSISTENT STATE
          </span>
          <span className="font-mono text-mono-md text-dark-primary tabular-nums">
            rev-2026-r18
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Auktoritativ bas i repo
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedSurface('B')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedSurface === 'B'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span
            className={`font-label text-label-sm uppercase ${
              selectedSurface === 'B' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            (B) KANDIDATER &amp; URVAL
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            {snapshot.candidatesSummary}
          </span>
          <span className="font-body text-body-sm text-danger">
            {snapshot.excludedSummary}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedSurface('C')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedSurface === 'C'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span
            className={`font-label text-label-sm uppercase ${
              selectedSurface === 'C' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            (C) CONTEXT ENVELOPE
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            {snapshot.envelopeKb} · {snapshot.envelopeTok}
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            {snapshot.digest}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedSurface('D')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedSurface === 'D'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span
            className={`font-label text-label-sm uppercase ${
              selectedSurface === 'D' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            (D) SERIALISERAD REQUEST
          </span>
          <span className="font-mono text-mono-md text-warning">redacted</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Safe mode / opak CLI
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedSurface('E')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedSurface === 'E'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span
            className={`font-label text-label-sm uppercase ${
              selectedSurface === 'E' ? 'text-dark-primary' : 'text-dark-on-surface-variant'
            }`}
          >
            (E) OBSERVERAD USAGE
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            {snapshot.inputTokens}
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            cached: unknown
          </span>
        </button>
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left/Center (8 cols) */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Proportional Treemap Strip */}
          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-baseline justify-between gap-gutter-md">
              <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                SEGMENTSAMMANSÄTTNING · ITERATION {String(snapshot.iteration).padStart(2, '0')}
              </h2>
              <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums">
                Budget: {snapshot.budgetUsedKb} ({snapshot.budgetPercent})
              </span>
            </header>

            <div className="grid grid-cols-12 gap-gutter-xs h-12 bg-dark-surface-container-lowest p-gutter-xs rounded-md border border-dark-outline-variant">
              <div className="col-span-4 rounded-sm bg-spectrum-violet p-gutter-xs flex flex-col justify-between overflow-hidden">
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  Context envelope
                </span>
                <span className="font-mono text-mono-sm text-dark-surface-container-lowest tabular-nums truncate">
                  48.2 KB
                </span>
              </div>
              <div className="col-span-3 rounded-sm bg-spectrum-sky p-gutter-xs flex flex-col justify-between overflow-hidden">
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  History
                </span>
                <span className="font-mono text-mono-sm text-dark-surface-container-lowest tabular-nums truncate">
                  36.1 KB
                </span>
              </div>
              <div className="col-span-2 rounded-sm bg-spectrum-emerald p-gutter-xs flex flex-col justify-between overflow-hidden">
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  Tools
                </span>
                <span className="font-mono text-mono-sm text-dark-surface-container-lowest tabular-nums truncate">
                  28.4 KB
                </span>
              </div>
              <div className="col-span-2 rounded-sm bg-spectrum-amber p-gutter-xs flex flex-col justify-between overflow-hidden">
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  System
                </span>
                <span className="font-mono text-mono-sm text-dark-surface-container-lowest tabular-nums truncate">
                  19.5 KB
                </span>
              </div>
              <div className="col-span-1 rounded-sm bg-spectrum-coral p-gutter-xs flex flex-col justify-between overflow-hidden">
                <span className="font-label text-label-sm text-dark-surface-container-lowest font-semibold truncate">
                  Delta
                </span>
              </div>
            </div>
          </article>

          {/* Snapshot Diff Panel */}
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-dark-on-surface">
                  Snapshot-diff: Iter {String(snapshot.iteration - 1).padStart(2, '0')} → Iter{' '}
                  {String(snapshot.iteration).padStart(2, '0')}
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  Bas: {snapshot.baseSnap} → Aktuell: {snapshot.currentSnap} · Metadata först
                  (RSO-07)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {(
                  [
                    { key: 'all', label: `Alla (${counts.all})` },
                    { key: 'added', label: `Tillkommet (${counts.added})` },
                    { key: 'removed', label: `Borttaget (${counts.removed})` },
                    { key: 'changed', label: `Förändrat (${counts.changed})` },
                  ] as const
                ).map((tab) => {
                  const isActive = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilter(tab.key)}
                      className={`px-gutter-md py-gutter-xs rounded-md font-label text-label-sm transition-colors duration-120 ease-out whitespace-nowrap ${
                        isActive
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'bg-dark-surface-container-high text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {visibleDiffs.map((row) => {
                const badgeTone =
                  row.badgeTone === 'success'
                    ? 'text-success'
                    : row.badgeTone === 'danger'
                      ? 'text-danger'
                      : row.badgeTone === 'warning'
                        ? 'text-warning'
                        : 'text-dark-on-surface-variant';
                const deltaTone =
                  row.deltaTone === 'success'
                    ? 'text-success'
                    : row.deltaTone === 'danger'
                      ? 'text-danger'
                      : 'text-warning';

                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => handleInspectDiffRow(row)}
                    className="w-full text-left rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container-high hover:border-dark-outline transition-colors duration-120 ease-out"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container-high font-mono text-mono-sm whitespace-nowrap shrink-0 ${badgeTone}`}
                      >
                        {row.badge}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-mono text-mono-md truncate ${
                            row.titleMuted
                              ? 'text-dark-on-surface-variant'
                              : 'text-dark-on-surface'
                          }`}
                        >
                          {row.title}
                        </span>
                        <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                          {row.reason}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono tabular-nums shrink-0 ${
                        row.delta === 'unavailable' ? 'text-mono-sm' : 'text-mono-md'
                      } ${deltaTone}`}
                    >
                      {row.delta}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Segment Breakdown & Prefix Diagnostics (4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-baseline justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">Envelope</h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  canonical-structured · verifierad
                </p>
              </div>
              <span className="font-headline text-headline-lg text-dark-on-surface tabular-nums">
                {snapshot.envelopeKb}
              </span>
            </header>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-violet" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    ContextProjection
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  48.2 KB · 12.1k tok
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-sky" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Append-only Historik
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  36.1 KB · 9.4k tok
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-emerald" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Tools (14 scheman)
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  28.4 KB · 7.2k tok
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-amber" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Systeminstruktioner
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  19.5 KB · 4.9k tok
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-coral" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Delta-tillägg
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  10.6 KB · 2.8k tok
                </span>
              </div>
            </div>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Byteprefix-stabilitet
                </span>
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                  {snapshot.bytePrefix}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Tokenprefix-stabilitet
                </span>
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                  {snapshot.tokenPrefix}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Provider cache hit
                </span>
                <span className="font-mono text-mono-sm text-warning">unknown</span>
              </div>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-dark-on-surface">
                Jämför med Worker 1
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Jaccard-overlap: 0.42 (fragment-ID)
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleCompareWorker1}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
              >
                <span>Jämför</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
