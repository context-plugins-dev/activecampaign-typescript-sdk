<!-- Generated file — do not edit; regenerated with the SDK. -->

# Deals — operations

Accessor: `client.deals` · Source: `src/resources/deals.ts` · 47 operations · Request and error types: namespace `Deals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkCreateACustomDealFieldValue

- **Signature**: `bulkCreateACustomDealFieldValue(request?: Deals.BulkCreateACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataBulkCreateResponse, ApiError>`
- **Wire**: `POST /dealCustomFieldData/bulkCreate`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldDataBulkCreateResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.BulkCreateACustomDealFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealCustomFieldDataBulkCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataBulkCreateRequest` | `dealCustomFieldDataBulkCreateRequestSchema` | `src/models/deal-custom-field-data-bulk-create-request.ts` |
| `DealCustomFieldDataBulkCreateResponse` | `dealCustomFieldDataBulkCreateResponseSchema` | `src/models/deal-custom-field-data-bulk-create-response.ts` |

### bulkUpdateACustomFieldValue

- **Signature**: `bulkUpdateACustomFieldValue(request?: Deals.BulkUpdateACustomFieldValueRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataBulkUpdateResponse, ApiError>`
- **Wire**: `PATCH /dealCustomFieldData/bulkUpdate`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldDataBulkUpdateResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.BulkUpdateACustomFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealCustomFieldDataBulkUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataBulkUpdateRequest` | `dealCustomFieldDataBulkUpdateRequestSchema` | `src/models/deal-custom-field-data-bulk-update-request.ts` |
| `DealCustomFieldDataBulkUpdateResponse` | `dealCustomFieldDataBulkUpdateResponseSchema` | `src/models/deal-custom-field-data-bulk-update-response.ts` |

### bulkUpdateDealOwners

- **Signature**: `bulkUpdateDealOwners(request?: Deals.BulkUpdateDealOwnersRequest, options?: RequestOptions): ApiPromise<DealsBulkUpdateResponse, Deals.BulkUpdateDealOwnersError>`
- **Wire**: `PATCH /deals/bulkUpdate`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealsBulkUpdateResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.BulkUpdateDealOwnersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealsBulkUpdate422ErrorBulkUpdateDealOwners"` [422] `DealsBulkUpdate422ErrorBulkUpdateDealOwners` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.BulkUpdateDealOwnersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealsBulkUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsBulkUpdateRequest` | `dealsBulkUpdateRequestSchema` | `src/models/deals-bulk-update-request.ts` |
| `DealsBulkUpdateResponse` | `dealsBulkUpdateResponseSchema` | `src/models/deals-bulk-update-response.ts` |
| `DealsBulkUpdate422ErrorBulkUpdateDealOwners` | `dealsBulkUpdate422ErrorBulkUpdateDealOwnersSchema` | `src/models/deals-bulk-update422-error-bulk-update-deal-owners.ts` |

### createADealNew

- **Signature**: `createADealNew(request?: Deals.CreateADealNewRequest, options?: RequestOptions): ApiPromise<unknown, Deals.CreateADealNewError>`
- **Wire**: `POST /deals`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateADealNewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateADealNewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsRequest` | `dealsRequestSchema` | `src/models/deals-request.ts` |

### createADealNote

- **Signature**: `createADealNote(request: Deals.CreateADealNoteRequest, options?: RequestOptions): ApiPromise<DealsNotesResponse, ApiError>`
- **Wire**: `POST /deals/{id}/notes`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealsNotesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.CreateADealNoteRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `DealsNotesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsNotesRequest` | `dealsNotesRequestSchema` | `src/models/deals-notes-request.ts` |
| `DealsNotesResponse` | `dealsNotesResponseSchema` | `src/models/deals-notes-response.ts` |

### createADealRole

- **Signature**: `createADealRole(request?: Deals.CreateADealRoleRequest, options?: RequestOptions): ApiPromise<DealRolesResponseCreateADealRole, Deals.CreateADealRoleError>`
- **Wire**: `POST /dealRoles`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealRolesResponseCreateADealRole`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateADealRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateADealRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealRolesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealRolesRequest` | `dealRolesRequestSchema` | `src/models/deal-roles-request.ts` |
| `DealRolesResponseCreateADealRole` | `dealRolesResponseCreateADealRoleSchema` | `src/models/deal-roles-response-create-adeal-role.ts` |

### createADealStage

- **Signature**: `createADealStage(request?: Deals.CreateADealStageRequest, options?: RequestOptions): ApiPromise<DealStagesResponse, Deals.CreateADealStageError>`
- **Wire**: `POST /dealStages`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealStagesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateADealStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateADealStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `reorder` | `query` | `number` | no |
| `body` | `body` | `DealStagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealStagesRequest` | `dealStagesRequestSchema` | `src/models/deal-stages-request.ts` |
| `DealStagesResponse` | `dealStagesResponseSchema` | `src/models/deal-stages-response.ts` |

### createADealTaskType

- **Signature**: `createADealTaskType(request?: Deals.CreateADealTaskTypeRequest, options?: RequestOptions): ApiPromise<DealTasktypesResponse, Deals.CreateADealTaskTypeError>`
- **Wire**: `POST /dealTasktypes`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealTasktypesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateADealTaskTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateADealTaskTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealTasktypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasktypesRequest` | `dealTasktypesRequestSchema` | `src/models/deal-tasktypes-request.ts` |
| `DealTasktypesResponse` | `dealTasktypesResponseSchema` | `src/models/deal-tasktypes-response.ts` |

### createAPipeline

- **Signature**: `createAPipeline(request?: Deals.CreateAPipelineRequest, options?: RequestOptions): ApiPromise<DealGroupsResponse, Deals.CreateAPipelineError>`
- **Wire**: `POST /dealGroups`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealGroupsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateAPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateAPipelineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealGroupsRequest` | `dealGroupsRequestSchema` | `src/models/deal-groups-request.ts` |
| `DealGroupsResponse` | `dealGroupsResponseSchema` | `src/models/deal-groups-response.ts` |

### createCustomDealFieldMeta

- **Signature**: `createCustomDealFieldMeta(request?: Deals.CreateCustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise<DealCustomFieldMetaResponse, Deals.CreateCustomDealFieldMetaError>`
- **Wire**: `POST /dealCustomFieldMeta`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateCustomDealFieldMetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error422"` [422] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateCustomDealFieldMetaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealCustomFieldMetaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldMetaRequest` | `dealCustomFieldMetaRequestSchema` | `src/models/deal-custom-field-meta-request.ts` |
| `DealCustomFieldMetaResponse` | `dealCustomFieldMetaResponseSchema` | `src/models/deal-custom-field-meta-response.ts` |

### createCustomDealFieldValue

- **Signature**: `createCustomDealFieldValue(request?: Deals.CreateCustomDealFieldValueRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataResponse, Deals.CreateCustomDealFieldValueError>`
- **Wire**: `POST /dealCustomFieldData`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldDataResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateCustomDealFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldDataResponseCreateCustomDealFieldValueOneOf"` [422] `DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateCustomDealFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealCustomFieldDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataRequest` | `dealCustomFieldDataRequestSchema` | `src/models/deal-custom-field-data-request.ts` |
| `DealCustomFieldDataResponse` | `dealCustomFieldDataResponseSchema` | `src/models/deal-custom-field-data-response.ts` |
| `DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf` | `dealCustomFieldDataResponseCreateCustomDealFieldValueOneOfSchema` | `src/models/unions/deal-custom-field-data-response-create-custom-deal-field-value-one-of.ts` |

### createTask

- **Signature**: `createTask(request?: Deals.CreateTaskRequest, options?: RequestOptions): ApiPromise<unknown, Deals.CreateTaskError>`
- **Wire**: `POST /dealTasks`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.CreateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.CreateTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DealTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasksRequest` | `dealTasksRequestSchema` | `src/models/deal-tasks-request.ts` |

### deleteACustomDealFieldData

- **Signature**: `deleteACustomDealFieldData(request: Deals.DeleteACustomDealFieldDataRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataResponseDeleteACustomDealFieldData, Deals.DeleteACustomDealFieldDataError>`
- **Wire**: `DELETE /dealCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldDataResponseDeleteACustomDealFieldData`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteACustomDealFieldDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldData404ErrorModel"` [404] `DealCustomFieldData404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteACustomDealFieldDataRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataResponseDeleteACustomDealFieldData` | `dealCustomFieldDataResponseDeleteACustomDealFieldDataSchema` | `src/models/deal-custom-field-data-response-delete-acustom-deal-field-data.ts` |
| `DealCustomFieldData404ErrorModel` | `dealCustomFieldData404ErrorModelSchema` | `src/models/deal-custom-field-data404-error-model.ts` |

### deleteACustomDealFieldMeta

- **Signature**: `deleteACustomDealFieldMeta(request: Deals.DeleteACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise<DealCustomFieldMetaResponseDeleteACustomDealFieldMeta, Deals.DeleteACustomDealFieldMetaError>`
- **Wire**: `DELETE /dealCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldMetaResponseDeleteACustomDealFieldMeta`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteACustomDealFieldMetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldMeta404ErrorModel"` [404] `DealCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteACustomDealFieldMetaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldMetaResponseDeleteACustomDealFieldMeta` | `dealCustomFieldMetaResponseDeleteACustomDealFieldMetaSchema` | `src/models/deal-custom-field-meta-response-delete-acustom-deal-field-meta.ts` |
| `DealCustomFieldMeta404ErrorModel` | `dealCustomFieldMeta404ErrorModelSchema` | `src/models/deal-custom-field-meta404-error-model.ts` |

### deleteADeal

- **Signature**: `deleteADeal(request: Deals.DeleteADealRequest, options?: RequestOptions): ApiPromise<unknown, Deals.DeleteADealError>`
- **Wire**: `DELETE /deals/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteADealError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteADealRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteADealRole

- **Signature**: `deleteADealRole(request: Deals.DeleteADealRoleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Deals.DeleteADealRoleError>`
- **Wire**: `DELETE /dealRoles/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteADealRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteADealRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### deleteADealStage

- **Signature**: `deleteADealStage(request: Deals.DeleteADealStageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /dealStages/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.DeleteADealStageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteADealTaskType

- **Signature**: `deleteADealTaskType(request: Deals.DeleteADealTaskTypeRequest, options?: RequestOptions): ApiPromise<undefined, Deals.DeleteADealTaskTypeError>`
- **Wire**: `DELETE /dealTasktypes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteADealTaskTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteADealTaskTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteAPipeline

- **Signature**: `deleteAPipeline(request: Deals.DeleteAPipelineRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `DELETE /dealGroups/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.DeleteAPipelineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteTask

- **Signature**: `deleteTask(request: Deals.DeleteTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Deals.DeleteTaskError>`
- **Wire**: `DELETE /dealTasks/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.DeleteTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.DeleteTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### getTask

- **Signature**: `getTask(request: Deals.GetTaskRequest, options?: RequestOptions): ApiPromise<DealTasksResponseGetTask, Deals.GetTaskError>`
- **Wire**: `GET /dealTasks/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealTasksResponseGetTask`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.GetTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.GetTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasksResponseGetTask` | `dealTasksResponseGetTaskSchema` | `src/models/deal-tasks-response-get-task.ts` |

### listAllCustomFielddataFieldValues

- **Signature**: `listAllCustomFielddataFieldValues(request?: Deals.ListAllCustomFielddataFieldValuesRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataResponseListAllCustomFielddataFieldValues, ApiError>`
- **Wire**: `GET /dealCustomFieldData`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealCustomFieldDataResponseListAllCustomFielddataFieldValues`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.ListAllCustomFielddataFieldValuesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersDealId` | `query` | `filters[dealId]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataResponseListAllCustomFielddataFieldValues` | `dealCustomFieldDataResponseListAllCustomFielddataFieldValuesSchema` | `src/models/deal-custom-field-data-response-list-all-custom-fielddata-field-values.ts` |

### listAllDealActivities

- **Signature**: `listAllDealActivities(request?: Deals.ListAllDealActivitiesRequest, options?: RequestOptions): ApiPromise<unknown, Deals.ListAllDealActivitiesError>`
- **Wire**: `GET /dealActivities`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllDealActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllDealActivitiesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `exclude` | `query` | — | `string` | no |
| `deal` | `query` | — | `string` | no |
| `filtersDataType` | `query` | `filters[data_type]` | `string` | no |
| `filtersDataId` | `query` | `filters[data_id]` | `string` | no |

### listAllDealRoles

- **Signature**: `listAllDealRoles(request?: Deals.ListAllDealRolesRequest, options?: RequestOptions): ApiPromise<DealRolesResponse, Deals.ListAllDealRolesError>`
- **Wire**: `GET /dealRoles`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealRolesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllDealRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllDealRolesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `search` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealRolesResponse` | `dealRolesResponseSchema` | `src/models/deal-roles-response.ts` |

### listAllDealStages

- **Signature**: `listAllDealStages(request?: Deals.ListAllDealStagesRequest, options?: RequestOptions): ApiPromise<DealStagesResponseListAllDealStages, Deals.ListAllDealStagesError>`
- **Wire**: `GET /dealStages`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealStagesResponseListAllDealStages`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllDealStagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllDealStagesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersTitle` | `query` | `filters[title]` | `string` | no |
| `filtersDGroupid` | `query` | `filters[d_groupid]` | `string` | no |
| `ordersTitle` | `query` | `orders[title]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealStagesResponseListAllDealStages` | `dealStagesResponseListAllDealStagesSchema` | `src/models/deal-stages-response-list-all-deal-stages.ts` |

### listAllDealTaskTypes

- **Signature**: `listAllDealTaskTypes(options?: RequestOptions): ApiPromise<DealTasktypesResponseListAllDealTaskTypes, Deals.ListAllDealTaskTypesError>`
- **Wire**: `GET /dealTasktypes`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealTasktypesResponseListAllDealTaskTypes`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllDealTaskTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasktypesResponseListAllDealTaskTypes` | `dealTasktypesResponseListAllDealTaskTypesSchema` | `src/models/deal-tasktypes-response-list-all-deal-task-types.ts` |

### listAllDeals

- **Signature**: `listAllDeals(request?: Deals.ListAllDealsRequest, options?: RequestOptions): ApiPromise<DealsResponse, Deals.ListAllDealsError>`
- **Wire**: `GET /deals`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllDealsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllDealsRequest` (26):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `filtersSearch` | `query` | `filters[search]` | `string` | no | — |
| `filtersSearchField` | `query` | `filters[search_field]` | `string` | no | — |
| `filtersTitle` | `query` | `filters[title]` | `string` | no | — |
| `filtersStage` | `query` | `filters[stage]` | `number` | no | — |
| `filtersGroup` | `query` | `filters[group]` | `number` | no | — |
| `filtersStatus` | `query` | `filters[status]` | `number` | no | — |
| `filtersOwner` | `query` | `filters[owner]` | `number` | no | — |
| `filtersNextdateRange` | `query` | `filters[nextdate_range]` | `string` | no | — |
| `filtersTag` | `query` | `filters[tag]` | `string` | no | — |
| `filtersTasktype` | `query` | `filters[tasktype]` | `string` | no | — |
| `filtersCreatedBefore` | `query` | `filters[created_before]` | `string` (date) | no | — |
| `filtersCreatedAfter` | `query` | `filters[created_after]` | `string` (date) | no | — |
| `filtersUpdatedBefore` | `query` | `filters[updated_before]` | `string` (date) | no | — |
| `filtersUpdatedAfter` | `query` | `filters[updated_after]` | `string` (date) | no | — |
| `filtersOrganization` | `query` | `filters[organization]` | `number` | no | — |
| `filtersMinimumValue` | `query` | `filters[minimum_value]` | `number` | no | — |
| `filtersMaximumValue` | `query` | `filters[maximum_value]` | `number` | no | — |
| `filtersScoreGreaterThan` | `query` | `filters[score_greater_than]` | `string` | no | — |
| `filtersScoreLessThan` | `query` | `filters[score_less_than]` | `string` | no | — |
| `filtersScore` | `query` | `filters[score]` | `string` | no | — |
| `ordersTitle` | `query` | `orders[title]` | `string` | no | `"ASC"` |
| `ordersValue` | `query` | `orders[value]` | `string` | no | `"ASC"` |
| `ordersCdate` | `query` | `orders[cdate]` | `string` | no | `"ASC"` |
| `ordersContactName` | `query` | `orders[contact_name]` | `string` | no | `"ASC"` |
| `ordersContactOrgname` | `query` | `orders[contact_orgname]` | `string` | no | `"ASC"` |
| `ordersNextAction` | `query` | `orders[next-action]` | `string` | no | `"ASC"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsResponse` | `dealsResponseSchema` | `src/models/deals-response.ts` |

### listAllPipelines

- **Signature**: `listAllPipelines(request?: Deals.ListAllPipelinesRequest, options?: RequestOptions): ApiPromise<DealGroupsResponseListAllPipelines, Deals.ListAllPipelinesError>`
- **Wire**: `GET /dealGroups`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealGroupsResponseListAllPipelines`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllPipelinesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `filtersTitle` | `query` | `filters[title]` | `string` | no | — |
| `filtersHaveStages` | `query` | `filters[have_stages]` | `number` | no | — |
| `ordersTitle` | `query` | `orders[title]` | `string` | no | `"ASC"` |
| `ordersPopular` | `query` | `orders[popular]` | `string` | no | `"ASC"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealGroupsResponseListAllPipelines` | `dealGroupsResponseListAllPipelinesSchema` | `src/models/deal-groups-response-list-all-pipelines.ts` |

### listAllTasks

- **Signature**: `listAllTasks(request?: Deals.ListAllTasksRequest, options?: RequestOptions): ApiPromise<DealTasksResponse, Deals.ListAllTasksError>`
- **Wire**: `GET /dealTasks`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealTasksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.ListAllTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.ListAllTasksRequest` (13):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersTitle` | `query` | `filters[title]` | `string` | no |
| `filtersReltype` | `query` | `filters[reltype]` | `string` | no |
| `filtersRelid` | `query` | `filters[relid]` | `number` | no |
| `filtersStatus` | `query` | `filters[status]` | `number` | no |
| `filtersNote` | `query` | `filters[note]` | `string` | no |
| `filtersDuedate` | `query` | `filters[duedate]` | `string` (date) | no |
| `filtersDTasktypeid` | `query` | `filters[d_tasktypeid]` | `number` | no |
| `filtersUserid` | `query` | `filters[userid]` | `number` | no |
| `filtersDueAfter` | `query` | `filters[due_after]` | `string` | no |
| `fitlersDueBefore` | `query` | `Fitlers[due_before]` | `string` | no |
| `filtersDuedateRange` | `query` | `filters[duedate_range]` | `string` | no |
| `filtersAssigneeUserid` | `query` | `filters[assignee_userid]` | `number` | no |
| `filtersOutcomeId` | `query` | `filters[outcome_id]` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasksResponse` | `dealTasksResponseSchema` | `src/models/deal-tasks-response.ts` |

### moveDealTasksToAnotherDealTaskType

- **Signature**: `moveDealTasksToAnotherDealTaskType(request: Deals.MoveDealTasksToAnotherDealTaskTypeRequest, options?: RequestOptions): ApiPromise<DealTasktypesDealTasksResponse, Deals.MoveDealTasksToAnotherDealTaskTypeError>`
- **Wire**: `PUT /dealTasktypes/{id}/dealTasks`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealTasktypesDealTasksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.MoveDealTasksToAnotherDealTaskTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.MoveDealTasksToAnotherDealTaskTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealTasktypesDealTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasktypesDealTasksRequest` | `dealTasktypesDealTasksRequestSchema` | `src/models/deal-tasktypes-deal-tasks-request.ts` |
| `DealTasktypesDealTasksResponse` | `dealTasktypesDealTasksResponseSchema` | `src/models/deal-tasktypes-deal-tasks-response.ts` |

### moveDealsToAnotherDealStage

- **Signature**: `moveDealsToAnotherDealStage(request: Deals.MoveDealsToAnotherDealStageRequest, options?: RequestOptions): ApiPromise<DealStagesDealsResponse, Deals.MoveDealsToAnotherDealStageError>`
- **Wire**: `PUT /dealStages/{id}/deals`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealStagesDealsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.MoveDealsToAnotherDealStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealStagesDeals422ErrorMoveDealsToAnotherDealStage"` [422] `DealStagesDeals422ErrorMoveDealsToAnotherDealStage` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.MoveDealsToAnotherDealStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealStagesDealsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealStagesDealsRequest` | `dealStagesDealsRequestSchema` | `src/models/deal-stages-deals-request.ts` |
| `DealStagesDealsResponse` | `dealStagesDealsResponseSchema` | `src/models/deal-stages-deals-response.ts` |
| `DealStagesDeals422ErrorMoveDealsToAnotherDealStage` | `dealStagesDeals422ErrorMoveDealsToAnotherDealStageSchema` | `src/models/deal-stages-deals422-error-move-deals-to-another-deal-stage.ts` |

### retrieveACustomDealFieldMeta

- **Signature**: `retrieveACustomDealFieldMeta(request: Deals.RetrieveACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise<DealCustomFieldMetaResponse, Deals.RetrieveACustomDealFieldMetaError>`
- **Wire**: `GET /dealCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveACustomDealFieldMetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldMeta404ErrorModel"` [404] `DealCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveACustomDealFieldMetaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldMetaResponse` | `dealCustomFieldMetaResponseSchema` | `src/models/deal-custom-field-meta-response.ts` |
| `DealCustomFieldMeta404ErrorModel` | `dealCustomFieldMeta404ErrorModelSchema` | `src/models/deal-custom-field-meta404-error-model.ts` |

### retrieveACustomDealFieldValue

- **Signature**: `retrieveACustomDealFieldValue(request: Deals.RetrieveACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataResponse, Deals.RetrieveACustomDealFieldValueError>`
- **Wire**: `GET /dealCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealCustomFieldDataResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveACustomDealFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldData404ErrorModel"` [404] `DealCustomFieldData404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveACustomDealFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataResponse` | `dealCustomFieldDataResponseSchema` | `src/models/deal-custom-field-data-response.ts` |
| `DealCustomFieldData404ErrorModel` | `dealCustomFieldData404ErrorModelSchema` | `src/models/deal-custom-field-data404-error-model.ts` |

### retrieveADeal

- **Signature**: `retrieveADeal(request: Deals.RetrieveADealRequest, options?: RequestOptions): ApiPromise<DealsResponseRetrieveADeal, ApiError>`
- **Wire**: `GET /deals/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealsResponseRetrieveADeal`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.RetrieveADealRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsResponseRetrieveADeal` | `dealsResponseRetrieveADealSchema` | `src/models/deals-response-retrieve-adeal.ts` |

### retrieveADealStage

- **Signature**: `retrieveADealStage(request: Deals.RetrieveADealStageRequest, options?: RequestOptions): ApiPromise<DealStagesResponseRetrieveADealStage, Deals.RetrieveADealStageError>`
- **Wire**: `GET /dealStages/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealStagesResponseRetrieveADealStage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveADealStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveADealStageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealStagesResponseRetrieveADealStage` | `dealStagesResponseRetrieveADealStageSchema` | `src/models/deal-stages-response-retrieve-adeal-stage.ts` |

### retrieveADealTaskType

- **Signature**: `retrieveADealTaskType(request: Deals.RetrieveADealTaskTypeRequest, options?: RequestOptions): ApiPromise<DealTasktypesResponse, Deals.RetrieveADealTaskTypeError>`
- **Wire**: `GET /dealTasktypes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealTasktypesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveADealTaskTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveADealTaskTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasktypesResponse` | `dealTasktypesResponseSchema` | `src/models/deal-tasktypes-response.ts` |

### retrieveAPipeline

- **Signature**: `retrieveAPipeline(request: Deals.RetrieveAPipelineRequest, options?: RequestOptions): ApiPromise<DealGroupsResponseRetrieveAPipeline, Deals.RetrieveAPipelineError>`
- **Wire**: `GET /dealGroups/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealGroupsResponseRetrieveAPipeline`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveAPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveAPipelineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealGroupsResponseRetrieveAPipeline` | `dealGroupsResponseRetrieveAPipelineSchema` | `src/models/deal-groups-response-retrieve-apipeline.ts` |

### retrieveAllCustomDealFieldMeta

- **Signature**: `retrieveAllCustomDealFieldMeta(request?: Deals.RetrieveAllCustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise<DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta, ApiError>`
- **Wire**: `GET /dealCustomFieldMeta`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.RetrieveAllCustomDealFieldMetaRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta` | `dealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema` | `src/models/deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.ts` |

### retrieveInaccessiblePipelinesByUser

- **Signature**: `retrieveInaccessiblePipelinesByUser(request: Deals.RetrieveInaccessiblePipelinesByUserRequest, options?: RequestOptions): ApiPromise<DealGroupGetInaccessibleDealGroupsResponse, Deals.RetrieveInaccessiblePipelinesByUserError>`
- **Wire**: `GET /dealGroup/get_inaccessible_deal_groups`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DealGroupGetInaccessibleDealGroupsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.RetrieveInaccessiblePipelinesByUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser"` [422] `DealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.RetrieveInaccessiblePipelinesByUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dealIds` | `query` | `dealIds[]` | `number[]` | yes |
| `userId` | `query` | — | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealGroupGetInaccessibleDealGroupsResponse` | `dealGroupGetInaccessibleDealGroupsResponseSchema` | `src/models/deal-group-get-inaccessible-deal-groups-response.ts` |
| `DealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser` | `dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUserSchema` | `src/models/deal-group-get-inaccessible-deal-groups422-error-retrieve-inaccessible-pipelines-by-user.ts` |

### updateACustomDealFieldMeta

- **Signature**: `updateACustomDealFieldMeta(request: Deals.UpdateACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise<DealCustomFieldMetaResponse, Deals.UpdateACustomDealFieldMetaError>`
- **Wire**: `PUT /dealCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateACustomDealFieldMetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldMeta404ErrorModel"` [404] `DealCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateACustomDealFieldMetaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealCustomFieldMetaRequestUpdateACustomDealFieldMeta` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldMetaRequestUpdateACustomDealFieldMeta` | `dealCustomFieldMetaRequestUpdateACustomDealFieldMetaSchema` | `src/models/deal-custom-field-meta-request-update-acustom-deal-field-meta.ts` |
| `DealCustomFieldMetaResponse` | `dealCustomFieldMetaResponseSchema` | `src/models/deal-custom-field-meta-response.ts` |
| `DealCustomFieldMeta404ErrorModel` | `dealCustomFieldMeta404ErrorModelSchema` | `src/models/deal-custom-field-meta404-error-model.ts` |

### updateACustomDealFieldValue

- **Signature**: `updateACustomDealFieldValue(request: Deals.UpdateACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise<DealCustomFieldDataResponse, Deals.UpdateACustomDealFieldValueError>`
- **Wire**: `PUT /dealCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealCustomFieldDataResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateACustomDealFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dealCustomFieldData404ErrorModel"` [404] `DealCustomFieldData404ErrorModel` · `"dealCustomFieldData422ErrorUpdateACustomDealFieldValue"` [422] `DealCustomFieldData422ErrorUpdateACustomDealFieldValue` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateACustomDealFieldValueRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealCustomFieldDataRequestUpdateACustomDealFieldValue` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealCustomFieldDataRequestUpdateACustomDealFieldValue` | `dealCustomFieldDataRequestUpdateACustomDealFieldValueSchema` | `src/models/deal-custom-field-data-request-update-acustom-deal-field-value.ts` |
| `DealCustomFieldDataResponse` | `dealCustomFieldDataResponseSchema` | `src/models/deal-custom-field-data-response.ts` |
| `DealCustomFieldData404ErrorModel` | `dealCustomFieldData404ErrorModelSchema` | `src/models/deal-custom-field-data404-error-model.ts` |
| `DealCustomFieldData422ErrorUpdateACustomDealFieldValue` | `dealCustomFieldData422ErrorUpdateACustomDealFieldValueSchema` | `src/models/deal-custom-field-data422-error-update-acustom-deal-field-value.ts` |

### updateADealNew

- **Signature**: `updateADealNew(request: Deals.UpdateADealNewRequest, options?: RequestOptions): ApiPromise<unknown, Deals.UpdateADealNewError>`
- **Wire**: `PUT /deals/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateADealNewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateADealNewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealsRequestUpdateADealNew` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsRequestUpdateADealNew` | `dealsRequestUpdateADealNewSchema` | `src/models/deals-request-update-adeal-new.ts` |

### updateADealNote

- **Signature**: `updateADealNote(request: Deals.UpdateADealNoteRequest, options?: RequestOptions): ApiPromise<DealsNotesResponseUpdateADealNote, ApiError>`
- **Wire**: `PUT /deals/{id}/notes/{noteId}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealsNotesResponseUpdateADealNote`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Deals.UpdateADealNoteRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `noteId` | `path` | `string` | yes |
| `body` | `body` | `DealsNotesRequestUpdateADealNote` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealsNotesRequestUpdateADealNote` | `dealsNotesRequestUpdateADealNoteSchema` | `src/models/deals-notes-request-update-adeal-note.ts` |
| `DealsNotesResponseUpdateADealNote` | `dealsNotesResponseUpdateADealNoteSchema` | `src/models/deals-notes-response-update-adeal-note.ts` |

### updateADealStage

- **Signature**: `updateADealStage(request: Deals.UpdateADealStageRequest, options?: RequestOptions): ApiPromise<DealStagesResponse, Deals.UpdateADealStageError>`
- **Wire**: `PUT /dealStages/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealStagesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateADealStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateADealStageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `reorder` | `query` | `number` | no |
| `body` | `body` | `DealStagesRequestUpdateADealStage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealStagesRequestUpdateADealStage` | `dealStagesRequestUpdateADealStageSchema` | `src/models/deal-stages-request-update-adeal-stage.ts` |
| `DealStagesResponse` | `dealStagesResponseSchema` | `src/models/deal-stages-response.ts` |

### updateADealTaskType

- **Signature**: `updateADealTaskType(request: Deals.UpdateADealTaskTypeRequest, options?: RequestOptions): ApiPromise<DealTasktypesResponse, Deals.UpdateADealTaskTypeError>`
- **Wire**: `PUT /dealTasktypes/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealTasktypesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateADealTaskTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateADealTaskTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealTasktypesRequestUpdateADealTaskType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasktypesRequestUpdateADealTaskType` | `dealTasktypesRequestUpdateADealTaskTypeSchema` | `src/models/deal-tasktypes-request-update-adeal-task-type.ts` |
| `DealTasktypesResponse` | `dealTasktypesResponseSchema` | `src/models/deal-tasktypes-response.ts` |

### updateAPipeline

- **Signature**: `updateAPipeline(request: Deals.UpdateAPipelineRequest, options?: RequestOptions): ApiPromise<DealGroupsResponseUpdateAPipeline, Deals.UpdateAPipelineError>`
- **Wire**: `PUT /dealGroups/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DealGroupsResponseUpdateAPipeline`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateAPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateAPipelineRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealGroupsRequestUpdateAPipeline` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealGroupsRequestUpdateAPipeline` | `dealGroupsRequestUpdateAPipelineSchema` | `src/models/deal-groups-request-update-apipeline.ts` |
| `DealGroupsResponseUpdateAPipeline` | `dealGroupsResponseUpdateAPipelineSchema` | `src/models/deal-groups-response-update-apipeline.ts` |

### updateTask

- **Signature**: `updateTask(request: Deals.UpdateTaskRequest, options?: RequestOptions): ApiPromise<unknown, Deals.UpdateTaskError>`
- **Wire**: `PUT /dealTasks/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Deals.UpdateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deals.UpdateTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `DealTasksRequestUpdateTask` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DealTasksRequestUpdateTask` | `dealTasksRequestUpdateTaskSchema` | `src/models/deal-tasks-request-update-task.ts` |

