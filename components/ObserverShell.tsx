'use client';

import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Radar,
  PauseCircle,
  PlayCircle,
  RefreshCw,
} from 'lucide-react';
import { OBSERVER_TABS, type ObserverTabId } from '@/lib/observer-data';

interface ObserverShellProps {
  activeTab: ObserverTabId;
  onSelectTab: (tab: ObserverTabId) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
  frozen: boolean;
  onToggleFreeze: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  iteration: number;
  onPrevIteration: () => void;
  onNextIteration: () => void;
  selectedWorkerLabel: string;
  children: React.ReactNode;
}

const FOOTER_TEXT: Record<ObserverTabId, { left: string; right: string }> = {
  timeline: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Inga extra modellrequests',
    right: 'A008_DEBUG_TRACE=safe · Buffer 14.2 / 64.0 MB',
  },
  context: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Separerade ytor (RSO-04)',
    right: 'A008_DEBUG_TRACE=safe · Digest verifierad',
  },
  retrieval: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Ej simulerade scores (RSO-03)',
    right: 'A008_DEBUG_TRACE=safe · 18 kandidater',
  },
  provider: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Ingen provider-replay (RSO-12)',
    right: 'A008_DEBUG_TRACE=safe · 15/18 observed',
  },
  compaction: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Ingen auto-reducering',
    right: 'A008_DEBUG_TRACE=safe · snap-04-b20e',
  },
  memory: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Svar och memory separata',
    right: 'A008_DEBUG_TRACE=safe · rev r18 → r19',
  },
  communication: {
    left: 'Runtime Super Observer v0.1 · Read-Only (RSO-01) · Scope-bunden åtkomst (RSO-02)',
    right: 'A008_DEBUG_TRACE=safe · 4 workers',
  },
};

export function ObserverShell({
  activeTab,
  onSelectTab,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  frozen,
  onToggleFreeze,
  onRefresh,
  isRefreshing,
  iteration,
  onPrevIteration,
  onNextIteration,
  selectedWorkerLabel,
  children,
}: ObserverShellProps) {
  const footer = FOOTER_TEXT[activeTab];
  const iterStr = String(iteration).padStart(2, '0');
  const prevIterStr = String(Math.max(3, iteration - 1)).padStart(2, '0');
  const nextIterStr = String(Math.min(5, iteration + 1)).padStart(2, '0');

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      {/* Top Application Bar */}
      <header className="border-b border-dark-outline-variant bg-dark-surface-container-low px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={onGoBack}
              disabled={!canGoBack}
              aria-label="Föregående vy"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant transition-colors duration-120 ease-out hover:text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onGoForward}
              disabled={!canGoForward}
              aria-label="Nästa vy"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant transition-colors duration-120 ease-out hover:text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Brödsmulor" className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-dark-primary text-dark-on-primary shrink-0">
              <Radar className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-title-sm text-dark-on-surface-variant whitespace-nowrap">
              A008
            </span>
            <span className="text-dark-on-surface-variant" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-mono-md text-dark-on-surface-variant whitespace-nowrap hidden sm:inline">
              root-run-84f2
            </span>
            <span className="text-dark-on-surface-variant hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="font-headline text-title-sm text-dark-on-surface whitespace-nowrap truncate">
              task-r18-audit
            </span>
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span
            role="status"
            className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-label text-label-sm whitespace-nowrap ${
              frozen ? 'text-warning' : 'text-success'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${frozen ? 'bg-warning' : 'bg-success'}`}
              aria-hidden="true"
            />
            <span>{frozen ? 'FRYST' : 'LIVE'}</span>
          </span>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm whitespace-nowrap"
          >
            <span>CAPTURE: SAFE</span>
          </span>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-mono text-mono-sm tabular-nums whitespace-nowrap"
          >
            <span>Coverage 94.2%</span>
          </span>

          <button
            type="button"
            onClick={onToggleFreeze}
            className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md border font-label text-label-lg transition-colors duration-120 ease-out whitespace-nowrap shrink-0 ${
              frozen
                ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                : 'bg-dark-surface-container-high text-dark-on-surface border-dark-outline-variant hover:bg-dark-surface-container-highest'
            }`}
          >
            {frozen ? (
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
            ) : (
              <PauseCircle className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{frozen ? 'Återuppta live' : 'Frys markör'}</span>
          </button>

          <button
            type="button"
            onClick={onRefresh}
            aria-label="Uppdatera observation"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant transition-colors duration-120 ease-out hover:text-dark-on-surface hover:bg-dark-surface-container-high shrink-0"
          >
            <RefreshCw
              className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-dark-primary' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Main Workbench */}
      <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Pill Tab Bar + Contextual Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            role="tablist"
            aria-label="Observationsvyer"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {OBSERVER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-gutter-lg py-gutter-sm rounded-md font-label text-label-lg transition-colors duration-120 ease-out whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right Context Info + Iteration Stepper */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            {activeTab === 'timeline' && (
              <>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  Turn {iterStr} · 388 tool calls · 2h 17m 34s
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={onPrevIteration}
                    disabled={iteration <= 3}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
                  >
                    &lt; Föreg. iter
                  </button>
                  <button
                    type="button"
                    onClick={onNextIteration}
                    disabled={iteration >= 5}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
                  >
                    Nästa iter &gt;
                  </button>
                </div>
              </>
            )}

            {activeTab === 'context' && (
              <>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                  {selectedWorkerLabel} · Iteration {iterStr} · attempt-03
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={onPrevIteration}
                    disabled={iteration <= 3}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
                  >
                    &lt; Iter {prevIterStr}
                  </button>
                  <button
                    type="button"
                    onClick={onNextIteration}
                    disabled={iteration >= 5}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface hover:bg-dark-surface-container-high disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
                  >
                    Iter {nextIterStr} &gt;
                  </button>
                </div>
              </>
            )}

            {activeTab === 'retrieval' && (
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                retrievalId: ret-84f2-{iterStr} · Worker 2
              </span>
            )}

            {activeTab === 'provider' && (
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                18 model calls (separat från 388 tool calls)
              </span>
            )}

            {activeTab === 'compaction' && (
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                Reducer: compactor-v2.4 · Trigger: budget_85%
              </span>
            )}

            {activeTab === 'memory' && (
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                Revision: r18 → r19 · Worker 3 (Efterarbete)
              </span>
            )}

            {activeTab === 'communication' && (
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                Master + 4 Workers · Operatörs-globalvy (ej Master-vy)
              </span>
            )}
          </div>
        </div>

        {/* Active Panel Content */}
        {children}
      </main>

      {/* Footer Status Strip */}
      <footer className="border-t border-dark-outline-variant bg-dark-surface-container-low px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-mono text-mono-sm text-dark-on-surface-variant">
          {footer.left}
        </span>
        <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
          {footer.right}
        </span>
      </footer>
    </div>
  );
}
