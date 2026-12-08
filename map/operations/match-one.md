<!-- Generated file — do not edit; regenerated with the SDK. -->

# MatchOne — operations

Accessor: `client.matchOne` · Source: `src/resources/match-one.ts` · 2 operations · Request and error types: namespace `MatchOne`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMatchOneRequest

- **Signature**: `createMatchOneRequest(request: MatchOne.CreateMatchOneRequestRequest, options?: RequestOptions): ApiPromise<MatchResponseRootDo, MatchOne.CreateMatchOneRequestError>`
- **Wire**: `GET /segmentMatch/{segmentId}/{contactId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MatchResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchOne.CreateMatchOneRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse400RootDo"` [400] `ErrorResponse400RootDo` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponse404RootDo"` [404] `ErrorResponse404RootDo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchOne.CreateMatchOneRequestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchResponseRootDo` | `matchResponseRootDoSchema` | `src/models/match-response-root-do.ts` |
| `ErrorResponse400RootDo` | `errorResponse400RootDoSchema` | `src/models/error-response400-root-do.ts` |
| `ErrorResponse404RootDo` | `errorResponse404RootDoSchema` | `src/models/error-response404-root-do.ts` |

### segmentMatchCheckByExternalId

- **Signature**: `segmentMatchCheckByExternalId(request: MatchOne.SegmentMatchCheckByExternalIdRequest, options?: RequestOptions): ApiPromise<MatchResponseRootDo, MatchOne.SegmentMatchCheckByExternalIdError>`
- **Wire**: `GET /segmentMatch/{segmentId}/{contactId}/{externalId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MatchResponseRootDo`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `MatchOne.SegmentMatchCheckByExternalIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponseRootDoSegmentsMatchOneApi"` [400] `ErrorResponseRootDoSegmentsMatchOneApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"errorResponseRootDoSegmentsMatchOneApi2"` [404] `ErrorResponseRootDoSegmentsMatchOneApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MatchOne.SegmentMatchCheckByExternalIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `segmentId` | `path` | `string` | yes |
| `contactId` | `path` | `number` | yes |
| `externalId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchResponseRootDo` | `matchResponseRootDoSchema` | `src/models/match-response-root-do.ts` |
| `ErrorResponseRootDoSegmentsMatchOneApi` | `errorResponseRootDoSegmentsMatchOneApiSchema` | `src/models/error-response-root-do-segments-match-one-api.ts` |

