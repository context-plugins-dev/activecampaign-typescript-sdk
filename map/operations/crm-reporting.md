<!-- Generated file — do not edit; regenerated with the SDK. -->

# CrmReporting — operations

Accessor: `client.crmReporting` · Source: `src/resources/crm-reporting.ts` · 2 operations · Request and error types: namespace `CrmReporting`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCrmReportingListPipelines

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrmReportingListPipelines(request: CrmReporting.GetCrmReportingListPipelinesRequest, options?: RequestOptions): ApiPromise<PipelinesListResponse, CrmReporting.GetCrmReportingListPipelinesError>`
- **Wire**: `GET /api/crm-reporting/v1/pipelines`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PipelinesListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmReporting.GetCrmReportingListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmReporting.GetCrmReportingListPipelinesRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `startDate` | `query` | `start_date` | `string` (date) | yes | — |
| `endDate` | `query` | `end_date` | `string` (date) | yes | — |
| `timezone` | `query` | — | `string` | no | `"UTC"` |
| `search` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `10` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PipelinesListResponse` | `pipelinesListResponseSchema` | `src/models/pipelines-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getCrmReportingPipelinesSummary

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrmReportingPipelinesSummary(request: CrmReporting.GetCrmReportingPipelinesSummaryRequest, options?: RequestOptions): ApiPromise<PipelinesSummaryResponse, CrmReporting.GetCrmReportingPipelinesSummaryError>`
- **Wire**: `GET /api/crm-reporting/v1/pipelines/summary`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PipelinesSummaryResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CrmReporting.GetCrmReportingPipelinesSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CrmReporting.GetCrmReportingPipelinesSummaryRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `startDate` | `query` | `start_date` | `string` (date) | yes | — |
| `endDate` | `query` | `end_date` | `string` (date) | yes | — |
| `timezone` | `query` | — | `string` | no | `"UTC"` |
| `search` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PipelinesSummaryResponse` | `pipelinesSummaryResponseSchema` | `src/models/pipelines-summary-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

