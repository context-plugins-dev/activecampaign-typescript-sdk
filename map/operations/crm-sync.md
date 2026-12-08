<!-- Generated file — do not edit; regenerated with the SDK. -->

# CrmSync — operations

Accessor: `client.crmSync` · Source: `src/resources/crm-sync.ts` · 3 operations · Request and error types: namespace `CrmSync`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCrmSyncGetPipelineSyncConfig

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrmSyncGetPipelineSyncConfig(request: CrmSync.GetCrmSyncGetPipelineSyncConfigRequest, options?: RequestOptions): ApiPromise<PipelineSyncConfigResponse, CrmSync.GetCrmSyncGetPipelineSyncConfigError>`
- **Wire**: `GET /api/crm-sync/v1/pipelines/{pipeline_id}/sync`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PipelineSyncConfigResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmSync.GetCrmSyncGetPipelineSyncConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmSync.GetCrmSyncGetPipelineSyncConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineId` | `path` | `pipeline_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PipelineSyncConfigResponse` | `pipelineSyncConfigResponseSchema` | `src/models/pipeline-sync-config-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getCrmSyncListPipelines

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrmSyncListPipelines(request?: CrmSync.GetCrmSyncListPipelinesRequest, options?: RequestOptions): ApiPromise<PipelineListResponse, CrmSync.GetCrmSyncListPipelinesError>`
- **Wire**: `GET /api/crm-sync/v1/pipelines`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PipelineListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmSync.GetCrmSyncListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmSync.GetCrmSyncListPipelinesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `search` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `10` |
| `sortBy` | `query` | `sort_by` | `SortByPartnersCrmSyncApi` | no | `SortByPartnersCrmSyncApi.PipelineName` |
| `sortDirection` | `query` | `sort_direction` | `SortDirection` | no | `SortDirection.Asc` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByPartnersCrmSyncApi` | `sortByPartnersCrmSyncApiSchema` | `src/models/sort-by-partners-crm-sync-api.ts` |
| `SortDirection` | `sortDirectionSchema` | `src/models/sort-direction.ts` |
| `PipelineListResponse` | `pipelineListResponseSchema` | `src/models/pipeline-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### putCrmSyncPutPipelineSyncConfig

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putCrmSyncPutPipelineSyncConfig(request: CrmSync.PutCrmSyncPutPipelineSyncConfigRequest, options?: RequestOptions): ApiPromise<undefined, CrmSync.PutCrmSyncPutPipelineSyncConfigError>`
- **Wire**: `PUT /api/crm-sync/v1/pipelines/{pipeline_id}/sync`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmSync.PutCrmSyncPutPipelineSyncConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmSync.PutCrmSyncPutPipelineSyncConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineId` | `path` | `pipeline_id` | `number` | yes |
| `body` | `body` | — | `UpsertPipelineSyncRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpsertPipelineSyncRequest` | `upsertPipelineSyncRequestSchema` | `src/models/upsert-pipeline-sync-request.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

