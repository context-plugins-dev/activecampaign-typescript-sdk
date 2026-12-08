<!-- Generated file — do not edit; regenerated with the SDK. -->

# CountHistory — operations

Accessor: `client.countHistory` · Source: `src/resources/count-history.ts` · 2 operations · Request and error types: namespace `CountHistory`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCountHistoryBySegmentId

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCountHistoryBySegmentId(request: CountHistory.GetCountHistoryBySegmentIdRequest, options?: RequestOptions): ApiPromise<SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryBySegmentIdError>`
- **Wire**: `GET /api/3/segmentsV2/{segmentId}/count-history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentCountHistoryResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CountHistory.GetCountHistoryBySegmentIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CountHistory.GetCountHistoryBySegmentIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentCountHistoryResponseRootDo` | `segmentCountHistoryResponseRootDoSchema` | `src/models/segment-count-history-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

### getCountHistoryWithTimestamp

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCountHistoryWithTimestamp(request: CountHistory.GetCountHistoryWithTimestampRequest, options?: RequestOptions): ApiPromise<SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryWithTimestampError>`
- **Wire**: `GET /api/3/segmentsV2/{segmentId}/count-history/{timestamp}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentCountHistoryResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CountHistory.GetCountHistoryWithTimestampError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CountHistory.GetCountHistoryWithTimestampRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `timestamp` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentCountHistoryResponseRootDo` | `segmentCountHistoryResponseRootDoSchema` | `src/models/segment-count-history-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

