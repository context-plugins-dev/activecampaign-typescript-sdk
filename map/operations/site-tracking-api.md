<!-- Generated file — do not edit; regenerated with the SDK. -->

# SiteTrackingApi — operations

Accessor: `client.siteTrackingApi` · Source: `src/resources/site-tracking-api.ts` · 3 operations · Request and error types: namespace `SiteTrackingApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### enableDisableSiteTracking

- **Signature**: `enableDisableSiteTracking(request?: SiteTrackingApi.EnableDisableSiteTrackingRequest, options?: RequestOptions): ApiPromise<SiteTrackingResponse, SiteTrackingApi.EnableDisableSiteTrackingError>`
- **Wire**: `PUT /siteTracking`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SiteTrackingResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SiteTrackingApi.EnableDisableSiteTrackingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SiteTrackingApi.EnableDisableSiteTrackingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SiteTrackingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SiteTrackingRequest` | `siteTrackingRequestSchema` | `src/models/site-tracking-request.ts` |
| `SiteTrackingResponse` | `siteTrackingResponseSchema` | `src/models/site-tracking-response.ts` |

### retrieveSiteTrackingCode

- **Signature**: `retrieveSiteTrackingCode(options?: RequestOptions): ApiPromise<unknown, SiteTrackingApi.RetrieveSiteTrackingCodeError>`
- **Wire**: `GET /siteTracking/code`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SiteTrackingApi.RetrieveSiteTrackingCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### retrieveSiteTrackingStatus

- **Signature**: `retrieveSiteTrackingStatus(options?: RequestOptions): ApiPromise<SiteTrackingResponse, SiteTrackingApi.RetrieveSiteTrackingStatusError>`
- **Wire**: `GET /siteTracking`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SiteTrackingResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SiteTrackingApi.RetrieveSiteTrackingStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SiteTrackingResponse` | `siteTrackingResponseSchema` | `src/models/site-tracking-response.ts` |

