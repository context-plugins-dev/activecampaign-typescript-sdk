<!-- Generated file — do not edit; regenerated with the SDK. -->

# BulkImport — operations

Accessor: `client.bulkImport` · Source: `src/resources/bulk-import.ts` · 3 operations · Request and error types: namespace `BulkImport`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkImportContacts

- **Signature**: `bulkImportContacts(request?: BulkImport.BulkImportContactsRequest, options?: RequestOptions): ApiPromise<ImportBulkImportResponse, BulkImport.BulkImportContactsError>`
- **Wire**: `POST /import/bulk_import`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportBulkImportResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `BulkImport.BulkImportContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"importBulkImportResponseBulkImportContacts"` [400] `ImportBulkImportResponseBulkImportContacts` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkImport.BulkImportContactsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiToken` | `header` | `Api-Token` | `string` | no |
| `body` | `body` | — | `ImportBulkImportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportBulkImportRequest` | `importBulkImportRequestSchema` | `src/models/import-bulk-import-request.ts` |
| `ImportBulkImportResponse` | `importBulkImportResponseSchema` | `src/models/import-bulk-import-response.ts` |
| `ImportBulkImportResponseBulkImportContacts` | `importBulkImportResponseBulkImportContactsSchema` | `src/models/unions/import-bulk-import-response-bulk-import-contacts.ts` |

### bulkImportStatusInfo

- **Signature**: `bulkImportStatusInfo(request?: BulkImport.BulkImportStatusInfoRequest, options?: RequestOptions): ApiPromise<ImportInfoResponse, BulkImport.BulkImportStatusInfoError>`
- **Wire**: `GET /import/info`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ImportInfoResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `BulkImport.BulkImportStatusInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"importInfo400ErrorBulkImportStatusInfo"` [400] `ImportInfo400ErrorBulkImportStatusInfo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkImport.BulkImportStatusInfoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `batchId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportInfoResponse` | `importInfoResponseSchema` | `src/models/import-info-response.ts` |
| `ImportInfo400ErrorBulkImportStatusInfo` | `importInfo400ErrorBulkImportStatusInfoSchema` | `src/models/import-info400-error-bulk-import-status-info.ts` |

### bulkImportStatusList

- **Signature**: `bulkImportStatusList(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /import/bulk_import`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

