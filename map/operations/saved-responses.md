<!-- Generated file — do not edit; regenerated with the SDK. -->

# SavedResponses — operations

Accessor: `client.savedResponses` · Source: `src/resources/saved-responses.ts` · 5 operations · Request and error types: namespace `SavedResponses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getASavedresponse

- **Signature**: `getASavedresponse(request: SavedResponses.GetASavedresponseRequest, options?: RequestOptions): ApiPromise<SavedResponsesResponseGetASavedresponse, SavedResponses.GetASavedresponseError>`
- **Wire**: `GET /savedResponses/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SavedResponsesResponseGetASavedresponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedResponses.GetASavedresponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedResponses.GetASavedresponseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SavedResponsesResponseGetASavedresponse` | `savedResponsesResponseGetASavedresponseSchema` | `src/models/saved-responses-response-get-asavedresponse.ts` |

### listAllSavedResponses

- **Signature**: `listAllSavedResponses(options?: RequestOptions): ApiPromise<SavedResponsesResponseListAllSavedResponses, ApiError>`
- **Wire**: `GET /savedResponses`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SavedResponsesResponseListAllSavedResponses`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `SavedResponsesResponseListAllSavedResponses` | `savedResponsesResponseListAllSavedResponsesSchema` | `src/models/saved-responses-response-list-all-saved-responses.ts` |

### retrieveASavedresponse

- **Signature**: `retrieveASavedresponse(request: SavedResponses.RetrieveASavedresponseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SavedResponses.RetrieveASavedresponseError>`
- **Wire**: `DELETE /savedResponses/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedResponses.RetrieveASavedresponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"savedResponses404ErrorRetrieveASavedresponse"` [404] `SavedResponses404ErrorRetrieveASavedresponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedResponses.RetrieveASavedresponseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SavedResponses404ErrorRetrieveASavedresponse` | `savedResponses404ErrorRetrieveASavedresponseSchema` | `src/models/saved-responses404-error-retrieve-asavedresponse.ts` |

### savedResponses

- **Signature**: `savedResponses(request?: SavedResponses.SavedResponsesRequestParams, options?: RequestOptions): ApiPromise<SavedResponsesResponse, SavedResponses.SavedResponsesError>`
- **Wire**: `POST /savedResponses`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SavedResponsesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedResponses.SavedResponsesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"savedResponses422ErrorSavedResponses"` [422] `SavedResponses422ErrorSavedResponses` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedResponses.SavedResponsesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SavedResponsesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SavedResponsesRequest` | `savedResponsesRequestSchema` | `src/models/saved-responses-request.ts` |
| `SavedResponsesResponse` | `savedResponsesResponseSchema` | `src/models/saved-responses-response.ts` |
| `SavedResponses422ErrorSavedResponses` | `savedResponses422ErrorSavedResponsesSchema` | `src/models/saved-responses422-error-saved-responses.ts` |

### updateASavedResponse

- **Signature**: `updateASavedResponse(request: SavedResponses.UpdateASavedResponseRequest, options?: RequestOptions): ApiPromise<SavedResponsesResponseUpdateASavedResponse, SavedResponses.UpdateASavedResponseError>`
- **Wire**: `PUT /savedResponses/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SavedResponsesResponseUpdateASavedResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `SavedResponses.UpdateASavedResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"savedResponses422ErrorUpdateASavedResponseModel"` [422] `SavedResponses422ErrorUpdateASavedResponseModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SavedResponses.UpdateASavedResponseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `SavedResponsesRequestUpdateASavedResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SavedResponsesRequestUpdateASavedResponse` | `savedResponsesRequestUpdateASavedResponseSchema` | `src/models/saved-responses-request-update-asaved-response.ts` |
| `SavedResponsesResponseUpdateASavedResponse` | `savedResponsesResponseUpdateASavedResponseSchema` | `src/models/saved-responses-response-update-asaved-response.ts` |
| `SavedResponses422ErrorUpdateASavedResponseModel` | `savedResponses422ErrorUpdateASavedResponseModelSchema` | `src/models/saved-responses422-error-update-asaved-response-model.ts` |

