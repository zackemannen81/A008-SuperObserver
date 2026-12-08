# Runtime Super Observer — observation, diagnostik och mätning

**Version:** 0.1 · **Datum:** 2026-11-28  
**Status:** Designförslag, ej fryst kontrakt eller leveransstatus  
**Målmiljö:** A008 / ACME / valbar Docs-First Multi-Agent-profil  
**Föreslagen placering:** `docs/concepts_sandbox/runtime-super-observer.md`

## 1. Syfte

Ge en behörig operatör en sammanhängande, tids- och revisionsbunden vy av vad runtime faktiskt gör: retrieval, kontextprojektion, providerrequests, verktyg, context reduction, memory ingestion, delegation och kommunikation. Gör det möjligt att följa en enskild turn live eller i efterhand och gå från ett aggregerat fynd till exakt observerat underlag utan att läsa miljontals tokens sekventiellt.

Observer ska inte vara ytterligare en agent, master eller kognitiv mekanism. Det är ett passivt observationslager som gör befintliga beslut och tillstånd inspekterbara. Det ska hjälpa operatören att upptäcka effekterna av kommande domänvikter, relationsvärderingar, attraktion/repulsion och utökad workerkommunikation, utan att förutsätta att dessa mekanismer redan finns eller bestämma deras matematik.

## 2. Bakgrund, källor och status

A008:s befintliga Memory Overview visar persistent knowledge och state. Enligt operatören är dagens huvudsakliga väg till sammanhängande runtimeanalys loggar, även för en master och fyra workers. En tidigare manuell/AI-assisterad analys identifierade värdet av need-to-know och individuella envelopes, men tog lång tid. En observerad lång turn rapporterade 2h17m34s och 388 tool calls; detta är en operatörsrapporterad arbetskörning, inte ett formellt benchmark.

Underlag: A008 Platform v1.2 §5–8, §11, §15–16, §21; Context Governance, Coordination & Gatekeeper, Execution Continuity, Execution Economics & Audit; Controller Add-on §35, §50–59, §67; Context-First Knowledge Architecture; samtal 2026-11-28 och bifogat safe-trace-utdrag. Det senare innehåller request/response-bytes, tidsstämplar, HTTP-call-ID och memory commits, men inte fulla payloads. `knowledge_analysis` och `relation_classification` syns med `traceId: unassigned` medan commit/turn_complete har ett tilldelat trace-ID. Detta är ett konkret korrelationsgap i utdraget, inte bevis på hela implementationens beteende.

Ingen aktuell repo-/kodrevision har granskats. Befintlig instrumentation och datakontrakt måste inventeras. MUST/SHOULD/MAY är föreslagna krav för komponenten, inte accepterade ändringar av A008:s nuvarande auktoritet. CURRENT_MEMORY_MODEL, PROJECT_BRIEF, accepterade ADR:er och repositoryworkflow behåller sin auktoritet.

## 3. Invarianter

| ID | Föreslaget krav |
|---|---|
| RSO-01 | Observer MUST vara read-only relativt runtime, memory, retrieval, authority, task state och providerdispatch. Inspektion får aldrig förstärka knowledge. |
| RSO-02 | Diagnostiska data MUST inte automatiskt matas in i någon agents context, inklusive master. Operatoråtkomst är separat och scopebunden. |
| RSO-03 | Instrumentation MUST representera faktiska observerade inputs, beslut och outputs; inte AI-genererade efterhandsförklaringar som om de vore uppmätta. |
| RSO-04 | Persistent knowledge, retrieval candidates, envelope, effektiv request och providerobserverat utfall MUST visas som skilda ytor. |
| RSO-05 | Trace/diagnostik, execution verification evidence, semantic evidence och test/reviewunderlag MUST behålla separata kontrakt och identiteter. |
| RSO-06 | Historiska snapshots MUST bindas till exakt revision/tidpunkt. Aktuell state får inte visas som om den var historisk. |
| RSO-07 | Saknad, redigerad, tappad eller opak information MUST visas som sådan, aldrig noll eller implicit framgång. |
| RSO-08 | Observer MUST fungera utan nya model calls; frivillig extern analys hålls separat, provenance-märkt och budgeterad. |
| RSO-09 | Avstängd observation MUST ha minimal overhead; aktiv observation MUST ha begränsad minnes-, disk- och CPU-belastning samt uttrycklig degradering. |
| RSO-10 | Normal telemetri MUST inte innehålla secrets, privat reasoning eller fullständiga privata payloads. Detaljerad diagnostik kräver explicit scope, skydd och retention. |
| RSO-11 | Komponenterna MUST kunna användas utan Observer; diagnostikfel får inte ändra normala operativa beslut eller tyst stoppa en körning. |
| RSO-12 | Historisk analys MUST inte exekvera om provideranrop, tools, retrieval med mutation eller tidigare task-effekter. Replay betyder observationsreplay. |

