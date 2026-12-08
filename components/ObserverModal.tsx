'use client';

import { useEffect } from 'react';
import { X, Copy, Check, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export interface ModalPayload {
  title: string;
  subtitle: string;
  badge?: string;
  badgeTone?: 'primary' | 'danger' | 'warning' | 'success';
  summary?: string;
  sections?: {
    heading: string;
    rows: { label: string; value: string; tone?: 'default' | 'success' | 'danger' | 'warning' | 'primary' }[];
  }[];
  codeBlock?: string;
  codeLabel?: string;
}

interface ObserverModalProps {
  modal: ModalPayload | null;
  onClose: () => void;
}

export function ObserverModal({ modal, onClose }: ObserverModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const badgeToneClass =
    modal.badgeTone === 'danger'
      ? 'text-danger border-danger/40 bg-dark-error-container/50'
      : modal.badgeTone === 'warning'
        ? 'text-warning border-warning/40 bg-dark-tertiary-container/60'
        : modal.badgeTone === 'success'
          ? 'text-success border-success/40 bg-dark-surface-container-high'
          : 'text-dark-primary border-dark-primary/40 bg-dark-primary-container/60';

  const handleCopy = async () => {
    if (!modal.codeBlock) return;
    try {
      await navigator.clipboard.writeText(modal.codeBlock);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="observer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-container-lowest/80 backdrop-blur-xs p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-lg bg-dark-surface-container border border-dark-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-gutter-xl py-gutter-lg border-b border-dark-outline-variant bg-dark-surface-container-low flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <h2
                id="observer-modal-title"
                className="font-headline text-headline-md text-dark-on-surface"
              >
                {modal.title}
              </h2>
              {modal.badge && (
                <span
                  className={`px-gutter-sm py-gutter-xs rounded-full border font-mono text-mono-sm ${badgeToneClass}`}
                >
                  {modal.badge}
                </span>
              )}
            </div>
            <p className="font-mono text-mono-sm text-dark-on-surface-variant">
              {modal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Stäng inspektörsmodal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg">
          {modal.summary && (
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md">
              <p className="font-body text-body-sm text-dark-on-surface leading-relaxed">
                {modal.summary}
              </p>
            </div>
          )}

          {modal.sections?.map((section) => (
            <div key={section.heading} className="flex flex-col gap-gutter-sm">
              <h3 className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                {section.heading}
              </h3>
              <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant divide-y divide-dark-outline-variant">
                {section.rows.map((row) => {
                  const toneClass =
                    row.tone === 'success'
                      ? 'text-success'
                      : row.tone === 'danger'
                        ? 'text-danger'
                        : row.tone === 'warning'
                          ? 'text-warning'
                          : row.tone === 'primary'
                            ? 'text-dark-primary'
                            : 'text-dark-on-surface';
                  return (
                    <div
                      key={row.label}
                      className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md"
                    >
                      <span className="font-body text-body-sm text-dark-on-surface-variant">
                        {row.label}
                      </span>
                      <span className={`font-mono text-mono-sm tabular-nums text-right ${toneClass}`}>
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {modal.codeBlock && (
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                  {modal.codeLabel ?? 'SAFE SCHEMA V1 · READ-ONLY'}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-dark-surface-container-high border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface hover:bg-dark-surface-container-highest transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" />
                      <span>Kopierad</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopiera</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant p-gutter-md font-mono text-mono-sm text-dark-on-surface overflow-x-auto leading-relaxed">
                {modal.codeBlock}
              </pre>
            </div>
          )}
        </div>

        <footer className="px-gutter-xl py-gutter-md border-t border-dark-outline-variant bg-dark-surface-container-low flex items-center justify-between gap-gutter-md">
          <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-dark-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5 text-success" />
            <span>RSO-01 Read-Only · Inga mutationer tillåtna</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-xs rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Stäng
          </button>
        </footer>
      </div>
    </div>
  );
}
