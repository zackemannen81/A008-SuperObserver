'use client';

import { useState } from 'react';
import { COMMUNICATION_EVENTS, type CommunicationEvent } from '@/lib/observer-data';
import { SPECTRUM_BG_CLASS } from '@/lib/spectrum-styles';
import type { ModalPayload } from '@/components/ObserverModal';

interface CommunicationViewProps {
  onOpenModal: (modal: ModalPayload) => void;
}

export function CommunicationView({ onOpenModal }: CommunicationViewProps) {
  const [selectedEventId, setSelectedEventId] = useState<string>('msg-041');

  const selectedEvent: CommunicationEvent =
    COMMUNICATION_EVENTS.find((e) => e.id === selectedEventId) ??
    COMMUNICATION_EVENTS[0];

  const handleCompareRouting = () => {
    onOpenModal({
      title: 'Relay vs. Direct Routing · Charter-jämförelse',
      subtitle: 'Frysta chartrar · RSO-02 & RSO-T07 Need-to-know',
      badge: 'ISOLERAD',
      badgeTone: 'success',
      summary:
        'Master-noden använder Relay-routing via sammanfattade receipts för att förhindra kontextläckage från Worker 1–4. Direct handoff mellan Worker 1 och Worker 3 begränsas till verifierade causationId-referenser.',
      sections: [
        {
          heading: 'ROUTING-JÄMFÖRELSE',
          rows: [
            { label: 'Master → Worker 1–4', value: 'Relay via fryst charter', tone: 'success' },
            { label: 'Worker 1 ↔ Worker 3 (handoff-03)', value: 'Direct via causationId', tone: 'primary' },
            { label: 'msg-041 (Master → Worker 2)', value: 'Levererad, ej konsumerad', tone: 'warning' },
            { label: 'Korsläckage till Master-context', value: '0 fragment', tone: 'success' },
          ],
        },
      ],
      codeBlock: JSON.stringify(
        {
          routingMode: 'charter_enforced_relay',
          isolationPolicy: 'RSO-02 / RSO-T07',
          workerOverlapJaccard: 0.42,
          unauthorizedExposures: 0,
          pendingUnconsumedMessages: ['msg-041'],
        },
        null,
        2
      ),
      codeLabel: 'CHARTER ISOLATION AUDIT',
    });
  };

  return (
    <div
      role="tabpanel"
      id="panel-communication"
      aria-labelledby="tab-communication"
      className="flex flex-col gap-gutter-lg"
    >
      {/* Multi-Agent Coordination Metrics Strip */}
      <section
        aria-label="Koordinationsmätvärden"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            DELEGATIONS
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            4 aktiva slots
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Master → Worker 1–4
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            BLOCKERAD TID (UNION)
          </span>
          <span className="font-mono text-mono-md text-warning tabular-nums">18m 42s</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Dependency wait (utan överlapp)
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            MASTER-INTERVENTIONER
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            4 routing-beslut
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            2 model · 2 deterministiska
          </span>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-primary p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-dark-primary">
            REWORK / SUPERSEDE
          </span>
          <span className="font-mono text-mono-md text-danger tabular-nums">
            1 task (r17 → r18)
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Kräver verifierad orsakskedja
          </span>
        </article>
      </section>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Message & Causation Log (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <h2 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                MEDDELANDEN, HANDOFF &amp; DEPENDENCY
              </h2>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                send → delivery → consumption
              </span>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              {COMMUNICATION_EVENTS.map((ev) => {
                const isSelected = ev.id === selectedEventId;
                const badgeColor =
                  ev.status === 'NOT CONSUMED'
                    ? 'text-warning'
                    : ev.status === 'CAUSATION'
                      ? 'text-dark-on-surface-variant'
                      : 'text-success';

                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedEventId(ev.id)}
                    className={`w-full text-left rounded-md p-gutter-md flex items-center justify-between gap-gutter-md border transition-colors duration-120 ease-out ${
                      isSelected
                        ? 'bg-dark-surface-container-high border-dark-primary'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${SPECTRUM_BG_CLASS[ev.dotColor]}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-mono-md text-dark-on-surface truncate">
                          {ev.title}
                        </span>
                        <span
                          className={`font-body text-body-sm truncate ${
                            ev.status === 'NOT CONSUMED'
                              ? 'text-warning'
                              : 'text-dark-on-surface-variant'
                          }`}
                        >
                          {ev.subtitle}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm shrink-0 whitespace-nowrap ${badgeColor}`}
                    >
                      {ev.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Pane: Envelope Isolation & Scope Inspector (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <header className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  Isolering
                </h2>
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  RSO-02 &amp; RSO-T07 · Need-to-know
                </p>
              </div>
              <span className="font-mono text-mono-md text-success">ISOLERAD</span>
            </header>

            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-dark-primary">
                STRIKT ÅTSKILD MASTERVY
              </span>
              <p className="font-body text-body-sm text-dark-on-surface text-balance">
                Master ser endast sammanfattade receipts. Worker 1 och Worker 2 har separata
                envelopes utan korsläckage till Master-context.
              </p>
            </div>

            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                VALD HÄNDELSE · {selectedEvent.id}
              </span>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                {selectedEvent.detail}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-violet" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Worker 1 Envelope
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  118.4 KB (scoped)
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-coral" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Worker 2 Envelope
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  142.8 KB (scoped)
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-spectrum-sky" aria-hidden="true" />
                  <span className="font-body text-body-md text-dark-on-surface">
                    Context overlap (W1 ↔ W2)
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                  0.42 Jaccard
                </span>
              </div>
            </div>

            <div className="mt-auto pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Otillåten exponering
              </span>
              <span className="font-mono text-mono-md text-success">0 fragment</span>
            </div>
          </article>

          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-dark-on-surface">
                Relay vs. Direct Routing
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Jämför med frysta chartrar
              </p>
            </header>
            <footer>
              <button
                type="button"
                onClick={handleCompareRouting}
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