## 4. Arkitektur och ägarskap

```mermaid
flowchart LR
    A[A008 runtime / memory / context] -.-> E[Diagnostic event port]
    B[ACME / provider adapter] -.-> E
    C[Coordinator / Worker Communication] -.-> E
    D[Tool / device adapters] -.-> E
    E --> Q[Bounded diagnostic buffer]
    Q --> S[Trace store / snapshot references]
    S --> I[Read-only index and projections]
    I --> U[Operator UI / export]
```

Pilar till observationslagret är enkelriktade. Diagnostikporten ägs nära den faktiska producenten; observer äger diagnostiskt schema/index, visualisering och retention för sina egna poster. Den får inte skapa konkurrerande canonical state, egen jobbscheduler eller retrievalmotor. Runtime fortsätter äga sina state transitions; ACME äger sina executionobservationer; repository äger projektauktoritet. Befintliga auditerbara produkt-events och receipts får refereras, aldrig ersättas av en lossy debug-buffer.

En lokal första version kan vara en modul i befintlig host med separat diagnostikstore och read-only GUI-vy. Ingen microservice eller distribuerad tracingplattform behövs. Detaljerade events bör emitteras nära beslutspunkten, inte rekonstrueras från textloggar om strukturerad information finns.

## 5. Observationsnivåer och vyer

| Nivå | Fråga | Föreslagen vy |
|---|---|---|
| Micro | Varför valdes/exkluderades ett knowledge item i denna iteration? | Retrieval decision inspector, scorebidrag, source references |
| Meso | Hur förändrades en agents context, budget och work state under turnen? | Iteration timeline, snapshots, deltas, compaction, provider/tool timings |
| Macro | Hur samverkar master och workers, hur distribueras information och var blockeras arbetet? | Run tree, worker swimlanes, dependency/message graph, comparative metrics |

### 5.1 Run overview och global timeline

- Project/conversation/run tree, master och logiska workers, aktuella attempts, provider/model, worktree/base/head revision, task/charterdigest och status.
- Swimlanes för model calls, tools, context build, compaction, memoryjobb, väntan, handoff, messages och integrationsevents när observerade.
- Filter på worker, task, run, attempt, iteration, eventklass, dependency, severity och revision. Klick på event öppnar inspector med källreferenser.
- Live-follow, freeze cursor, previous/next iteration, jump to cause och historisk replay. Frysning påverkar enbart UI; runtime fortsätter.
- Visa kunskapsluckor, lossy intervall, osäker tidsordning, capability-status och faktiskt kända state.

### 5.2 Context inspector

Visa separat: (a) persistent state revision, (b) kandidater och urval, (c) ContextProjection/working context envelope, (d) det serialiserade request som adaptern faktiskt skickade, (e) observerad usage/response. För externa opaka CLI:er kan (d) och (e) saknas. Ett briefingmanifest bevisar inte allt modellen sett. Provider-side state eller intern representation får inte påstås observerad när den inte exponeras.

En vy per iteration visar segmentsammansättning (system instructions, tools, context envelope, working state, history, messages, övrigt enligt faktiskt format), bytes/tokens, source revision, digest, inclusion reasons och budgetutfall. Side-by-side diff mellan iterationssnapshots och workers; filter för tillkommet, borttaget, förändrat och oförändrat material. Visa först metadata/snippets, ladda större artefakter vid explicit öppning.

### 5.3 Retrieval decision inspector

