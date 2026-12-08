export type ObserverTabId =
  | 'timeline'
  | 'context'
  | 'retrieval'
  | 'provider'
  | 'compaction'
  | 'memory'
  | 'communication';

export interface TabDefinition {
  id: ObserverTabId;
  label: string;
}

export const OBSERVER_TABS: TabDefinition[] = [
  { id: 'timeline', label: 'Tidslinje' },
  { id: 'context', label: 'Context' },
  { id: 'retrieval', label: 'Retrieval' },
  { id: 'provider', label: 'Provider' },
  { id: 'compaction', label: 'Compaction' },
  { id: 'memory', label: 'Memory' },
  { id: 'communication', label: 'Kommunikation' },
];

export type WorkerId = 'master' | 'w1' | 'w2' | 'w3' | 'w4';

export type SpectrumColor =
  | 'spectrum-violet'
  | 'spectrum-sky'
  | 'spectrum-emerald'
  | 'spectrum-amber'
  | 'spectrum-coral'
  | 'dark-outline';

export interface SwimlaneBlock {
  colSpan: number;
  color: SpectrumColor | null;
  label: string;
  title?: string;
  detail?: string;
}

export interface BreakdownItem {
  label: string;
  value: string;
  color: SpectrumColor;
  tone?: 'default' | 'muted' | 'warning';
}

export interface ContextProportionSegment {
  label: string;
  kb: string;
  colSpan: number;
  color: SpectrumColor;
}

export interface WorkerNodeData {
  id: WorkerId;
  name: string;
  role: string;
  revisionLabel: string;
  revisionTone: 'primary' | 'muted' | 'danger' | 'warning';
  dotColor: SpectrumColor;
  laneTitle: string;
  laneMeta: string;
  laneMetaTone: 'muted' | 'danger' | 'warning';
  blocks: SwimlaneBlock[];
  totalSize: string;
  totalTokens: string;
  attemptMeta: string;
  diagnosticBadge: string;
  diagnosticCode: string;
  diagnosticTone: 'danger' | 'warning' | 'success' | 'primary';
  diagnosticSummary: string;
  diagnosticCause: string;
  breakdown: BreakdownItem[];
  prefixStabilityBytes: string;
  contextSavings: string;
  proportions: ContextProportionSegment[];
  actionTitle: string;
  actionSubtitle: string;
  actionButtonLabel: string;
}

