<!-- Generated file — do not edit; regenerated with the SDK. -->

# Segments — operations

Accessor: `client.segments` · Source: `src/resources/segments.ts` · 6 operations · Request and error types: namespace `Segments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSegment

- **Signature**: `createSegment(request: Segments.CreateSegmentRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.CreateSegmentError>`
- **Wire**: `POST /segmentsV2`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.CreateSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rootErrorDo"` [400] `RootErrorDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.CreateSegmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RootSuccessDo` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |
| `RootErrorDo` | `rootErrorDoSchema` | `src/models/root-error-do.ts` |

### deleteSegment

- **Signature**: `deleteSegment(request: Segments.DeleteSegmentRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.DeleteSegmentError>`
- **Wire**: `DELETE /segmentsV2/{segmentId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.DeleteSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.DeleteSegmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |

### getSegmentHistoric

- **Signature**: `getSegmentHistoric(request: Segments.GetSegmentHistoricRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.GetSegmentHistoricError>`
- **Wire**: `GET /segmentsV2/{segmentId}/createdDate/{timestamp}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.GetSegmentHistoricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.GetSegmentHistoricRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `timestamp` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |

### retrieveSegment

- **Signature**: `retrieveSegment(request: Segments.RetrieveSegmentRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.RetrieveSegmentError>`
- **Wire**: `GET /segmentsV2/{segmentId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.RetrieveSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.RetrieveSegmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |

### segmentRevertToHistory

- **Signature**: `segmentRevertToHistory(request: Segments.SegmentRevertToHistoryRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.SegmentRevertToHistoryError>`
- **Wire**: `PUT /segmentsV2/{segmentId}/createdDate/{timestamp}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.SegmentRevertToHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.SegmentRevertToHistoryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `timestamp` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |

### updateSegment

- **Signature**: `updateSegment(request: Segments.UpdateSegmentRequest, options?: RequestOptions): ApiPromise<RootSuccessDo, Segments.UpdateSegmentError>`
- **Wire**: `PUT /segmentsV2/{segmentId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RootSuccessDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Segments.UpdateSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Segments.UpdateSegmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `RootSuccessDo` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RootSuccessDo` | `rootSuccessDoSchema` | `src/models/root-success-do.ts` |

