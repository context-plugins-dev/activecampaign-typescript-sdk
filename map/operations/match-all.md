<!-- Generated file — do not edit; regenerated with the SDK. -->

# MatchAll — operations

Accessor: `client.matchAll` · Source: `src/resources/match-all.ts` · 5 operations · Request and error types: namespace `MatchAll`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMatchAllRequest

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMatchAllRequest(request: MatchAll.CreateMatchAllRequestRequest, options?: RequestOptions): ApiPromise<MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestError>`
- **Wire**: `POST /api/3/segmentMatchAll`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MatchAllResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchAll.CreateMatchAllRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchAll.CreateMatchAllRequestRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `sort` | `query` | — | `Sort` | no | `Sort.Id` |
| `page` | `query` | — | `number` | no | `1` |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |
| `instant` | `query` | — | `Instant` | no | — |
| `body` | `body` | — | `RootDo` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Instant` | `instantSchema` | `src/models/instant.ts` |
| `RootDo` | `rootDoSchema` | `src/models/root-do.ts` |
| `MatchAllResponseRootDo` | `matchAllResponseRootDoSchema` | `src/models/match-all-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

### createMatchAllRequestWithSegmentId

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMatchAllRequestWithSegmentId(request: MatchAll.CreateMatchAllRequestWithSegmentIdRequest, options?: RequestOptions): ApiPromise<MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestWithSegmentIdError>`
- **Wire**: `GET /api/3/segmentMatchAll/{segmentId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MatchAllResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchAll.CreateMatchAllRequestWithSegmentIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponseRootDo2"` [404] `ErrorResponseRootDo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchAll.CreateMatchAllRequestWithSegmentIdRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `segmentId` | `path` | — | `string` | yes | — |
| `sort` | `query` | — | `Sort` | no | `Sort.Id` |
| `page` | `query` | — | `number` | no | `1` |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |
| `instant` | `query` | — | `Instant` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Instant` | `instantSchema` | `src/models/instant.ts` |
| `MatchAllResponseRootDo` | `matchAllResponseRootDoSchema` | `src/models/match-all-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

### findContactIdByAcPlayload

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `findContactIdByAcPlayload(request: MatchAll.FindContactIdByAcPlayloadRequest, options?: RequestOptions): ApiPromise<MatchAllResponseRootDo, MatchAll.FindContactIdByAcPlayloadError>`
- **Wire**: `POST /api/3/segmentMatchSome/{segmentId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MatchAllResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchAll.FindContactIdByAcPlayloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponseRootDo2"` [404] `ErrorResponseRootDo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchAll.FindContactIdByAcPlayloadRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `segmentId` | `path` | — | `string` | yes | — |
| `sort` | `query` | — | `Sort` | no | `Sort.Id` |
| `page` | `query` | — | `number` | no | `1` |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |
| `instant` | `query` | — | `Instant` | no | — |
| `body` | `body` | — | `AdditionalCriteriaRootDo` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Instant` | `instantSchema` | `src/models/instant.ts` |
| `AdditionalCriteriaRootDo` | `additionalCriteriaRootDoSchema` | `src/models/additional-criteria-root-do.ts` |
| `MatchAllResponseRootDo` | `matchAllResponseRootDoSchema` | `src/models/match-all-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

### getResultSetById

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResultSetById(request: MatchAll.GetResultSetByIdRequest, options?: RequestOptions): ApiPromise<MatchAllResponseRootDo, MatchAll.GetResultSetByIdError>`
- **Wire**: `GET /api/3/segmentMatchAll/{segmentId}/{runId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MatchAllResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchAll.GetResultSetByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponseRootDo2"` [404] `ErrorResponseRootDo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchAll.GetResultSetByIdRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `segmentId` | `path` | — | `string` | yes | — |
| `runId` | `path` | — | `string` | yes | — |
| `sort` | `query` | — | `Sort` | no | `Sort.Id` |
| `page` | `query` | — | `number` | no | `1` |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `MatchAllResponseRootDo` | `matchAllResponseRootDoSchema` | `src/models/match-all-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

### getResultSetByRunId

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResultSetByRunId(request: MatchAll.GetResultSetByRunIdRequest, options?: RequestOptions): ApiPromise<MatchAllResponseRootDo, MatchAll.GetResultSetByRunIdError>`
- **Wire**: `GET /api/3/segmentMatchSome/{segmentId}/{runId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MatchAllResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchAll.GetResultSetByRunIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponseRootDo2"` [404] `ErrorResponseRootDo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchAll.GetResultSetByRunIdRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `segmentId` | `path` | — | `string` | yes | — |
| `runId` | `path` | — | `string` | yes | — |
| `page` | `query` | — | `number` | no | `1` |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchAllResponseRootDo` | `matchAllResponseRootDoSchema` | `src/models/match-all-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

