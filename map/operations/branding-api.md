<!-- Generated file — do not edit; regenerated with the SDK. -->

# BrandingApi — operations

Accessor: `client.brandingApi` · Source: `src/resources/branding-api.ts` · 3 operations · Request and error types: namespace `BrandingApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### brandings

- **Signature**: `brandings(request?: BrandingApi.BrandingsRequestParams, options?: RequestOptions): ApiPromise<BrandingsResponseBrandings, BrandingApi.BrandingsError>`
- **Wire**: `GET /brandings`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrandingsResponseBrandings`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `BrandingApi.BrandingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrandingApi.BrandingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiKey` | `query` | `api_key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrandingsResponseBrandings` | `brandingsResponseBrandingsSchema` | `src/models/brandings-response-brandings.ts` |

### getBranding

- **Signature**: `getBranding(request: BrandingApi.GetBrandingRequest, options?: RequestOptions): ApiPromise<BrandingsResponse, BrandingApi.GetBrandingError>`
- **Wire**: `GET /brandings/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrandingsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `BrandingApi.GetBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrandingApi.GetBrandingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrandingsResponse` | `brandingsResponseSchema` | `src/models/brandings-response.ts` |

### updateBranding

- **Signature**: `updateBranding(request?: BrandingApi.UpdateBrandingRequest, options?: RequestOptions): ApiPromise<BrandingsResponse, BrandingApi.UpdateBrandingError>`
- **Wire**: `PUT /brandings/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BrandingsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `BrandingApi.UpdateBrandingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BrandingApi.UpdateBrandingRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `number` | no | `1` |
| `body` | `body` | `BrandingsRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrandingsRequest` | `brandingsRequestSchema` | `src/models/brandings-request.ts` |
| `BrandingsResponse` | `brandingsResponseSchema` | `src/models/brandings-response.ts` |

