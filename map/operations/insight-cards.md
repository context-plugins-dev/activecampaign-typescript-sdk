<!-- Generated file — do not edit; regenerated with the SDK. -->

# InsightCards — operations

Accessor: `client.insightCards` · Source: `src/resources/insight-cards.ts` · 2 operations · Request and error types: namespace `InsightCards`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getInsightCardsGetListLatest

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInsightCardsGetListLatest(options?: RequestOptions): ApiPromise<InsightCardResponse[], InsightCards.GetInsightCardsGetListLatestError>`
- **Wire**: `GET /api/insight-cards/v1/insights`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InsightCardResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `InsightCards.GetInsightCardsGetListLatestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InsightCardResponse` | `insightCardResponseSchema` | `src/models/insight-card-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### patchInsightCardsUpdateState

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchInsightCardsUpdateState(request: InsightCards.PatchInsightCardsUpdateStateRequest, options?: RequestOptions): ApiPromise<InsightCardResponse, InsightCards.PatchInsightCardsUpdateStateError>`
- **Wire**: `PATCH /api/insight-cards/v1/insights/{id}`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InsightCardResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `InsightCards.PatchInsightCardsUpdateStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InsightCards.PatchInsightCardsUpdateStateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `UpdateStateInsightCardRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateStateInsightCardRequest` | `updateStateInsightCardRequestSchema` | `src/models/update-state-insight-card-request.ts` |
| `InsightCardResponse` | `insightCardResponseSchema` | `src/models/insight-card-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

