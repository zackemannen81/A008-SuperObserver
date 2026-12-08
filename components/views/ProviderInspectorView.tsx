'use client';

import { useState } from 'react';
import { PROVIDER_CALLS } from '@/lib/observer-data';
import { SPECTRUM_BG_CLASS } from '@/lib/spectrum-styles';
import type { ModalPayload } from '@/components/ObserverModal';

interface ProviderInspectorViewProps {
  onOpenModal: (modal: ModalPayload) => void;
}

export function ProviderInspectorView({
  onOpenModal,
}: ProviderInspectorViewProps) {
  const [selectedCallId, setSelectedCallId] = useState<string>('http-9042');

  const selectedCall =
    PROVIDER_CALLS.find((c) => c.id === selectedCallId) ?? PROVIDER_CALLS[0];

  const handleOpenSafeJson = () => {
    onOpenModal({
      title: `Safe Trace Export · ${selectedCall.id}`,
      subtitle: 'Safe schema v1 · inga secrets · auth headers maskerade (RSO-10)',
      badge: selectedCall.status,
      badgeTone:
        selectedCall.status === 'OBSERVED'
          ? 'success'
          : selectedCall.status === 'FAILED'
            ? 'danger'
            : 'warning',
      summary:
        'Detta utdrag följer Safe Schema v1 och exponerar enbart observerade metadata, prefix-mått och maskerade boundary-fält utan att trigga någon provider-replay.',
      codeBlock: JSON.stringify(
        {
          schemaVersion: 'rso.safe.v1',
          captureMode: 'safe',
          callId: selectedCall.id,
          execution: selectedCall.executionId,
          httpStatus: selectedCall.httpStatus,
          diagnostics: {
            bytePrefixStability: selectedCall.bytePrefix,
            tokenPrefixStability: selectedCall.tokenPrefix,
            providerCacheHit: selectedCall.cacheHit,
          },
          redaction: {
            serializedPayload: selectedCall.payloadStatus,
            authHeaders: selectedCall.authHeaders,
          },
        },
        null,
        2
      ),
      codeLabel: 'SAFE SCHEMA V1 · JSON UTDRAG',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-provider"
      aria-labelledby="tab-provider"
      className="flex flex-col gap-gutter-lg"
    >
      {/* Provider Metrics Strip */}
      <section
        aria-label="Provider-mätvärden"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            OBSERVERADE REQUESTS
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            15 / 18 (3 opaka)
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            ACME + extern CLI-adapter
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            INPUT / OUTPUT TOKENS
          </span>
          <span className="font-mono text-mono-md text-dark-primary tabular-nums">
            412.6k / 28.9k
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            3 requests: unknown
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-primary p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-primary">
            CACHE RATIO (OBSERVERAD)
          </span>
          <span className="font-mono text-mono-md text-success tabular-nums">68.4%</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Coverage: 15 av 18 calls
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            KOSTNAD / ACCEPTERAT
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            $1.42 (observerat)
          </span>
          <span className="font-mono text-mono-sm text-warning">+$0.18 uppskattat</span>
        </article>
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Provider Call Log (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                PROVIDER DISPATCH &amp; USAGE LOG
              </h2>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                httpCallId · bytes ≠ tokens
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {PROVIDER_CALLS.map((call) => {
                const isSelected = call.id === selectedCallId;
                const badgeTone =
                  call.status === 'OBSERVED'
                    ? 'text-success'
                    : call.status === 'UNAVAILABLE'
                      ? 'text-warning'
                      : 'text-danger';
                const summaryTone =
                  call.status === 'UNAVAILABLE'
                    ? 'text-warning'
                    : call.status === 'FAILED'
                      ? 'text-danger'
                      : 'text-dark-on-surface-variant';

                return (
                  <button
                    key={call.id}
                    type="button"
                    onClick={() => setSelectedCallId(call.id)}
                    className={`w-full text-left rounded-md p-gutter-md flex items-center justify-between gap-gutter-md border transition-colors duration-120 ease-out ${
                      isSelected
                        ? 'bg-dark-surface-container-high border-dark-primary'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[call.dotColor]}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-md text-dark-on-surface truncate">
                          {call.title}
                        </span>
                        <span className={`font-body text-body-sm tabular-nums truncate ${summaryTone}`}>
                          {call.summary}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm shrink-0 whitespace-nowrap ${badgeTone}`}
                    >
                      {call.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Prefix & Boundary Inspector (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  {selectedCall.id}
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant truncate">
                  {selectedCall.executionId}
                </p>
              </div>
              <span
                className={`font-mono text-mono-md tabular-nums shrink-0 ${
                  selectedCall.httpStatusTone === 'success'
                    ? 'text-success'
                    : selectedCall.httpStatusTone === 'danger'
                      ? 'text-danger'
                      : 'text-warning'
                }`}
              >
                {selectedCall.httpStatus}
              </span>
            </header>

            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-dark-primary">
                {selectedCall.caveatTitle}
              </span>
              <p className="font-body text-body-sm text-dark-on-surface text-balance">
                {selectedCall.caveatBody}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface">
                  Byteprefix-stabilitet
                </span>
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                  {selectedCall.bytePrefix}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface">
                  Tokenprefix-stabilitet
                </span>
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                  {selectedCall.tokenPrefix}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface">
                  Provider cache hit
                </span>
                <span
                  className={`font-mono text-mono-md tabular-nums ${
                    selectedCall.cacheHitTone === 'success'
                      ? 'text-success'
                      : selectedCall.cacheHitTone === 'danger'
                        ? 'text-danger'
                        : 'text-warning'
                  }`}
                >
                  {selectedCall.cacheHit}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  Serialiserad payload
                </span>
                <span className="font-mono text-mono-sm text-warning">
                  {selectedCall.payloadStatus}
                </span>
              </div>
            </div>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Auth headers
              </span>
              <span className="font-mono text-mono-sm text-success">
                {selectedCall.authHeaders}
              </span>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-dark-on-surface">
                Exportera trace-utdrag
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Safe schema v1 · inga secrets
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleOpenSafeJson}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-120 ease-out hover:opacity-90 whitespace-nowrap"
              >
                <span>Visa JSON</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </div>
  );
}