export const WORKERS: WorkerNodeData[] = [
  {
    id: 'master',
    name: 'Master',
    role: 'a008.coordinator',
    revisionLabel: 'r18',
    revisionTone: 'primary',
    dotColor: 'spectrum-sky',
    laneTitle: 'Master',
    laneMeta: '4 interventioner',
    laneMetaTone: 'muted',
    blocks: [
      { colSpan: 2, color: 'spectrum-violet', label: 'ctx', title: 'Context build · 18.4 KB' },
      { colSpan: 3, color: 'spectrum-sky', label: 'llm', title: 'Model dispatch · http-9042' },
      { colSpan: 2, color: 'spectrum-amber', label: 'wait', title: 'Delegation wait · 6m 12s' },
      { colSpan: 3, color: 'spectrum-sky', label: 'llm', title: 'Model review · http-9048' },
      { colSpan: 2, color: 'spectrum-emerald', label: 'done', title: 'Commit · rev r18' },
    ],
    totalSize: '96.4 KB',
    totalTokens: '24.8k tok',
    attemptMeta: 'attempt-01 · traceId tr-84f2-01',
    diagnosticBadge: 'AUKTORITATIV KOORDINATOR',
    diagnosticCode: 'RSO-02',
    diagnosticTone: 'success',
    diagnosticSummary:
      'Master arbetar mot auktoritativ revision r18 och ser endast sammanfattade receipts utan rå worker-context.',
    diagnosticCause: 'Isolering verifierad: 0 otillåtna korsreferenser till Worker 1–4.',
    breakdown: [
      { label: 'Coordinator Charter', value: '32.0 KB', color: 'spectrum-violet' },
      { label: 'Delegation Receipts', value: '28.4 KB', color: 'spectrum-sky' },
      { label: 'Routing Tool-scheman (6 st)', value: '18.2 KB', color: 'spectrum-emerald' },
      { label: 'Systeminstruktioner', value: '17.8 KB', color: 'spectrum-amber' },
      { label: 'Provider-payload (ACME)', value: 'observed', color: 'dark-outline', tone: 'muted' },
      { label: 'Cached input tokens', value: '74.0% (25.2k)', color: 'spectrum-sky' },
    ],
    prefixStabilityBytes: '91.2%',
    contextSavings: '38.6%',
    proportions: [
      { label: 'Envelope', kb: '32.0 KB', colSpan: 4, color: 'spectrum-violet' },
      { label: 'History', kb: '28.4 KB', colSpan: 3, color: 'spectrum-sky' },
      { label: 'Tools', kb: '18.2 KB', colSpan: 2, color: 'spectrum-emerald' },
      { label: 'System', kb: '17.8 KB', colSpan: 3, color: 'spectrum-amber' },
    ],
    actionTitle: 'Routing & Receipts',
    actionSubtitle: '4 delegationer med kausal länkning',
    actionButtonLabel: 'Visa diff',
  },
  {
    id: 'w1',
    name: 'Worker 1',
    role: 'ContextBuilder',
    revisionLabel: 'r18',
    revisionTone: 'muted',
    dotColor: 'spectrum-violet',
    laneTitle: 'Worker 1 · ContextBuilder',
    laneMeta: '98 tool calls',
    laneMetaTone: 'muted',
    blocks: [
      { colSpan: 1, color: null, label: '' },
      { colSpan: 3, color: 'spectrum-violet', label: 'ret', title: 'Retrieval pipeline · 24 → 14 valda' },
      { colSpan: 4, color: 'spectrum-emerald', label: 'tools ×98', title: 'Tool calls · 98 läsningar' },
      { colSpan: 2, color: 'spectrum-sky', label: 'llm', title: 'Model · http-9045' },
      { colSpan: 2, color: 'spectrum-violet', label: 'proj', title: 'ContextProjection · 118.4 KB' },
    ],
    totalSize: '118.4 KB',
    totalTokens: '30.2k tok',
    attemptMeta: 'attempt-02 · traceId tr-84f2-04',
    diagnosticBadge: 'SYNKRONISERAD REVISION',
    diagnosticCode: 'RSO-04',
    diagnosticTone: 'primary',
    diagnosticSummary:
      'Worker 1 bygger kontext med aktuell revision r18 och har 0.42 fragment-overlap med Worker 2.',
    diagnosticCause: 'Ingen scopekollision: samtliga 14 valda dokument matchar rev r18.',
    breakdown: [
      { label: 'ContextProjection / Envelope', value: '42.6 KB', color: 'spectrum-violet' },
      { label: 'Append-only Historik', value: '31.4 KB', color: 'spectrum-sky' },
      { label: 'Tool-definitioner (12 st)', value: '24.9 KB', color: 'spectrum-emerald' },
      { label: 'Systeminstruktioner', value: '19.5 KB', color: 'spectrum-amber' },
      { label: 'Provider-payload (ACME)', value: 'observed', color: 'dark-outline', tone: 'muted' },
      { label: 'Cached input tokens', value: '62.1% (17.6k)', color: 'spectrum-sky' },
    ],
    prefixStabilityBytes: '89.6%',
    contextSavings: '34.8%',
    proportions: [
      { label: 'Envelope', kb: '42.6 KB', colSpan: 4, color: 'spectrum-violet' },
      { label: 'History', kb: '31.4 KB', colSpan: 3, color: 'spectrum-sky' },
      { label: 'Tools', kb: '24.9 KB', colSpan: 3, color: 'spectrum-emerald' },
      { label: 'System', kb: '19.5 KB', colSpan: 2, color: 'spectrum-amber' },
    ],
    actionTitle: 'Envelope-jämförelse',
    actionSubtitle: 'Jaccard-overlap 0.42 mot Worker 2',
    actionButtonLabel: 'Visa diff',
  },
  {
    id: 'w2',
    name: 'Worker 2',
    role: 'ProtocolAdapter',
    revisionLabel: 'r17 !',
    revisionTone: 'danger',
    dotColor: 'spectrum-coral',
    laneTitle: 'Worker 2 · ProtocolAdapter',
    laneMeta: 'r17 avvikelse',
    laneMetaTone: 'danger',
    blocks: [
      { colSpan: 2, color: null, label: '' },
      { colSpan: 2, color: 'spectrum-violet', label: 'env', title: 'Envelope · 142.8 KB' },
      { colSpan: 3, color: 'spectrum-coral', label: 'r17 ≠ r18', title: 'Revisionsavvikelse · r18 exkluderad' },
      { colSpan: 3, color: 'spectrum-emerald', label: 'tools', title: 'Tool execution · 86 calls' },
      { colSpan: 2, color: 'spectrum-amber', label: 'wait', title: 'Dependency wait · 4m 18s' },
    ],
    totalSize: '142.8 KB',
    totalTokens: '36.4k tok',
    attemptMeta: 'attempt-03 · traceId tr-84f2-09',
    diagnosticBadge: 'REVISIONSAVVIKELSE OBSERVERAD',
    diagnosticCode: 'RSO-06',
    diagnosticTone: 'danger',
    diagnosticSummary:
      'Worker 2 kör mot protokoll r17 medan auktoritativ revision r18 finns i repository.',
    diagnosticCause: 'Orsak: r18 exkluderades av scopefilter i FILTER-stage',
    breakdown: [
      { label: 'ContextProjection / Envelope', value: '48.2 KB', color: 'spectrum-violet' },
      { label: 'Append-only Historik', value: '36.1 KB', color: 'spectrum-sky' },
      { label: 'Tool-definitioner (14 st)', value: '28.4 KB', color: 'spectrum-emerald' },
      { label: 'Systeminstruktioner', value: '19.5 KB', color: 'spectrum-amber' },
      { label: 'Provider-payload (CLI)', value: 'redacted', color: 'dark-outline', tone: 'warning' },
      { label: 'Cached input tokens', value: 'unknown', color: 'spectrum-coral', tone: 'muted' },
    ],
    prefixStabilityBytes: '87.4%',
    contextSavings: '31.2%',
    proportions: [
      { label: 'Envelope', kb: '48.2 KB', colSpan: 4, color: 'spectrum-violet' },
      { label: 'History', kb: '36.1 KB', colSpan: 3, color: 'spectrum-sky' },
      { label: 'Tools', kb: '28.4 KB', colSpan: 2, color: 'spectrum-emerald' },
      { label: 'System', kb: '19.5 KB', colSpan: 2, color: 'spectrum-amber' },
      { label: 'Gap', kb: '', colSpan: 1, color: 'spectrum-coral' },
    ],
    actionTitle: 'Korrelationsluckor',
    actionSubtitle: '2 unassigned events i memory-efterarbete',
    actionButtonLabel: 'Visa diff',
  },
  {
    id: 'w3',
    name: 'Worker 3',
    role: 'MemoryIngest',
    revisionLabel: 'unassigned',
    revisionTone: 'warning',
    dotColor: 'spectrum-amber',
    laneTitle: 'Worker 3 · MemoryIngest',
    laneMeta: '2 unassigned',
    laneMetaTone: 'warning',
    blocks: [
      { colSpan: 5, color: null, label: '' },
      { colSpan: 3, color: 'spectrum-amber', label: 'analysis?', title: 'Post-output analysis · traceId unassigned' },
      { colSpan: 2, color: 'spectrum-coral', label: 'gap', title: 'Korrelationsgap i classification' },
      { colSpan: 2, color: 'spectrum-emerald', label: 'commit', title: 'Memory commit · rev r19' },
    ],
    totalSize: '78.6 KB',
    totalTokens: '19.8k tok',
    attemptMeta: 'post-output · traceId unassigned (2 steg)',
    diagnosticBadge: 'KORRELATIONSGAP I EFTERARBETE',
    diagnosticCode: 'RSO-T03',
    diagnosticTone: 'warning',
    diagnosticSummary:
      'Två efterarbetessteg (analysis & classification) saknar explicit traceId och märks som unassigned.',
    diagnosticCause: 'Observer gissar aldrig korrelation via tidsstämpel; commit länkad till tr-84f2.',
    breakdown: [
      { label: 'Memory Proposal Buffer', value: '26.4 KB', color: 'spectrum-violet' },
      { label: 'Post-output Chat Digest', value: '21.8 KB', color: 'spectrum-sky' },
      { label: 'Index & Validation Rules', value: '16.2 KB', color: 'spectrum-emerald' },
      { label: 'Systeminstruktioner', value: '14.2 KB', color: 'spectrum-amber' },
      { label: 'Unassigned trace steg', value: '2 events', color: 'spectrum-coral', tone: 'warning' },
      { label: 'Reinforcement vid läsning', value: 'disabled', color: 'dark-outline', tone: 'muted' },
    ],
    prefixStabilityBytes: '82.1%',
    contextSavings: '27.4%',
    proportions: [
      { label: 'Envelope', kb: '26.4 KB', colSpan: 4, color: 'spectrum-violet' },
      { label: 'History', kb: '21.8 KB', colSpan: 3, color: 'spectrum-sky' },
      { label: 'Tools', kb: '16.2 KB', colSpan: 2, color: 'spectrum-emerald' },
      { label: 'System', kb: '14.2 KB', colSpan: 2, color: 'spectrum-amber' },
      { label: 'Gap', kb: '', colSpan: 1, color: 'spectrum-coral' },
    ],
    actionTitle: 'Korrelationsluckor',
    actionSubtitle: '2 unassigned events i memory-efterarbete',
    actionButtonLabel: 'Visa diff',
  },
  {
    id: 'w4',
    name: 'Worker 4',
    role: 'Verifier',
    revisionLabel: 'r18',
    revisionTone: 'muted',
    dotColor: 'spectrum-emerald',
    laneTitle: 'Worker 4 · Verifier',
    laneMeta: '114 tool calls',
    laneMetaTone: 'muted',
    blocks: [
      { colSpan: 4, color: null, label: '' },
      { colSpan: 2, color: 'spectrum-amber', label: 'wait', title: 'Väntar på worktree-lås' },
      { colSpan: 4, color: 'spectrum-emerald', label: 'verify ×114', title: '114 verifieringskontroller' },
      { colSpan: 2, color: 'spectrum-sky', label: 'ok', title: 'review_passed · wt-commit-08' },
    ],
    totalSize: '104.2 KB',
    totalTokens: '26.5k tok',
    attemptMeta: 'attempt-01 · traceId tr-84f2-12',
    diagnosticBadge: 'VERIFIERING GODKÄND',
    diagnosticCode: 'RSO-01',
    diagnosticTone: 'success',
    diagnosticSummary:
      'Worker 4 har slutfört 114 tool-kontroller mot worktree med bevarad kausal länk till del-014.',
    diagnosticCause: '1 tidigare 429 rate-limit retry (http-9039) särredovisad i Provider-vyn.',
    breakdown: [
      { label: 'Verification Suite Envelope', value: '36.8 KB', color: 'spectrum-violet' },
      { label: 'Test & Diff Historik', value: '29.6 KB', color: 'spectrum-sky' },
      { label: 'Tool-definitioner (10 st)', value: '21.4 KB', color: 'spectrum-emerald' },
      { label: 'Systeminstruktioner', value: '16.4 KB', color: 'spectrum-amber' },
      { label: 'Provider-payload (ACME)', value: 'observed', color: 'dark-outline', tone: 'muted' },
      { label: 'Cached input tokens', value: '69.8% (18.5k)', color: 'spectrum-sky' },
    ],
    prefixStabilityBytes: '93.0%',
    contextSavings: '35.1%',
    proportions: [
      { label: 'Envelope', kb: '36.8 KB', colSpan: 4, color: 'spectrum-violet' },
      { label: 'History', kb: '29.6 KB', colSpan: 3, color: 'spectrum-sky' },
      { label: 'Tools', kb: '21.4 KB', colSpan: 3, color: 'spectrum-emerald' },
      { label: 'System', kb: '16.4 KB', colSpan: 2, color: 'spectrum-amber' },
    ],
    actionTitle: 'Worktree-verifiering',
    actionSubtitle: 'wt-commit-08 godkänd efter 1 retry',
    actionButtonLabel: 'Visa diff',
  },
];

