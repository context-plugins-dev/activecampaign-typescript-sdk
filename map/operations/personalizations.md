<!-- Generated file — do not edit; regenerated with the SDK. -->

# Personalizations — operations

Accessor: `client.personalizations` · Source: `src/resources/personalizations.ts` · 8 operations · Request and error types: namespace `Personalizations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkDeleteVariables

- **Signature**: `bulkDeleteVariables(request?: Personalizations.BulkDeleteVariablesRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `DELETE /personalizations/bulkdelete`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Personalizations.BulkDeleteVariablesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ids` | `query` | `string` | no |

### createVariable

- **Signature**: `createVariable(request?: Personalizations.CreateVariableRequest, options?: RequestOptions): ApiPromise<PersonalizationsResponseCreateVariable, ApiError>`
- **Wire**: `POST /personalizations`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PersonalizationsResponseCreateVariable`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Personalizations.CreateVariableRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PersonalizationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsRequest` | `personalizationsRequestSchema` | `src/models/personalizations-request.ts` |
| `PersonalizationsResponseCreateVariable` | `personalizationsResponseCreateVariableSchema` | `src/models/personalizations-response-create-variable.ts` |

### deleteVariable

- **Signature**: `deleteVariable(request: Personalizations.DeleteVariableRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Personalizations.DeleteVariableError>`
- **Wire**: `DELETE /personalizations/{variableID}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Personalizations.DeleteVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"personalizations400ErrorDeleteVariable"` [400] `Personalizations400ErrorDeleteVariable` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Personalizations.DeleteVariableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `variableId` | `path` | `variableID` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Personalizations400ErrorDeleteVariable` | `personalizations400ErrorDeleteVariableSchema` | `src/models/personalizations400-error-delete-variable.ts` |

### editVariable

- **Signature**: `editVariable(request: Personalizations.EditVariableRequest, options?: RequestOptions): ApiPromise<PersonalizationsResponseEditVariable, Personalizations.EditVariableError>`
- **Wire**: `PUT /personalizations/{variableID}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PersonalizationsResponseEditVariable`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Personalizations.EditVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"personalizations404ErrorModel"` [404] `Personalizations404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Personalizations.EditVariableRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `variableId` | `path` | `variableID` | `number` | yes |
| `body` | `body` | — | `PersonalizationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsRequest` | `personalizationsRequestSchema` | `src/models/personalizations-request.ts` |
| `PersonalizationsResponseEditVariable` | `personalizationsResponseEditVariableSchema` | `src/models/personalizations-response-edit-variable.ts` |
| `Personalizations404ErrorModel` | `personalizations404ErrorModelSchema` | `src/models/personalizations404-error-model.ts` |

### getPersonalizationIdLock

- **Signature**: `getPersonalizationIdLock(request: Personalizations.GetPersonalizationIdLockRequest, options?: RequestOptions): ApiPromise<PersonalizationsLockResponse, ApiError>`
- **Wire**: `PATCH /personalizations/{variableID}/lock`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PersonalizationsLockResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Personalizations.GetPersonalizationIdLockRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `variableId` | `path` | `variableID` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsLockResponse` | `personalizationsLockResponseSchema` | `src/models/personalizations-lock-response.ts` |

### listVariables

- **Signature**: `listVariables(request?: Personalizations.ListVariablesRequest, options?: RequestOptions): ApiPromise<PersonalizationsResponse, Personalizations.ListVariablesError>`
- **Wire**: `GET /personalizations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PersonalizationsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Personalizations.ListVariablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Personalizations.ListVariablesRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `ordersFormat` | `query` | `orders[format]` | `string` | no | — |
| `ordersTag` | `query` | `orders[tag]` | `string` | no | — |
| `ordersName` | `query` | `orders[name]` | `string` | no | — |
| `ordersContent` | `query` | `orders[content]` | `string` | no | — |
| `filterName` | `query` | `filter[name]` | `string` | no | — |
| `filterTag` | `query` | `filter[tag]` | `string` | no | — |
| `filterListName` | `query` | `filter[listName]` | `string` | no | — |
| `filterContent` | `query` | `filter[content]` | `string` | no | — |
| `filterFormat` | `query` | `filter[format]` | `string` | no | — |
| `limit` | `query` | — | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsResponse` | `personalizationsResponseSchema` | `src/models/personalizations-response.ts` |

### patchNewEndpoint

- **Signature**: `patchNewEndpoint(request: Personalizations.PatchNewEndpointRequest, options?: RequestOptions): ApiPromise<PersonalizationsUnlockResponse, ApiError>`
- **Wire**: `PATCH /personalizations/{variableID}/unlock`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PersonalizationsUnlockResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Personalizations.PatchNewEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `variableId` | `path` | `variableID` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsUnlockResponse` | `personalizationsUnlockResponseSchema` | `src/models/personalizations-unlock-response.ts` |

### retrieveVariable

- **Signature**: `retrieveVariable(request: Personalizations.RetrieveVariableRequest, options?: RequestOptions): ApiPromise<PersonalizationsResponseRetrieveVariable, Personalizations.RetrieveVariableError>`
- **Wire**: `GET /personalizations/{variableID}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PersonalizationsResponseRetrieveVariable`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Personalizations.RetrieveVariableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"personalizations404ErrorModel"` [404] `Personalizations404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Personalizations.RetrieveVariableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `variableId` | `path` | `variableID` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonalizationsResponseRetrieveVariable` | `personalizationsResponseRetrieveVariableSchema` | `src/models/personalizations-response-retrieve-variable.ts` |
| `Personalizations404ErrorModel` | `personalizations404ErrorModelSchema` | `src/models/personalizations404-error-model.ts` |