För varje faktisk pipeline stage, registrera input/output candidates, mekanismversion, filter-/ranking-/selection reasons, scorebidrag när beräknade, thresholds, tie-breaks, budgetbeslut och slutlig projektion. A008:s aktuella retrievalmodell avgör stage names; utgå från DEFINE → RETRIEVE → EXPAND → FILTER → COMPOSE → PROJECT där det motsvarar faktisk kod, inte en påtvingad ny pipeline.

Föreslaget kontrakt:

```yaml
RetrievalDecision:
  retrievalId: id
  stage: actual-stage
  knowledgeRevision: revision
  itemRef: scoped-knowledge-id
  sourceRefs: [classified-reference]
  eligibility: eligible|excluded|unknown
  reasonCodes: [actual-policy-reason]
  scoringPolicyVersion: version-or-unavailable
  contributions:
    - mechanism: actual-mechanism
      input: observed-value-or-null
      output: observed-value-or-null
  score: observed-value-or-null
  threshold: observed-value-or-null
  outcome: included|excluded|candidate|unknown
```

Kommande domän-/tagg-/relationsmekanismer kan registrera aktiverade domäner, positiva/negativa associationer, attraktion, repulsion, traversal, viktning och faktisk kombinationsregel. Visa negativa bidrag och filter som override:ar score. Redovisa ej implementerade mekanismer som unavailable, inte simulerade värden. Summera inte scorebidrag som om algoritmen vore additiv om den inte är det. Relevans är inte truth eller access control; säkerhetsfiltrerade kandidater visas endast inom separat auktoriserat scope.

### 5.4 Context reduction / compaction

Visa före/efter snapshot, reducerarversion, trigger, budget, bevarade/droppade fragment och revisionsreferenser. Registrera faktisk validering, failure/retry och recovery. Vid fel (exempelvis invalid JSON) ska historiken visa att reducering misslyckades, inte konstruera ett lyckat after-state. Observer ska inte själv reducera, rekonstruera eller godkänna context.

### 5.5 Memory ingestion

Korrelera chatresultat → knowledge analysis → relation classification → proposals → validation → commit/reconciliation → index → memory status. Visa revisioner före/efter, outcome per proposal, klassade source references och eventuell failure. Memory ingestion kan fortsätta efter svar; svar och memory outcome är separata. Inga privata reasoningströmmar ingår i durable observerdata. Modellförslag och accepterade bindings visas åtskilt.

### 5.6 Multi-agent och communication inspector

När capabilities finns: delegation, task/charter, worker slot, attempts, worktree commit, individuell envelope, dependency stages/revisioner, send/delivery/consumption/review och cross-agent causation. Visa vilka aktörer faktiskt fick vilka informationsfragment och när. Mastervy är inte observatörens globalvy; de hålls strikt åtskilda. Full global insyn gäller endast för en uttryckligt behörig operatör och inom faktiskt observerbara adaptergränser.

## 6. Diagnostiskt eventkontrakt

Föreslaget logiskt kontrakt; adapter till befintligt wireformat prioriteras:

```yaml
DiagnosticEvent:
  schemaVersion: 1
  eventId: unique-id
  eventType: context.projection.completed
  producer: a008.context-builder
  producerInstanceId: process-instance
  producerSequence: 124
  occurredAt: timestamp
  observedAt: timestamp
  monotonicElapsedNs: optional-local-duration-source
  traceId: diagnostic-trace
  spanId: optional-span
  parentSpanId: optional-parent
  correlationId: optional-logical-correlation
  causationId: optional-event-id
  scope:
    tenantId: optional-tenant
    projectId: project
    conversationId: optional-conversation
    runtimeSessionId: optional-session
  execution:
    rootRunId: root
    parentRunId: optional-parent-run
    runId: run
    turnId: turn
    attemptId: attempt
    iterationId: optional-iteration
    delegationId: optional-delegation
    workerSlot: optional-slot
    taskId: optional-task
    toolRunId: optional-tool
    providerExecutionId: optional-provider-execution
    httpCallId: optional-http-call
  revisions:
    charterDigest: optional-digest
    sourceCommit: optional-commit
    workspaceBindingId: optional-workspace
    contextProjectionId: optional-projection
    knowledgeRevision: optional-revision
    policyRevision: optional-version
  status: observed|partial|unknown|failed
  coverage: metadata|redacted|payload|unavailable
  data: bounded-event-specific-object
  snapshotRefs: []
  artifactRefs: []
  executionVerificationRefs: []
  reviewResultRefs: []
```

