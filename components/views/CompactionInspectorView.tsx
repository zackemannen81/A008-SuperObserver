'use client';

import { useState } from 'react';
import { COMPACTION_FRAGMENTS, type CompactionFragment } from '@/lib/observer-data';
import type { ModalPayload } from '@/components/ObserverModal';

interface CompactionInspectorViewProps {
  onOpenModal: (modal: ModalPayload) => void;
}

export function CompactionInspectorView({
  onOpenModal,
}: CompactionInspectorViewProps) {
  const [selectedAttempt, setSelectedAttempt] = useState<'attempt-1' | 'attempt-2'>('attempt-2');

  const handleInspectFragment = (frag: CompactionFragment) => {
    onOpenModal({
      title: frag.name,
      subtitle: `${frag.meta} · ${frag.tokens}`,
      badge: frag.status,
      badgeTone: frag.status === 'BEVARAD' ? 'success' : 'danger',
      summary: frag.rationale,
      sections: [
        {
          heading: 'COMPACTION BESLUTSDATA',
          rows: [
            { label: 'Utfall', value: frag.status, tone: frag.status === 'BEVARAD' ? 'success' : 'danger' },
            { label: 'Tokenbudget-delta', value: frag.tokens },
            { label: 'Reducerarversion', value: 'compactor-v2.4' },
            { label: 'Snapshot-bindning', value: 'snap-04-b20e (rev r18)', tone: 'primary' },
          ],
        },
      ],
    });
  };

  const handleShowAttemptError = () => {
    onOpenModal({
      title: 'Attempt 1 · Valideringsfel (invalid_json_output)',
      subtitle: 'compaction_run_04 · 01:14:08 · Inget fabricerat after-state',
      badge: 'FAILED',
      badgeTone: 'danger',
      summary:
        'Attempt 1 av compaction misslyckades i schema-valideringen. Enligt RSO-01 loggas felet öppet i historiken utan att något syntetiskt after-state skapas.',
      sections: [
        {
          heading: 'FELRAPPORT',
          rows: [
            { label: 'Felkod', value: 'invalid_json_output', tone: 'danger' },
            { label: 'Före snapshot', value: 'snap-03-a91c (172.4k tok)' },
            { label: 'Efter snapshot (Attempt 1)', value: 'none (avvisad)', tone: 'danger' },
            { label: 'Återhämtning', value: 'Attempt 2 · snap-04-b20e (64.8k tok)', tone: 'success' },
          ],
        },
      ],
      codeBlock: JSON.stringify(
        {
          runId: 'compaction_run_04',
          attempt: 1,
          timestamp: '01:14:08',
          status: 'compaction.failed',
          error: 'invalid_json_output',
          validationPath: '$.preservedFragments[2].sha256',
          afterStateCreated: false,
          recoveredByAttempt: 2,
        },
        null,
        2
      ),
      codeLabel: 'ATTEMPT 1 · RÅ FELRAPPORT',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-compaction"
      aria-labelledby="tab-compaction"
      className="flex flex-col gap-gutter-lg"
    >
      {/* Compaction Summary Strip */}
      <section
        aria-label="Compaction-översikt"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            FÖRE SNAPSHOT
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            172.4k / 200k tok
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            snap-03-a91c · rev r18
          </span>
        </article>

        <button
          type="button"
          onClick={() => setSelectedAttempt('attempt-1')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedAttempt === 'attempt-1'
              ? 'border-danger'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span className="font-label text-label-sm uppercase text-danger">
            ATTEMPT 1 · MISSLYCKAD
          </span>
          <span className="font-mono text-mono-md text-danger">compaction.failed</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            invalid_json_output · inget after-state
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedAttempt('attempt-2')}
          className={`text-left rounded-lg bg-dark-surface-container border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
            selectedAttempt === 'attempt-2'
              ? 'border-dark-primary'
              : 'border-dark-outline-variant hover:border-dark-outline'
          }`}
        >
          <span className="font-label text-label-sm uppercase text-dark-primary">
            ATTEMPT 2 · VALIDATION OK
          </span>
          <span className="font-mono text-mono-md text-success tabular-nums">
            64.8k / 200k tok
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            snap-04-b20e · -62.4%
          </span>
        </button>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            FRAGMENTUTFALL
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            19 bevarade · 14 droppade
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Revisionsbundna referenser
          </span>
        </article>
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left/Center (8 cols) */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Before vs After Proportional Comparison */}
          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-baseline justify-between gap-gutter-md">
              <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                FÖRE / EFTER REDUCERING (TOKENS)
              </h2>
              <span className="font-mono text-mono-sm text-success tabular-nums">
                Sparat: 107.6k tok
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Före (snap-03-a91c)
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums">
                  172,400 tok (86.2%)
                </span>
              </div>
              <div className="grid grid-cols-12 gap-gutter-xs h-8 bg-dark-surface-container-lowest p-gutter-xs rounded-md border border-dark-outline-variant">
                <div className="col-span-4 rounded-sm bg-spectrum-violet" />
                <div className="col-span-4 rounded-sm bg-spectrum-sky" />
                <div className="col-span-2 rounded-sm bg-spectrum-emerald" />
                <div className="col-span-1 rounded-sm bg-spectrum-amber" />
                <div className="col-span-1" />
              </div>

              <div className="flex items-center justify-between pt-gutter-xs">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Efter (snap-04-b20e · Attempt 2)
                </span>
                <span className="font-mono text-mono-sm text-success tabular-nums">
                  64,800 tok (32.4%)
                </span>
              </div>
              <div className="grid grid-cols-12 gap-gutter-xs h-8 bg-dark-surface-container-lowest p-gutter-xs rounded-md border border-dark-outline-variant">
                <div className="col-span-2 rounded-sm bg-spectrum-violet" />
                <div className="col-span-1 rounded-sm bg-spectrum-sky" />
                <div className="col-span-1 rounded-sm bg-spectrum-emerald" />
                <div className="col-span-8" />
              </div>
            </div>
          </article>

          {/* Preserved & Dropped Fragments */}
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <h2 className="font-headline text-headline-md text-dark-on-surface">
                Bevarade &amp; droppade fragment
              </h2>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                RSO-01 · Read-only
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {COMPACTION_FRAGMENTS.map((frag) => {
                const isPreserved = frag.status === 'BEVARAD';
                return (
                  <button
                    key={frag.id}
                    type="button"
                    onClick={() => handleInspectFragment(frag)}
                    className="w-full text-left rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container-high hover:border-dark-outline transition-colors duration-120 ease-out"
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container-high font-mono text-mono-sm shrink-0 ${
                          isPreserved ? 'text-success' : 'text-danger'
                        }`}
                      >
                        {frag.status}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-md text-dark-on-surface truncate">
                          {frag.name}
                        </span>
                        <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                          {frag.meta}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-mono-md tabular-nums shrink-0 ${
                        isPreserved ? 'text-dark-on-surface-variant' : 'text-danger'
                      }`}
                    >
                      {frag.tokens}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Attempt Log Inspector (4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-baseline justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  Attempt Log
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  compaction_run_04 · 2 attempts
                </p>
              </div>
              <span className="font-mono text-mono-md text-success">RECOVERED</span>
            </header>

            <button
              type="button"
              onClick={() => setSelectedAttempt('attempt-1')}
              className={`w-full text-left rounded-md bg-dark-surface-container-low border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
                selectedAttempt === 'attempt-1'
                  ? 'border-danger'
                  : 'border-dark-outline-variant hover:border-dark-outline'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-danger">
                  ATTEMPT 1 · FAILED
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  01:14:08
                </span>
              </div>
              <p className="font-body text-body-sm text-dark-on-surface text-balance">
                Validering misslyckades (
                <span className="font-mono text-danger">invalid_json_output</span>). Historiken
                visar misslyckandet utan fabricerat after-state.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedAttempt('attempt-2')}
              className={`w-full text-left rounded-md bg-dark-surface-container-low border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-120 ease-out ${
                selectedAttempt === 'attempt-2'
                  ? 'border-dark-primary'
                  : 'border-dark-outline-variant hover:border-dark-outline'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-success">
                  ATTEMPT 2 · VALIDATED
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  01:14:19
                </span>
              </div>
              <p className="font-body text-body-sm text-dark-on-surface text-balance">
                Schema-validering godkänd. Ny snapshot{' '}
                <span className="font-mono text-dark-primary">snap-04-b20e</span> bunden till rev
                r18.
              </p>
            </button>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Reducerarversion
                </span>
                <span className="font-mono text-mono-md text-dark-on-surface">compactor-v2.4</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Observer-mutation
                </span>
                <span className="font-mono text-mono-sm text-success">none (read-only)</span>
              </div>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-dark-on-surface">
                Rå JSON-validering
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Inspektera Attempt 1 felrapport
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleShowAttemptError}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
              >
                <span>Visa fel</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
