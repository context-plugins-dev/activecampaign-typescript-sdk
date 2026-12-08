<!-- Generated file — do not edit; regenerated with the SDK. -->

# SavedSegmentSummaries — operations

Accessor: `client.savedSegmentSummaries` · Source: `src/resources/saved-segment-summaries.ts` · 2 operations · Request and error types: namespace `SavedSegmentSummaries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSavedSegmentSummaries

- **Signature**: `getSavedSegmentSummaries(request?: SavedSegmentSummaries.GetSavedSegmentSummariesRequest, options?: RequestOptions): ApiPromise<SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesError>`
- **Wire**: `GET /audiences`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentSummaryRootDoWithData`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedSegmentSummaries.GetSavedSegmentSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"segmentSummaryRootDo"` [400] `SegmentSummaryRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedSegmentSummaries.GetSavedSegmentSummariesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `page` | `query` | — | `number` | no | — |
| `pageSize` | `query` | `page_size` | `number` | no | `20` |
| `sort` | `query` | — | `SortSegmentsSavedSegmentSummariesApi` | no | `SortSegmentsSavedSegmentSummariesApi.UpdatedDate2` |
| `search` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortSegmentsSavedSegmentSummariesApi` | `sortSegmentsSavedSegmentSummariesApiSchema` | `src/models/sort-segments-saved-segment-summaries-api.ts` |
| `SegmentSummaryRootDoWithData` | `segmentSummaryRootDoWithDataSchema` | `src/models/segment-summary-root-do-with-data.ts` |
| `SegmentSummaryRootDo` | `segmentSummaryRootDoSchema` | `src/models/segment-summary-root-do.ts` |

### getSavedSegmentSummariesById

- **Signature**: `getSavedSegmentSummariesById(request: SavedSegmentSummaries.GetSavedSegmentSummariesByIdRequest, options?: RequestOptions): ApiPromise<SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesByIdError>`
- **Wire**: `GET /audiences/{segmentId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentSummaryRootDoWithData`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedSegmentSummaries.GetSavedSegmentSummariesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"segmentSummaryRootDo"` [400] `SegmentSummaryRootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedSegmentSummaries.GetSavedSegmentSummariesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentSummaryRootDoWithData` | `segmentSummaryRootDoWithDataSchema` | `src/models/segment-summary-root-do-with-data.ts` |
| `SegmentSummaryRootDo` | `segmentSummaryRootDoSchema` | `src/models/segment-summary-root-do.ts` |