IDs ska återanvända verkliga runtimeidentiteter eller explicit adaptermapping. Skapa inte nya auktoritativa task/run-ID:n för att fylla luckor. Propagera turn/run-korrelation in i efterarbete (safe-trace-gapet `unassigned` är ett regressionstest). Om producent inte kan korrelera säkert: markera unassigned/unknown, försök inte gissa via närmaste timestamp. Per producer/aggregate ordning och causation links används; klockskew mellan devices gör att wall clock inte ensamt bevisar ordning. Global totalordning krävs inte.

| Eventgrupp | Exempel på föreslagna event |
|---|---|
| Run | `run.started`, `iteration.started`, `run.wait.started`, `run.ended` |
| Context | `retrieval.started`, `retrieval.stage.completed`, `context.projection.completed`, `context.delta.recorded` |
| Reduction | `compaction.started`, `compaction.completed`, `compaction.failed` |
| Provider | `provider.request.dispatched`, `provider.response.observed`, `provider.usage.observed`, `provider.attempt.failed` |
| Tools | `tool.dispatched`, `tool.result.observed`, `tool.outcome.unknown` |
| Memory | `memory.analysis.completed`, `memory.classification.completed`, `memory.proposal.resolved`, `memory.commit.completed` |
| Coordination | `delegation.created`, `worker.replaced`, `message.*`, `dependency.*`, `handoff.observed` |
| Observer | `trace.gap`, `snapshot.unavailable`, `capture.degraded`, `capture.started`, `capture.stopped` |

Exakta namn, schemas, required fields och enumversioner fryses först efter inventering. Varje producent deklarerar observerbara fält och eventklassens semantik. Event av typen `completed` får inte användas för okänt utfall.

## 7. Snapshots, deltas och faktisk provider-payload

```yaml
DiagnosticSnapshot:
  snapshotId: scoped-content-addressed-id
  kind: context-envelope|provider-request|retrieval-stage|compaction|memory-state
  schemaVersion: 1
  producer: actual-producer
  sourceRevision: revision-or-unknown
  runId: run
  iterationId: iteration
  contentDigest: digest-of-defined-representation
  representation: exact-bytes|redacted|canonical-structured
  parentSnapshotId: optional-parent
  deltaRef: optional-reconstructable-delta
  sizeBytes: observed-size
  tokenCount: observed-or-estimated-or-null
  tokenCountSource: provider|tokenizer-version|unknown
  captureStatus: complete|partial|unavailable
  retentionClass: bounded-policy
```

Store får använda content-addressed snapshots och deltas för att undvika att duplicera samma context vid varje iteration. Identiska bytes inom rätt scope kan dedupliceras; cross-tenant dedupe får inte läcka existens. Snapshot ska kunna rekonstrueras exakt inom annonserad representation; verifiera digest. Redigerad representation får inte påstås identisk med råpayload. Om basen saknas, markera delta otillgängligt eller skapa ny full snapshot vid nästa capture. Lagringsrensning får inte lämna tyst trasiga kedjor.

Capture points: före retrieval, efter faktiskt urval, efter envelope build, vid adaptergräns omedelbart före dispatch, efter providerresponse/usage, före/efter compaction, vid memory transitions. Undvik fulla database dumps per iteration; använd faktiska revisioner och selektiva fragment. Registrera endast de beslut som har fattats, inte hypotetiska internmodellmotiv.

För prefixdiagnostik jämför exakt serialiserad representation eller verifierbar provider-inputsekvens, beroende på adapter. Byteprefix, tokenprefix och provider cache hit är tre olika mått. Stabil byteprefix innebär inte garanterad provider-cache; tokenisering, tool serialization, providerpolicy och hidden state kan påverka. Separera mutable envelope och append-only historik i vyn när de faktiskt är separata; Observer ändrar inte promptlayout.

## 8. Capture policy, privacy och overhead

