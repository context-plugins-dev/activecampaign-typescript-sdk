<!-- Generated file — do not edit; regenerated with the SDK. -->

# MostRecentCountHistory — operations

Accessor: `client.mostRecentCountHistory` · Source: `src/resources/most-recent-count-history.ts` · 1 operation · Request and error types: namespace `MostRecentCountHistory`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRecentCountHistory

- **Server**: `defaultSegmentsCountHistoryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecentCountHistory(request: MostRecentCountHistory.GetRecentCountHistoryRequest, options?: RequestOptions): ApiPromise<SegmentCountHistoryResponseRootDo, MostRecentCountHistory.GetRecentCountHistoryError>`
- **Wire**: `GET /api/3/segmentsV2/count-history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentCountHistoryResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MostRecentCountHistory.GetRecentCountHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDo"` [400] `ErrorResponseRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MostRecentCountHistory.GetRecentCountHistoryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentIds` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentCountHistoryResponseRootDo` | `segmentCountHistoryResponseRootDoSchema` | `src/models/segment-count-history-response-root-do.ts` |
| `ErrorResponseRootDo` | `errorResponseRootDoSchema` | `src/models/error-response-root-do.ts` |

