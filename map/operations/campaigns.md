<!-- Generated file — do not edit; regenerated with the SDK. -->

# Campaigns — operations

Accessor: `client.campaigns` · Source: `src/resources/campaigns.ts` · 6 operations · Request and error types: namespace `Campaigns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCampaign

- **Signature**: `createCampaign(request?: Campaigns.CreateCampaignRequest, options?: RequestOptions): ApiPromise<CampaignResponse, Campaigns.CreateCampaignError>`
- **Wire**: `POST /campaign`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CampaignResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Campaigns.CreateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"campaign400ErrorCreateCampaign"` [400] `Campaign400ErrorCreateCampaign` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.CreateCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CampaignRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignRequest` | `campaignRequestSchema` | `src/models/campaign-request.ts` |
| `CampaignResponse` | `campaignResponseSchema` | `src/models/campaign-response.ts` |
| `Campaign400ErrorCreateCampaign` | `campaign400ErrorCreateCampaignSchema` | `src/models/campaign400-error-create-campaign.ts` |

### duplicateCampaign

- **Signature**: `duplicateCampaign(request: Campaigns.DuplicateCampaignRequest, options?: RequestOptions): ApiPromise<CampaignsCopyResponse, Campaigns.DuplicateCampaignError>`
- **Wire**: `POST /campaigns/{id}/copy`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CampaignsCopyResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Campaigns.DuplicateCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.DuplicateCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsCopyResponse` | `campaignsCopyResponseSchema` | `src/models/campaigns-copy-response.ts` |

### editCampaign

- **Signature**: `editCampaign(request: Campaigns.EditCampaignRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `PUT /campaigns/{id}/edit`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Campaigns.EditCampaignRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `CampaignsEditRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsEditRequest` | `campaignsEditRequestSchema` | `src/models/campaigns-edit-request.ts` |

### listAllCampaigns

- **Signature**: `listAllCampaigns(request?: Campaigns.ListAllCampaignsRequest, options?: RequestOptions): ApiPromise<CampaignsResponse, Campaigns.ListAllCampaignsError>`
- **Wire**: `GET /campaigns`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Campaigns.ListAllCampaignsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.ListAllCampaignsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `ordersSdate` | `query` | `orders[sdate]` | `string` | no | `"ASC"` |
| `ordersLdate` | `query` | `orders[ldate]` | `string` | no | — |
| `filtersSeriesid` | `query` | `filters[seriesid]` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsResponse` | `campaignsResponseSchema` | `src/models/campaigns-response.ts` |

### retrieveACampaign

- **Signature**: `retrieveACampaign(request: Campaigns.RetrieveACampaignRequest, options?: RequestOptions): ApiPromise<CampaignsResponseRetrieveACampaign, ApiError>`
- **Wire**: `GET /campaigns/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignsResponseRetrieveACampaign`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Campaigns.RetrieveACampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsResponseRetrieveACampaign` | `campaignsResponseRetrieveACampaignSchema` | `src/models/campaigns-response-retrieve-acampaign.ts` |

### retrieveLinksAssociatedCampaign

- **Signature**: `retrieveLinksAssociatedCampaign(request: Campaigns.RetrieveLinksAssociatedCampaignRequest, options?: RequestOptions): ApiPromise<CampaignsLinksResponse, Campaigns.RetrieveLinksAssociatedCampaignError>`
- **Wire**: `GET /campaigns/{id}/links`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CampaignsLinksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Campaigns.RetrieveLinksAssociatedCampaignError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Campaigns.RetrieveLinksAssociatedCampaignRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CampaignsLinksResponse` | `campaignsLinksResponseSchema` | `src/models/campaigns-links-response.ts` |