export type DiffFilterKind = 'all' | 'added' | 'removed' | 'changed';

export interface DiffRowItem {
  id: string;
  kind: 'added' | 'removed' | 'changed';
  badge: string;
  badgeTone: 'success' | 'danger' | 'warning' | 'muted';
  title: string;
  titleMuted?: boolean;
  reason: string;
  delta: string;
  deltaTone: 'success' | 'danger' | 'warning';
  detailSummary: string;
}

export interface IterationSnapshot {
  iteration: number;
  baseSnap: string;
  currentSnap: string;
  budgetUsedKb: string;
  budgetPercent: string;
  envelopeKb: string;
  envelopeTok: string;
  digest: string;
  inputTokens: string;
  candidatesSummary: string;
  excludedSummary: string;
  bytePrefix: string;
  tokenPrefix: string;
  diffs: DiffRowItem[];
}

export const ITERATION_SNAPSHOTS: Record<number, IterationSnapshot> = {
  3: {
    iteration: 3,
    baseSnap: 'snap-02-7c10',
    currentSnap: 'snap-03-a91c',
    budgetUsedKb: '138.0 / 200.0 KB',
    budgetPercent: '69.0%',
    envelopeKb: '138.0 KB',
    envelopeTok: '34.9k tok',
    digest: 'sha256:7c10...b409',
    inputTokens: '34,920 in-tok',
    candidatesSummary: '16 → 10 valda',
    excludedSummary: '6 exkluderade (0 scope)',
    bytePrefix: '89.1%',
    tokenPrefix: '86.4%',
    diffs: [
      {
        id: 'i3-d1',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'charter_worker2_init.json',
        reason: 'Reason: delegation_bind · rev r17 · sha256:1e08...',
        delta: '+9.4 KB',
        deltaTone: 'success',
        detailSummary: 'Initial scope charter bunden vid delegation del-013.',
      },
      {
        id: 'i3-d2',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'adapter-schema-base.ts',
        reason: 'Reason: lexical_bm25_top · rev r17 · sha256:902a...',
        delta: '+11.2 KB',
        deltaTone: 'success',
        detailSummary: 'Basdefinition för protokolladapter hämtad i EXPAND-stage.',
      },
      {
        id: 'i3-d3',
        kind: 'removed',
        badge: '- BORTTAGET',
        badgeTone: 'danger',
        title: 'legacy_transport_v15.md',
        reason: 'Reason: superseded_by_r17 · rev r15',
        delta: '-12.0 KB',
        deltaTone: 'danger',
        detailSummary: 'Ersatt av nyare revision innan COMPOSE-stage.',
      },
      {
        id: 'i3-d4',
        kind: 'changed',
        badge: '~ FÖRÄNDRAT',
        badgeTone: 'warning',
        title: 'working_state.envelope',
        reason: 'Delta rekonstruerbart · +2 tool-resultat tillagda',
        delta: '+4.1 KB',
        deltaTone: 'warning',
        detailSummary: 'Append-only historik utökad med två schemaläsningar.',
      },
      {
        id: 'i3-d5',
        kind: 'changed',
        badge: 'REDACTED',
        badgeTone: 'muted',
        title: 'provider.serialized_request',
        titleMuted: true,
        reason: 'Kräver explicit raw-grant (RSO-10)',
        delta: 'unavailable',
        deltaTone: 'warning',
        detailSummary: 'Safe mode aktivt: rå serialiserad payload maskeras före visning.',
      },
    ],
  },
  4: {
    iteration: 4,
    baseSnap: 'snap-03-a91c',
    currentSnap: 'snap-04-9f41',
    budgetUsedKb: '142.8 / 200.0 KB',
    budgetPercent: '71.4%',
    envelopeKb: '142.8 KB',
    envelopeTok: '36.4k tok',
    digest: 'sha256:9f41...c802',
    inputTokens: '36,410 in-tok',
    candidatesSummary: '18 → 11 valda',
    excludedSummary: '7 exkluderade (1 scope)',
    bytePrefix: '87.4%',
    tokenPrefix: '84.1%',
    diffs: [
      {
        id: 'i4-d1',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'adapter-protocol-v17.md',
        reason: 'Reason: scope_match_worker_2 · rev r17 · sha256:4b12...',
        delta: '+14.2 KB',
        deltaTone: 'success',
        detailSummary:
          'Vald i COMPOSE trots att rev r18 existerar, eftersom Worker 2 scope-filter begränsade urvalet till r17.',
      },
      {
        id: 'i4-d2',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'memory-anchor-09.md',
        reason: 'Reason: charter_pinned · rev r18 · sha256:7d31...',
        delta: '+4.6 KB',
        deltaTone: 'success',
        detailSummary: 'Låst ankarfragment från Master-charter injicerat i ContextProjection.',
      },
      {
        id: 'i4-d3',
        kind: 'removed',
        badge: '- BORTTAGET',
        badgeTone: 'danger',
        title: 'adapter-protocol-v18.md',
        reason: 'Reason: excluded_by_scope_filter · rev r18',
        delta: '-15.8 KB',
        deltaTone: 'danger',
        detailSummary:
          'Högst lexikal matchning (0.91) men exkluderad i FILTER-stage innan adaptergräns.',
      },
      {
        id: 'i4-d4',
        kind: 'changed',
        badge: '~ FÖRÄNDRAT',
        badgeTone: 'warning',
        title: 'working_state.envelope',
        reason: 'Delta rekonstruerbart · +4 tool-resultat tillagda',
        delta: '+6.4 KB',
        deltaTone: 'warning',
        detailSummary: 'Utökad med 4 nya verifierade tool-svar i iteration 04.',
      },
      {
        id: 'i4-d5',
        kind: 'changed',
        badge: 'REDACTED',
        badgeTone: 'muted',
        title: 'provider.serialized_request',
        titleMuted: true,
        reason: 'Kräver explicit raw-grant (RSO-10)',
        delta: 'unavailable',
        deltaTone: 'warning',
        detailSummary: 'Extern CLI-adapter exponerar ej serialiserad request i safe mode.',
      },
    ],
  },
  5: {
    iteration: 5,
    baseSnap: 'snap-04-9f41',
    currentSnap: 'snap-05-c318',
    budgetUsedKb: '129.6 / 200.0 KB',
    budgetPercent: '64.8%',
    envelopeKb: '129.6 KB',
    envelopeTok: '32.9k tok',
    digest: 'sha256:c318...f910',
    inputTokens: '32,890 in-tok',
    candidatesSummary: '19 → 12 valda',
    excludedSummary: '7 exkluderade (0 scope)',
    bytePrefix: '92.3%',
    tokenPrefix: '90.1%',
    diffs: [
      {
        id: 'i5-d1',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'adapter-protocol-v18.md',
        reason: 'Reason: scope_realigned_r18 · rev r18 · sha256:88f4...',
        delta: '+15.8 KB',
        deltaTone: 'success',
        detailSummary: 'Reviderat scopefilter släppte fram auktoritativ revision r18.',
      },
      {
        id: 'i5-d2',
        kind: 'added',
        badge: '+ TILLKOMMET',
        badgeTone: 'success',
        title: 'remediation_receipt_r18.json',
        reason: 'Reason: master_routing_patch · rev r18 · sha256:3a90...',
        delta: '+2.4 KB',
        deltaTone: 'success',
        detailSummary: 'Receipt för omräkning efter r17 → r18 korrigering.',
      },
      {
        id: 'i5-d3',
        kind: 'removed',
        badge: '- BORTTAGET',
        badgeTone: 'danger',
        title: 'adapter-protocol-v17.md',
        reason: 'Reason: superseded_by_r18 · rev r17',
        delta: '-14.2 KB',
        deltaTone: 'danger',
        detailSummary: 'Äldre r17-protokoll borttaget efter revisionssynkronisering.',
      },
      {
        id: 'i5-d4',
        kind: 'changed',
        badge: '~ FÖRÄNDRAT',
        badgeTone: 'warning',
        title: 'working_state.envelope',
        reason: 'Delta rekonstruerbart · +2 verifieringssteg',
        delta: '+3.1 KB',
        deltaTone: 'warning',
        detailSummary: 'Kompakt uppdatering efter lyckad omkörning mot r18.',
      },
      {
        id: 'i5-d5',
        kind: 'changed',
        badge: 'REDACTED',
        badgeTone: 'muted',
        title: 'provider.serialized_request',
        titleMuted: true,
        reason: 'Kräver explicit raw-grant (RSO-10)',
        delta: 'unavailable',
        deltaTone: 'warning',
        detailSummary: 'Maskerad enligt RSO-10 säkerhetspolicy.',
      },
    ],
  },
};