Återanvänd `A008_DEBUG_TRACE=off|safe|raw` där möjligt, men inventera faktisk semantik före integration. Föreslagna nivåer:

| Mode | Innehåll |
|---|---|
| off | Ingen valfri detaljcapture; nödvändiga operativa receipts/audit enligt befintlig policy påverkas inte |
| safe | Strukturerad metadata, counts, timings, reason codes, revisioner, digest och coverage; inga privata råpayloads |
| raw / detailed | Explicit tids-/run-/projekt-scope för skyddad payloadcapture; inga credentials eller privata reasoningströmmar; redaction och tydlig representation |

Aktivering ska vara uttrycklig och ha retention, storleksgränser och behörighetskontroll. Operator ska se aktivt mode och scope. Maskera auth headers, secrets, credentials och känsliga fält före persistens/export; om säker capture inte kan garanteras, degradera. Raw betyder inte obegränsad åtkomst. Åtkomst till privat prompt-/memoryinnehåll kräver separat grant, även i adminvy. Ingen automatisk export till externa system.

Bounded buffer, batchad/asynkron diagnostikpersistens där säkert, maxstorlek per event/snapshot, diskquota, retention och sampling för högvolymdata. Droppade events ska ge synlig gapmarkör/counter; diagnostik får inte blockera produktflödet. Kritiska operativa receipts, grants och meddelanden ligger utanför denna lossy store och följer sina egna durabilitetsregler. Benchmark off/safe/detailed för CPU, minne, disk, wall time och extra latency; numeriska tak fastställs före acceptans av respektive profil. Ingen godtycklig prestandagaranti.

## 9. Historik, live transport och UI

Read-only portar: `listRuns`, `getRunGraph`, `getTimeline(cursor, filters)`, `getEvent`, `getSnapshot`, `compareSnapshots`, `getCoverage`, `getMetrics`, `subscribe(scope, cursor)`, `exportTrace(scope, policy)`. Dessa är logiska operationer, inte fastställda endpoints.

Snapshot + cursor/watermark ska undvika gaps när liveföljning ansluter. Dedupe event IDs, explicit resync på utgången cursor eller överbelastning. En långsam UI-klient får inte bromsa runtime. Historisk vy ska visa capture mode och revisionsgräns. Sökning över scope ska verkställas server-side, inklusive aggregat, counts och graphgrannar. Exports ska ha schema/metricsversion, scope, coverage, redaction och källreferenser. Offline importerade loggar kan indexeras utan provideranrop; ange producent och saknade fält. Providerexport kan ge kompletterande data men full payload/reasoning/retention får inte förutsättas.

## 10. Mätdefinitioner

Alla metrics har version, enhet, tidsfönster, population, numerator/denominator, källor, missing-data policy och coverage. Aggregera inte tool calls som provider calls; bytes är inte tokens. Kostnader separerar observerad charge, uppskattad kostnad och unknown. Retry-, review- och memorykostnad redovisas separat och kan summeras utan dubbelräkning.

| Metric | Definition / förbehåll |
|---|---|
| Input/output/cached tokens | Providerobserverade usagefält per request; uppskattningar separat, saknat unknown |
| Cache ratio | Sum cached input tokens / sum input tokens för samma observerade requestpopulation; redovisa coverage |
| Prefix stability | Längsta gemensamma prefix / relevant jämförelselängd (t.ex. föregående request), bytes eller tokens uttryckligen separata |
| Context size / delta | Faktiska bytes och tillgängliga token counts per segment/request; tillkommet/borttaget/reviderat |
| Context overlap | Jaccard mellan valda fragmentidentiteter (revision/digest); tokenviktad variant separat med definierad vikt |
| Context amplification | Summa materialiserad storlek över observerad population / storlek av unika fragment enligt definierad identitet och enhet |
| Context isolation | Om otillåtna eller icke-routade fragment faktiskt exponeras; låg overlap bevisar inte relevans eller säkerhet |
| Context savings | (baseline input tokens − observed input tokens) / baseline input tokens för jämförbart arbete; faktiska och counterfactual baselines märks separat |
| Knowledge freshness | Observerad revisionsskillnad eller ålder mot relevant auktoritativ revision vid beslutstid; kräver känd jämförelserevision |
| Retrieval contributions | Faktiska score/filter/ranking-bidrag; ingen inferens om modellens privata motiv |
| Blocked duration | Tid mellan matchade wait-start/end för dependency; union per worker vid överlapp, separat summering över workers |
| Master interventions | Antal definierade koordinatoråtgärder för routing/beslut; modellcalls separat från deterministiska events |
| Rework / supersede | Observerade omvalideringar/ändrade artefakter och repositoryregistrerade supersede-tasks; orsak kräver evidens |
| Cost per accepted result | Total observerad relevant kostnad / antal accepterade resultat enligt repositoryworkflow; ej process-exit |
| Diagnostic coverage | Observerade förväntade steg/requests eller explicit gap; okänd nämnare redovisas som unknown |

