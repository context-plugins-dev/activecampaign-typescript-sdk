<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tasks — operations

Accessor: `client.tasks` · Source: `src/resources/tasks.ts` · 11 operations · Request and error types: namespace `Tasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createATaskOutcome

- **Signature**: `createATaskOutcome(request?: Tasks.CreateATaskOutcomeRequest, options?: RequestOptions): ApiPromise<TaskOutcomesResponse, Tasks.CreateATaskOutcomeError>`
- **Wire**: `POST /taskOutcomes`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TaskOutcomesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.CreateATaskOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taskOutcomes422ErrorCreateATaskOutcome"` [422] `TaskOutcomes422ErrorCreateATaskOutcome` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.CreateATaskOutcomeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TaskOutcomesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskOutcomesRequest` | `taskOutcomesRequestSchema` | `src/models/task-outcomes-request.ts` |
| `TaskOutcomesResponse` | `taskOutcomesResponseSchema` | `src/models/task-outcomes-response.ts` |
| `TaskOutcomes422ErrorCreateATaskOutcome` | `taskOutcomes422ErrorCreateATaskOutcomeSchema` | `src/models/task-outcomes422-error-create-atask-outcome.ts` |

### createATaskOutcome1

- **Signature**: `createATaskOutcome1(request?: Tasks.CreateATaskOutcome1Request, options?: RequestOptions): ApiPromise<TasktypeOutcomeRelsResponse, Tasks.CreateATaskOutcome1Error>`
- **Wire**: `POST /tasktypeOutcomeRels`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TasktypeOutcomeRelsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.CreateATaskOutcome1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"tasktypeOutcomeRels422ErrorCreateATaskOutcome1"` [422] `TasktypeOutcomeRels422ErrorCreateATaskOutcome1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.CreateATaskOutcome1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TasktypeOutcomeRelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TasktypeOutcomeRelsRequest` | `tasktypeOutcomeRelsRequestSchema` | `src/models/tasktype-outcome-rels-request.ts` |
| `TasktypeOutcomeRelsResponse` | `tasktypeOutcomeRelsResponseSchema` | `src/models/tasktype-outcome-rels-response.ts` |
| `TasktypeOutcomeRels422ErrorCreateATaskOutcome1` | `tasktypeOutcomeRels422ErrorCreateATaskOutcome1Schema` | `src/models/tasktype-outcome-rels422-error-create-atask-outcome1.ts` |

### createATaskReminder

- **Signature**: `createATaskReminder(request?: Tasks.CreateATaskReminderRequest, options?: RequestOptions): ApiPromise<unknown, Tasks.CreateATaskReminderError>`
- **Wire**: `POST /taskNotifications`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.CreateATaskReminderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error422"` [422] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.CreateATaskReminderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TaskNotificationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskNotificationsRequest` | `taskNotificationsRequestSchema` | `src/models/task-notifications-request.ts` |

### deleteATaskOutcome