export interface RetrievalStage {
  id: string;
  step: string;
  metric: string;
  metricTone?: 'default' | 'danger';
  selected?: boolean;
  description: string;
}

export const RETRIEVAL_STAGES: RetrievalStage[] = [
  {
    id: 'define',
    step: '1. DEFINE',
    metric: 'scope: w2',
    description: 'Definierar sökrymd och scope-gränser för Worker 2 (ProtocolAdapter).',
  },
  {
    id: 'retrieve',
    step: '2. RETRIEVE',
    metric: '24 kandidater',
    description: 'Hämtade 24 råkandidater från kunskapsbasen (lexikal + ankarindex).',
  },
  {
    id: 'expand',
    step: '3. EXPAND',
    metric: '18 kandidater',
    description: 'Expanderade 18 relevanta noder efter deduplicering och länkbreddning.',
  },
  {
    id: 'filter',
    step: '4. FILTER (vald)',
    metric: '18 → 11 (7 exkl.)',
    metricTone: 'danger',
    selected: true,
    description: 'Scope-filtret exkluderade 7 kandidater — inklusive rev r18 trots högst score.',
  },
  {
    id: 'compose',
    step: '5. COMPOSE',
    metric: '11 valda',
    description: 'Komponerade 11 accepterade fragment inom 200 KB kontextbudget.',
  },
  {
    id: 'project',
    step: '6. PROJECT',
    metric: '48.2 KB',
    description: 'Projicerade kanonisk ContextProjection före provider-adaptergränsen.',
  },
];