Projected fragment är inte samma sak som faktiskt använd information. Observer kan visa exponering, referenser, explicita läsningar och observerbara beslut, men inte säkert fastställa vilket fragment modellen internt använde. Märk sådana bedömningar som inferens; kalla inte oomnämnd information unused utan särskild metod.

## 11. Konkret felsökningsscenario

Hypotetisk worker implementerar mot protokoll r17 medan r18 finns. Operatören klickar på avvikelsen och följer länkar: worker/tool-result → request → envelope → retrieval/ContextProjection → dependency update → artifactrevision. Möjliga utfall: r18 exkluderades av scopefilter; uppdateringen levererades men konsumerades inte; r18 fanns inte vid beslutstid; r18 fanns men var inte åtkomlig; providerinput är opak. Observer visar skillnaden och underlagen, inte en fabricerad rotorsak. Först när kedjan är styrkt kan operatören tillskriva problemet en viss mekanism.

Ett särskilt regressionstest använder Worker Communication-scenariot med adapterprotokollets felkoder. Jämför master relay med scoped direct routing med samma frysta chartrar och jämförbara uppgifter/modeller. Mät blockerad tid, revisionschurn, masterinterventioner, faktisk usage, omarbete och accepterade resultat. En enda körning visar ett scenario, inte generell effekt eller statistisk överlägsenhet.

## 12. Första UI-förslag

```text
Runtime Super Observer [LIVE / HISTORICAL] [capture: safe] [coverage]
Project / root run / task / revision                   [filters]
-------------------------------------------------------------------
Run tree          | Global swimlanes (master + workers) | Inspector
Master            | context | model | tools | wait     | Event detail
 Worker 1         | ...                                | Source refs
 Worker 2         | ...                                | Snapshot diff
 Worker 3         | ...                                | Selection reasons
-------------------------------------------------------------------
Context | Retrieval | Provider | Compaction | Memory | Communication
Metrics | Coverage / gaps | Export
```

Vyn ska kunna börja med en enda turn och utökas till multi-agent utan ny datamodell. Default metadata, on-demand detaljer. Visa `not captured`, `redacted`, `unknown`, `unavailable` uttryckligt. Inga fiktiva scorevärden i livevy.

## 13. Implementation i etapper

1. Read-only inventering: debug trace, producer paths, A008/ACME gränser, memory afterwork, IDs och GUI/API. Dokumentera faktisk coverage och dataluckor. Frys en separat charter.
2. Minimal diagnostikport: safe eventmetadata, korrelation för hela turn inklusive memory, bounded store, importer för befintligt JSONL, live/historisk run timeline. Baseline innan nya retrievalmekanismer om möjligt.
3. Context inspector: faktiska envelope-/requestcapture points, revisionsbundna snapshot/delta, segment- och prefixdiff, usage/cache när rapporterat. Skyddad detailed capture efter policybeslut.
4. Retrieval och compaction inspector: faktiska stages, reasons, före/efter och failure paths. Utöka instrumentation med relations-/domänmekanismer när de implementeras, utan att ändra retrievalsemantik.
5. Multi-agent run graph och scoped messages/dependencies: återanvänd WC-events när tillgängliga, annars befintlig relay-/handoff-observation. Cross-worker comparison, recovery/attempts och kausala länkar.
6. Reproducerbara metrics och export. Benchmark off/safe/detailed och jämför relay/direct. Utöka först efter visad nytta; ingen auto-tuning i MVP.

