'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  WORKERS,
  type ObserverTabId,
  type WorkerId,
} from '@/lib/observer-data';
import { ObserverShell } from '@/components/ObserverShell';
import { ObserverModal, type ModalPayload } from '@/components/ObserverModal';
import { TimelineView } from '@/components/views/TimelineView';
import { ContextInspectorView } from '@/components/views/ContextInspectorView';
import { RetrievalInspectorView } from '@/components/views/RetrievalInspectorView';
import { ProviderInspectorView } from '@/components/views/ProviderInspectorView';
import { CompactionInspectorView } from '@/components/views/CompactionInspectorView';
import { MemoryIngestionView } from '@/components/views/MemoryIngestionView';
import { CommunicationView } from '@/components/views/CommunicationView';

export function RuntimeSuperObserverApp() {
  const prefersReducedMotion = useReducedMotion();

  const [history, setHistory] = useState<ObserverTabId[]>(['timeline']);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  const [selectedWorkerId, setSelectedWorkerId] = useState<WorkerId>('w2');
  const [iteration, setIteration] = useState<number>(4);
  const [frozen, setFrozen] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [modal, setModal] = useState<ModalPayload | null>(null);

  const activeTab = history[historyIndex] ?? 'timeline';

  const handleSelectTab = useCallback(
    (tab: ObserverTabId) => {
      if (tab === activeTab) return;
      const nextHistory = history.slice(0, historyIndex + 1);
      nextHistory.push(tab);
      setHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);
    },
    [activeTab, history, historyIndex]
  );

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const handleGoBack = useCallback(() => {
    if (canGoBack) setHistoryIndex((i) => i - 1);
  }, [canGoBack]);

  const handleGoForward = useCallback(() => {
    if (canGoForward) setHistoryIndex((i) => i + 1);
  }, [canGoForward]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 450);
  }, []);

  const selectedWorker =
    WORKERS.find((w) => w.id === selectedWorkerId) ?? WORKERS[2];

  return (
    <>
      <ObserverShell
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onGoBack={handleGoBack}
        onGoForward={handleGoForward}
        frozen={frozen}
        onToggleFreeze={() => setFrozen((prev) => !prev)}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        iteration={iteration}
        onPrevIteration={() => setIteration((i) => Math.max(3, i - 1))}
        onNextIteration={() => setIteration((i) => Math.min(5, i + 1))}
        selectedWorkerLabel={selectedWorker.name}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'timeline' && (
              <TimelineView
                selectedWorkerId={selectedWorkerId}
                onSelectWorker={setSelectedWorkerId}
                onOpenModal={setModal}
                onNavigateTab={handleSelectTab}
              />
            )}
            {activeTab === 'context' && (
              <ContextInspectorView
                iteration={iteration}
                onOpenModal={setModal}
              />
            )}
            {activeTab === 'retrieval' && (
              <RetrievalInspectorView onOpenModal={setModal} />
            )}
            {activeTab === 'provider' && (
              <ProviderInspectorView onOpenModal={setModal} />
            )}
            {activeTab === 'compaction' && (
              <CompactionInspectorView onOpenModal={setModal} />
            )}
            {activeTab === 'memory' && (
              <MemoryIngestionView onOpenModal={setModal} />
            )}
            {activeTab === 'communication' && (
              <CommunicationView onOpenModal={setModal} />
            )}
          </motion.div>
        </AnimatePresence>
      </ObserverShell>

      <ObserverModal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}