export interface RetrievalCandidate {
  id: string;
  title: string;
  reasonCodes: string;
  scoreLabel: string;
  status: 'EXCLUDED' | 'INCLUDED' | 'REDACTED';
  dotColor: SpectrumColor;
  revision: string;
  eligibility: string;
  overrideTitle?: string;
  overrideBody?: string;
  contributions: {
    label: string;
    value: string;
    color: SpectrumColor;
    tone: 'success' | 'danger' | 'muted' | 'warning';
  }[];
  threshold: string;
  sourceRef: string;
  sourceExcerpt: string;
}

export const RETRIEVAL_CANDIDATES: RetrievalCandidate[] = [
  {
    id: 'cand-v18',
    title: 'adapter-protocol-v18.md',
    reasonCodes: 'reasonCodes: [excluded_by_scope_filter] · rev r18',
    scoreLabel: 'score: 0.91',
    status: 'EXCLUDED',
    dotColor: 'spectrum-coral',
    revision: 'r18',
    eligibility: 'excluded',
    overrideTitle: 'FILTER OVERRIDE PÅ SCORE',
    overrideBody:
      'Kandidaten hade högst lexikal matchning (0.91) men exkluderades av excluded_by_scope_filter.',
    contributions: [
      { label: 'Lexikal matchning (BM25)', value: '+0.91', color: 'spectrum-sky', tone: 'success' },
      { label: 'Scope-filter (Worker 2)', value: 'override: exclude', color: 'spectrum-coral', tone: 'danger' },
      { label: 'Domän- & taggvikter', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
      { label: 'Attraktion / repulsion', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
    ],
    threshold: '0.65 (passerades)',
    sourceRef: 'docs/protocols/adapter-v18.md',
    sourceExcerpt:
      '# Adapter Protocol r18\nAuktoritativ specifikation för WireEnvelope v2 med strikt traceId-propagering i efterarbete och tvingande schema-validering vid compaction.',
  },
  {
    id: 'cand-v17',
    title: 'adapter-protocol-v17.md',
    reasonCodes: 'reasonCodes: [scope_match_worker_2] · rev r17',
    scoreLabel: 'score: 0.84',
    status: 'INCLUDED',
    dotColor: 'spectrum-emerald',
    revision: 'r17',
    eligibility: 'included',
    overrideTitle: 'SCOPE MATCH · ÄLDRE REVISION',
    overrideBody:
      'Inkluderades då Worker 2-filtret matchade r17-taggen, vilket orsakade revisionsavvikelse mot r18.',
    contributions: [
      { label: 'Lexikal matchning (BM25)', value: '+0.84', color: 'spectrum-sky', tone: 'success' },
      { label: 'Scope-filter (Worker 2)', value: 'pass: scope_match', color: 'spectrum-emerald', tone: 'success' },
      { label: 'Domän- & taggvikter', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
      { label: 'Attraktion / repulsion', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
    ],
    threshold: '0.65 (passerades)',
    sourceRef: 'docs/protocols/adapter-v17.md',
    sourceExcerpt:
      '# Adapter Protocol r17 (Superseded)\nTidigare adapterkontrakt utan obligatorisk causation-kontroll för memory-efterarbete.',
  },
  {
    id: 'cand-anchor',
    title: 'memory-anchor-09.md',
    reasonCodes: 'reasonCodes: [charter_pinned] · rev r18',
    scoreLabel: 'score: 0.78',
    status: 'INCLUDED',
    dotColor: 'spectrum-violet',
    revision: 'r18',
    eligibility: 'included (pinned)',
    overrideTitle: 'CHARTER-LÅST ANKARE',
    overrideBody:
      'Pinned via Master-charter och bibehållen genom FILTER och COMPOSE utan förändring.',
    contributions: [
      { label: 'Lexikal matchning (BM25)', value: '+0.78', color: 'spectrum-sky', tone: 'success' },
      { label: 'Charter pin-direktiv', value: 'pinned: always_include', color: 'spectrum-violet', tone: 'success' },
      { label: 'Domän- & taggvikter', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
      { label: 'Attraktion / repulsion', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
    ],
    threshold: '0.65 (passerades)',
    sourceRef: 'docs/anchors/memory-anchor-09.md',
    sourceExcerpt:
      '# Memory Anchor 09\nBevarar invarianta systemgränser: Read-Only observation (RSO-01) och separerade kontextytor (RSO-04).',
  },
  {
    id: 'cand-redacted',
    title: '[redacted-item-ref]',
    reasonCodes: 'reasonCodes: [security_scope_denied] · kräver separat grant',
    scoreLabel: 'unknown',
    status: 'REDACTED',
    dotColor: 'dark-outline',
    revision: 'redacted',
    eligibility: 'redacted',
    overrideTitle: 'SÄKERHETSGRÄNS (RSO-10)',
    overrideBody:
      'Kandidaten ligger utanför observatörens safe-mode grant. Titel, score och innehåll maskeras.',
    contributions: [
      { label: 'Lexikal matchning (BM25)', value: 'unknown', color: 'dark-outline', tone: 'warning' },
      { label: 'Säkerhetsscope', value: 'denied (safe mode)', color: 'spectrum-coral', tone: 'danger' },
      { label: 'Domän- & taggvikter', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
      { label: 'Attraktion / repulsion', value: 'unavailable', color: 'dark-outline', tone: 'muted' },
    ],
    threshold: 'redacted',
    sourceRef: 'redacted://restricted-scope',
    sourceExcerpt:
      '[REDACTED — Kräver explicit raw-grant (A008_DEBUG_TRACE=raw) utanför safe mode.]',
  },
];

export interface ProviderCallItem {
  id: string;
  title: string;
  summary: string;
  status: 'OBSERVED' | 'UNAVAILABLE' | 'FAILED';
  dotColor: SpectrumColor;
  executionId: string;
  httpStatus: string;
  httpStatusTone: 'success' | 'warning' | 'danger';
  caveatTitle: string;
  caveatBody: string;
  bytePrefix: string;
  tokenPrefix: string;
  cacheHit: string;
  cacheHitTone: 'success' | 'warning' | 'danger';
  payloadStatus: string;
  authHeaders: string;
}

export const PROVIDER_CALLS: ProviderCallItem[] = [
  {
    id: 'http-9042',
    title: 'http-9042 · acme.anthropic · Master',
    summary: 'req: 138.4 KB · resp: 14.2 KB · 34.1k in / 2.8k out',
    status: 'OBSERVED',
    dotColor: 'spectrum-sky',
    executionId: 'providerExecutionId: pe-44a1 · rev r18',
    httpStatus: '200 OK',
    httpStatusTone: 'success',
    caveatTitle: 'PREFIXDIAGNOSTIK (RSO-T15)',
    caveatBody:
      'Stabil byteprefix garanterar inte provider-cache hit. Byteprefix, tokenprefix och cache-utfall mäts som tre skilda mått.',
    bytePrefix: '91.2%',
    tokenPrefix: '88.7%',
    cacheHit: '74.0% (25.2k tok)',
    cacheHitTone: 'success',
    payloadStatus: 'redacted (safe mode)',
    authHeaders: 'maskerade (RSO-10)',
  },
  {
    id: 'http-9045',
    title: 'http-9045 · acme.anthropic · Worker 1',
    summary: 'req: 112.0 KB · resp: 9.4 KB · 28.4k in / 1.9k out',
    status: 'OBSERVED',
    dotColor: 'spectrum-violet',
    executionId: 'providerExecutionId: pe-44a9 · rev r18',
    httpStatus: '200 OK',
    httpStatusTone: 'success',
    caveatTitle: 'PREFIXDIAGNOSTIK (RSO-T15)',
    caveatBody:
      'Worker 1 uppvisar hög byteprefix-stabilitet efter stabiliserad ContextProjection i iteration 04.',
    bytePrefix: '89.6%',
    tokenPrefix: '86.4%',
    cacheHit: '62.1% (17.6k tok)',
    cacheHitTone: 'success',
    payloadStatus: 'redacted (safe mode)',
    authHeaders: 'maskerade (RSO-10)',
  },
  {
    id: 'cli-exec-19',
    title: 'cli-exec-19 · extern-cli-adapter · Worker 2',
    summary: 'Serialized request & usage ej exponerade av CLI',
    status: 'UNAVAILABLE',
    dotColor: 'spectrum-amber',
    executionId: 'providerExecutionId: cli-opaque-19 · rev r17',
    httpStatus: 'OPAQUE',
    httpStatusTone: 'warning',
    caveatTitle: 'OPAK EXTERN ADAPTER (RSO-T09)',
    caveatBody:
      'Extern CLI-process exponerar varken serialiserad payload eller tokenräknare. Observer markerar dessa som unknown/unavailable utan estimering.',
    bytePrefix: '87.4% (pre-CLI)',
    tokenPrefix: 'unknown',
    cacheHit: 'unknown',
    cacheHitTone: 'warning',
    payloadStatus: 'unavailable (opak CLI)',
    authHeaders: 'ej observerade (processgräns)',
  },
  {
    id: 'http-9039',
    title: 'http-9039 · provider.attempt.failed · Worker 4',
    summary: '429 rate_limit_exceeded · separat retry-kostnad',
    status: 'FAILED',
    dotColor: 'spectrum-coral',
    executionId: 'providerExecutionId: pe-449c · rev r18',
    httpStatus: '429 FAIL',
    httpStatusTone: 'danger',
    caveatTitle: 'MISSLYCKAT FÖRSÖK LOGGAT SEPARAT',
    caveatBody:
      'Misslyckat anrop behålls separat från accepterade utfall (RSO-08) med egen retry-latens och kostnadsspårning.',
    bytePrefix: '93.0%',
    tokenPrefix: '90.2%',
    cacheHit: '0.0% (rejected)',
    cacheHitTone: 'danger',
    payloadStatus: 'redacted (safe mode)',
    authHeaders: 'maskerade (RSO-10)',
  },
];

export interface CompactionFragment {
  id: string;
  status: 'BEVARAD' | 'DROPPAD';
  name: string;
  meta: string;
  tokens: string;
  rationale: string;
}

export const COMPACTION_FRAGMENTS: CompactionFragment[] = [
  {
    id: 'frag-1',
    status: 'BEVARAD',
    name: 'task_charter_digest · r18',
    meta: 'Pinned anchor · sha256:8a14...e210',
    tokens: '12.4k tok',
    rationale: 'Ankarfragment låst av Master-charter; kan aldrig droppas vid budgetreducering.',
  },
  {
    id: 'frag-2',
    status: 'BEVARAD',
    name: 'adapter_error_trace_r17',
    meta: 'Senaste 3 tool-resultat · sha256:2f90...a104',
    tokens: '18.2k tok',
    rationale: 'Bevarad för felsökning av Worker 2 revisionsavvikelse (r17 ≠ r18).',
  },
  {
    id: 'frag-3',
    status: 'DROPPAD',
    name: 'turn_01_02_raw_tool_stdout',
    meta: 'Ersatt av sammanfattning · rev r16',
    tokens: '-84.1k tok',
    rationale: 'Rå stdout från tidiga vändor ersatt med deterministisk digest i snap-04-b20e.',
  },
  {
    id: 'frag-4',
    status: 'DROPPAD',
    name: 'redundant_schema_duplicates',
    meta: 'Deduplicerad före adaptergräns',
    tokens: '-23.5k tok',
    rationale: 'Identiska verktygsscheman överlappade mellan Worker 1 och Worker 2.',
  },
];

export interface MemoryPipelineStep {
  id: string;
  label: string;
  value: string;
  tone: 'success' | 'warning' | 'primary';
  detail: string;
}

export const MEMORY_PIPELINE_STEPS: MemoryPipelineStep[] = [
  {
    id: 'step-1',
    label: '1. CHATRESULTAT',
    value: 'traceId: tr-84f2',
    tone: 'success',
    detail: 'Primär svarsström slutförd 02:17:12 med komplett traceId.',
  },
  {
    id: 'step-2',
    label: '2. ANALYSIS',
    value: 'traceId: unassigned',
    tone: 'warning',
    detail: 'Asynkron post-output analys saknar propagerat traceId (RSO-T03 gap #1).',
  },
  {
    id: 'step-3',
    label: '3. CLASSIFICATION',
    value: 'traceId: unassigned',
    tone: 'warning',
    detail: 'Relationsklassificering kördes utan explicit trace-koppling (RSO-T03 gap #2).',
  },
  {
    id: 'step-4',
    label: '4. PROPOSALS',
    value: '4 förslag',
    tone: 'primary',
    detail: '4 strukturerade minnesförslag producerade (2 accepterade, 1 avvisat, 1 unassigned).',
  },
  {
    id: 'step-5',
    label: '5. COMMIT',
    value: 'tr-84f2 · r19',
    tone: 'success',
    detail: 'Atomisk lagring bunden till revision r19 med verifierat traceId.',
  },
  {
    id: 'step-6',
    label: '6. INDEX',
    value: 'synkad (r19)',
    tone: 'success',
    detail: 'Retrieval-index uppdaterat till rev r19 utan read-reinforcement.',
  },
];

export interface MemoryProposal {
  id: string;
  title: string;
  subtitle: string;
  status: 'ACCEPTED' | 'REJECTED' | 'UNASSIGNED';
  dotColor: SpectrumColor;
  detail: string;
}

export const MEMORY_PROPOSALS: MemoryProposal[] = [
  {
    id: 'prop-91a',
    title: 'prop-91a · adapter_protocol_r18_binding',
    subtitle: 'Source: commit_88c1 · Bunden i rev r19',
    status: 'ACCEPTED',
    dotColor: 'spectrum-emerald',
    detail: 'Accepterad och bunden till kunskapsrevision r19 med verifierad källcommit 88c1.',
  },
  {
    id: 'prop-91b',
    title: 'prop-91b · worker2_scope_constraint',
    subtitle: 'Source: charter_digest · Bunden i rev r19',
    status: 'ACCEPTED',
    dotColor: 'spectrum-sky',
    detail: 'Accepterad begränsningsregel för att flagga framtida r17/r18-avvikelser i FILTER-stage.',
  },
  {
    id: 'prop-91c',
    title: 'prop-91c · inferred_model_intent_tag',
    subtitle: 'Avvisad i validering: saknar verifierad källreferens',
    status: 'REJECTED',
    dotColor: 'spectrum-coral',
    detail: 'Avvisades deterministiskt då modellen föreslog en avsiktstagg utan observerbar källa.',
  },
  {
    id: 'prop-91d',
    title: 'prop-91d · relation_classification_edge',
    subtitle: 'traceId: unassigned (efterarbete efter svar)',
    status: 'UNASSIGNED',
    dotColor: 'spectrum-amber',
    detail:
      'Producerad under steg 3 (classification) utan traceId. Visas öppet som korrelationsgap enligt RSO-T03.',
  },
];

export interface CommunicationEvent {
  id: string;
  title: string;
  subtitle: string;
  status: 'NOT CONSUMED' | 'CONSUMED' | 'VERIFIED' | 'CAUSATION';
  dotColor: SpectrumColor;
  highlighted?: boolean;
  detail: string;
}

export const COMMUNICATION_EVENTS: CommunicationEvent[] = [
  {
    id: 'msg-041',
    title: 'msg-041 · Master → Worker 2 (rev r18 notice)',
    subtitle: 'Levererad (01:02:14) men ej konsumerad av Worker 2',
    status: 'NOT CONSUMED',
    dotColor: 'spectrum-coral',
    highlighted: true,
    detail:
      'Meddelandet nådde Worker 2 inkorg (delivery confirmed), men Workern hade redan låst sin ContextProjection mot r17 (RSO-T08).',
  },
  {
    id: 'del-012',
    title: 'del-012 · Master → Worker 1 (ContextBuilder)',
    subtitle: 'Individuell envelope tilldelad · charter sha256:4e11...',
    status: 'CONSUMED',
    dotColor: 'spectrum-violet',
    detail:
      'Delegation skickad, levererad och konsumerad av Worker 1 med helt isolerad context-envelope.',
  },
  {
    id: 'wt-commit-08',
    title: 'wt-commit-08 · Worker 4 (Verifier)',
    subtitle: 'Kausal länk: del-014 → verify ×114 → review_passed',
    status: 'VERIFIED',
    dotColor: 'spectrum-emerald',
    detail:
      'Worktree-commit verifierad längs obruten causationId-kedja från Master-delegation del-014.',
  },
  {
    id: 'handoff-03',
    title: 'handoff-03 · Worker 1 ↔ Worker 3',
    subtitle: 'Ordnad via causationId (wall clock skew +420ms)',
    status: 'CAUSATION',
    dotColor: 'spectrum-amber',
    detail:
      'Klockavvikelse (+420ms) detekterad mellan processer; händelseordning avgjord deterministiskt via causationId (RSO-T17).',
  },
];