WC får utvecklas separat; Observer får fungera på befintligt hierarkiskt flöde. Första versionen behöver inte implementera hela A008 Platform.

## 14. Acceptansmatris

| ID | Test | Godkänt utfall |
|---|---|---|
| RSO-T01 | Deterministisk fixture med observation off/on | Samma operativa state/decisions/payload bytes bortsett från uttryckligt diagnostiska transportmetadata; ingen extra modellrequest |
| RSO-T02 | Läs Memory/Context Inspector upprepade gånger | Ingen reinforcement, knowledge mutation eller agentcontextförändring |
| RSO-T03 | Full turn med post-output memory | Chat, analysis, classification, commits och turn status korreleras; unassigned blir synligt gap om ej möjligt |
| RSO-T04 | Snapshot/delta | Exakt rekonstruerad representation verifieras mot digest; saknad bas visas explicit |
| RSO-T05 | Retrievalfixture med inkluderad/exkluderad kandidat | Faktiskt reason code och policyversion; unavailable score simuleras inte |
| RSO-T06 | Compaction success/failure | Före/efter, validering och failure korrekt; inget fabricerat after-state |
| RSO-T07 | Två workers med olika envelopes | Historisk jämförelse visar respektive scope; ingen payload förs in i mastern |
| RSO-T08 | Message delivery utan consumption | Tydlig skillnad, ingen implicit acceptance |
| RSO-T09 | Opaque provider/CLI | Saknade requests/tokens/replaygarantier visas som unavailable/unknown |
| RSO-T10 | Reconnect och event loss | Snapshot/watermark, dedupe eller explicit gap/resync; inga tysta hål |
| RSO-T11 | Queue overflow/diskfel | Begränsad overhead och gap/degraded status; operativ runtime fortsätter enligt sin policy |
| RSO-T12 | Scope och redaction | Otillåten operator/agent kan inte läsa payload, refs, counts eller export; secrets/privat reasoning inte i normal capture |
| RSO-T13 | Replay historisk turn | Ingen providerdispatch, tool execution eller state mutation |
| RSO-T14 | Metrics med känd fixture och saknade usagevärden | Reproducerbara värden, explicit coverage, unknown inte noll |
| RSO-T15 | Actual provider request vs envelope | Båda representationsgränser visas korrekt; cache/prefix mäts separat |
| RSO-T16 | Lång körning / många events | UI kan filtrera, navigera till beslut och återansluta inom fryst resursprofil; benchmark redovisas |
| RSO-T17 | Workerersättning och clockskew | Logisk workerroll och attempts skiljs; causation används, osäker ordning visas |

Testa primärt med deterministiska fixtures och faktiska adaptergränser. Liveprovider-verifiering sker inom uttrycklig budget och redovisar capability/coverage. Testresultat är inte automatiskt taskacceptans.

## 15. Öppna beslut före frysning

- Aktuella event-/traceportar, mapping av iteration/turn/run och ACME provider-ID:n; hur afterwork-korrelation propageras.
- Exakt storage/retention, digest-preimage, snapshot- och deltapolicy, resursbudgetar och capture scope.
- Safe/raw kompatibilitet, redaction, rättighetsmodell och eventuell explicit opt-in för skyddad payloadcapture.
- GUI-integration med nuvarande Memory-vy kontra egen Runtime-vy; read-only API och reconnectmekanik.
- Faktisk tokenizer/usage- och provider-cachecoverage; hur importerade providerloggar korreleras utan gissning.
- Vilka retrieval stages, scoringbidrag och revisioner som finns nu och vilka måste införas senare.
- Baseline- och jämförelseprotokoll för master + workers; accepterad resultatdefinition och mätbara prestandatak.

## 16. Non-goals

Ingen ny agent, autonom supervisor, policyoptimering, auto-retry, promptmutation, hidden reasoning reconstruction, allmän loggplattform, ny knowledge truth, eller automatiskt beslut om taskacceptans. Ingen fullständig provider-side observabilitet utlovas. Observer ska hjälpa en människa att förstå beslut, inte hävda att den vet varför en modell internt tänkte på ett visst sätt.
