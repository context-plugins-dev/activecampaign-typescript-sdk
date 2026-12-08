<!-- Generated file — do not edit; regenerated with the SDK. -->

# CrmSyncSettings — operations

Accessor: `client.crmSyncSettings` · Source: `src/resources/crm-sync-settings.ts` · 2 operations · Request and error types: namespace `CrmSyncSettings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCrmSyncSettingsGet

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrmSyncSettingsGet(options?: RequestOptions): ApiPromise<SettingsResponse, CrmSyncSettings.GetCrmSyncSettingsGetError>`
- **Wire**: `GET /api/crm-sync/v1/settings`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SettingsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmSyncSettings.GetCrmSyncSettingsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SettingsResponse` | `settingsResponseSchema` | `src/models/settings-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### putCrmSyncSettingsUpdate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putCrmSyncSettingsUpdate(request: CrmSyncSettings.PutCrmSyncSettingsUpdateRequest, options?: RequestOptions): ApiPromise<SettingsResponse, CrmSyncSettings.PutCrmSyncSettingsUpdateError>`
- **Wire**: `PUT /api/crm-sync/v1/settings`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SettingsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmSyncSettings.PutCrmSyncSettingsUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmSyncSettings.PutCrmSyncSettingsUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSettingsRequest` | `updateSettingsRequestSchema` | `src/models/update-settings-request.ts` |
| `SettingsResponse` | `settingsResponseSchema` | `src/models/settings-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

