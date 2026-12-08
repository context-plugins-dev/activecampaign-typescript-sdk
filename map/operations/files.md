<!-- Generated file — do not edit; regenerated with the SDK. -->

# Files — operations

Accessor: `client.files` · Source: `src/resources/files.ts` · 1 operation · Request and error types: namespace `Files`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFilesQuotaStatus

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFilesQuotaStatus(options?: RequestOptions): ApiPromise<QuotaStatusResponse, Files.GetFilesQuotaStatusError>`
- **Wire**: `GET /api/files/v1/quota`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `QuotaStatusResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Files.GetFilesQuotaStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `QuotaStatusResponse` | `quotaStatusResponseSchema` | `src/models/quota-status-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