- **Signature**: `deleteATaskOutcome(request: Tasks.DeleteATaskOutcomeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.DeleteATaskOutcomeError>`
- **Wire**: `DELETE /taskOutccomes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.DeleteATaskOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taskOutccomes404ErrorDeleteATaskOutcome"` [404] `TaskOutccomes404ErrorDeleteATaskOutcome` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.DeleteATaskOutcomeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskOutccomes404ErrorDeleteATaskOutcome` | `taskOutccomes404ErrorDeleteATaskOutcomeSchema` | `src/models/task-outccomes404-error-delete-atask-outcome.ts` |

### deleteATaskTypeOutcomeRelation

- **Signature**: `deleteATaskTypeOutcomeRelation(request: Tasks.DeleteATaskTypeOutcomeRelationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.DeleteATaskTypeOutcomeRelationError>`
- **Wire**: `DELETE /tasktypeOutcomeRels/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.DeleteATaskTypeOutcomeRelationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"tasktypeOutcomeRels404ErrorModel"` [404] `TasktypeOutcomeRels404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.DeleteATaskTypeOutcomeRelationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TasktypeOutcomeRels404ErrorModel` | `tasktypeOutcomeRels404ErrorModelSchema` | `src/models/tasktype-outcome-rels404-error-model.ts` |

### listAllTaskOutcomes

- **Signature**: `listAllTaskOutcomes(request?: Tasks.ListAllTaskOutcomesRequest, options?: RequestOptions): ApiPromise<TaskOutcomesResponseListAllTaskOutcomes, Tasks.ListAllTaskOutcomesError>`
- **Wire**: `GET /taskOutcomes`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TaskOutcomesResponseListAllTaskOutcomes`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.ListAllTaskOutcomesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.ListAllTaskOutcomesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersSentiment` | `query` | `filters[sentiment]` | `FiltersSentiment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersSentiment` | `filtersSentimentSchema` | `src/models/filters-sentiment.ts` |
| `TaskOutcomesResponseListAllTaskOutcomes` | `taskOutcomesResponseListAllTaskOutcomesSchema` | `src/models/task-outcomes-response-list-all-task-outcomes.ts` |

### listAllTaskTypeOutcomeRelations

- **Signature**: `listAllTaskTypeOutcomeRelations(options?: RequestOptions): ApiPromise<TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations, Tasks.ListAllTaskTypeOutcomeRelationsError>`
- **Wire**: `GET /tasktypeOutcomeRels`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.ListAllTaskTypeOutcomeRelationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations` | `tasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelationsSchema` | `src/models/tasktype-outcome-rels-response-list-all-task-type-outcome-relations.ts` |

### retrieveATaskOutcome

- **Signature**: `retrieveATaskOutcome(request: Tasks.RetrieveATaskOutcomeRequest, options?: RequestOptions): ApiPromise<TaskOutcomesResponseRetrieveATaskOutcome, Tasks.RetrieveATaskOutcomeError>`
- **Wire**: `GET /taskOutcomes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TaskOutcomesResponseRetrieveATaskOutcome`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.RetrieveATaskOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taskOutcomes404ErrorRetrieveATaskOutcome"` [404] `TaskOutcomes404ErrorRetrieveATaskOutcome` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.RetrieveATaskOutcomeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskOutcomesResponseRetrieveATaskOutcome` | `taskOutcomesResponseRetrieveATaskOutcomeSchema` | `src/models/task-outcomes-response-retrieve-atask-outcome.ts` |
| `TaskOutcomes404ErrorRetrieveATaskOutcome` | `taskOutcomes404ErrorRetrieveATaskOutcomeSchema` | `src/models/task-outcomes404-error-retrieve-atask-outcome.ts` |

### retrieveATaskTypeOutcomeRelation

- **Signature**: `retrieveATaskTypeOutcomeRelation(request: Tasks.RetrieveATaskTypeOutcomeRelationRequest, options?: RequestOptions): ApiPromise<TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation, Tasks.RetrieveATaskTypeOutcomeRelationError>`
- **Wire**: `GET /tasktypeOutcomeRels/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.RetrieveATaskTypeOutcomeRelationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"tasktypeOutcomeRels404ErrorModel"` [404] `TasktypeOutcomeRels404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.RetrieveATaskTypeOutcomeRelationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation` | `tasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelationSchema` | `src/models/tasktype-outcome-rels-response-retrieve-atask-type-outcome-relation.ts` |
| `TasktypeOutcomeRels404ErrorModel` | `tasktypeOutcomeRels404ErrorModelSchema` | `src/models/tasktype-outcome-rels404-error-model.ts` |

### updateATaskOutcome

- **Signature**: `updateATaskOutcome(request: Tasks.UpdateATaskOutcomeRequest, options?: RequestOptions): ApiPromise<TaskOutccomesResponse, Tasks.UpdateATaskOutcomeError>`
- **Wire**: `PUT /taskOutccomes/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TaskOutccomesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.UpdateATaskOutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taskOutccomes422ErrorUpdateATaskOutcome"` [422] `TaskOutccomes422ErrorUpdateATaskOutcome` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.UpdateATaskOutcomeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `TaskOutccomesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TaskOutccomesRequest` | `taskOutccomesRequestSchema` | `src/models/task-outccomes-request.ts` |
| `TaskOutccomesResponse` | `taskOutccomesResponseSchema` | `src/models/task-outccomes-response.ts` |
| `TaskOutccomes422ErrorUpdateATaskOutcome` | `taskOutccomes422ErrorUpdateATaskOutcomeSchema` | `src/models/task-outccomes422-error-update-atask-outcome.ts` |

### updateATaskOutcome1

- **Signature**: `updateATaskOutcome1(request: Tasks.UpdateATaskOutcome1Request, options?: RequestOptions): ApiPromise<TasktypeOutcomeRelsResponseUpdateATaskOutcome1, Tasks.UpdateATaskOutcome1Error>`
- **Wire**: `PUT /tasktypeOutcomeRels/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TasktypeOutcomeRelsResponseUpdateATaskOutcome1`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tasks.UpdateATaskOutcome1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf"` [422] `TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.UpdateATaskOutcome1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `TasktypeOutcomeRelsRequestUpdateATaskOutcome1` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TasktypeOutcomeRelsRequestUpdateATaskOutcome1` | `tasktypeOutcomeRelsRequestUpdateATaskOutcome1Schema` | `src/models/tasktype-outcome-rels-request-update-atask-outcome1.ts` |
| `TasktypeOutcomeRelsResponseUpdateATaskOutcome1` | `tasktypeOutcomeRelsResponseUpdateATaskOutcome1Schema` | `src/models/tasktype-outcome-rels-response-update-atask-outcome1.ts` |
| `TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf` | `tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOfSchema` | `src/models/unions/tasktype-outcome-rels-response-update-atask-outcome1-one-of.ts` |

