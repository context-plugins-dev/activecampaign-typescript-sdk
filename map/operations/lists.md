<!-- Generated file — do not edit; regenerated with the SDK. -->

# Lists — operations

Accessor: `client.lists` · Source: `src/resources/lists.ts` · 8 operations · Request and error types: namespace `Lists`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAListGroupPermission

- **Signature**: `createAListGroupPermission(request?: Lists.CreateAListGroupPermissionRequest, options?: RequestOptions): ApiPromise<ListGroupsResponse, Lists.CreateAListGroupPermissionError>`
- **Wire**: `POST /listGroups`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.CreateAListGroupPermissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"listGroups403ErrorCreateAListGroupPermission"` [403] `ListGroups403ErrorCreateAListGroupPermission` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.CreateAListGroupPermissionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGroupsRequest` | `listGroupsRequestSchema` | `src/models/list-groups-request.ts` |
| `ListGroupsResponse` | `listGroupsResponseSchema` | `src/models/list-groups-response.ts` |
| `ListGroups403ErrorCreateAListGroupPermission` | `listGroups403ErrorCreateAListGroupPermissionSchema` | `src/models/list-groups403-error-create-alist-group-permission.ts` |

### createNewList

- **Signature**: `createNewList(request?: Lists.CreateNewListRequest, options?: RequestOptions): ApiPromise<ListsResponse, Lists.CreateNewListError>`
- **Wire**: `POST /lists`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.CreateNewListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"lists403ErrorModel"` [403] `Lists403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.CreateNewListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListsRequest` | `listsRequestSchema` | `src/models/lists-request.ts` |
| `ListsResponse` | `listsResponseSchema` | `src/models/lists-response.ts` |
| `Lists403ErrorModel` | `lists403ErrorModelSchema` | `src/models/lists403-error-model.ts` |

### deleteAList

- **Signature**: `deleteAList(request: Lists.DeleteAListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Lists.DeleteAListError>`
- **Wire**: `DELETE /lists/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.DeleteAListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"lists403ErrorDeleteAListModel"` [403] `Lists403ErrorDeleteAListModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.DeleteAListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Lists403ErrorDeleteAListModel` | `lists403ErrorDeleteAListModelSchema` | `src/models/lists403-error-delete-alist-model.ts` |

### exclusionsRetrieveAList

- **Signature**: `exclusionsRetrieveAList(request?: Lists.ExclusionsRetrieveAListRequest, options?: RequestOptions): ApiPromise<ListsExclusionsResponseExclusionsRetrieveAList, Lists.ExclusionsRetrieveAListError>`
- **Wire**: `GET /lists/exclusions`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListsExclusionsResponseExclusionsRetrieveAList`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.ExclusionsRetrieveAListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"listsExclusions422ErrorModel"` [422] `ListsExclusions422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.ExclusionsRetrieveAListRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersMatchPhrase` | `query` | `filters[matchPhrase]` | `string` | no |
| `filtersLists` | `query` | `filters[lists]` | `number[]` | no |
| `ordersMatchPhrase` | `query` | `orders[matchPhrase]` | `OrdersMatchPhrase` | no |
| `ordersLists` | `query` | `orders[lists]` | `OrdersLists` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrdersMatchPhrase` | `ordersMatchPhraseSchema` | `src/models/orders-match-phrase.ts` |
| `OrdersLists` | `ordersListsSchema` | `src/models/orders-lists.ts` |
| `ListsExclusionsResponseExclusionsRetrieveAList` | `listsExclusionsResponseExclusionsRetrieveAListSchema` | `src/models/lists-exclusions-response-exclusions-retrieve-alist.ts` |
| `ListsExclusions422ErrorModel` | `listsExclusions422ErrorModelSchema` | `src/models/lists-exclusions422-error-model.ts` |

### exclusionsRetrieveAnExclusion

- **Signature**: `exclusionsRetrieveAnExclusion(request: Lists.ExclusionsRetrieveAnExclusionRequest, options?: RequestOptions): ApiPromise<ListsExclusionsResponse, Lists.ExclusionsRetrieveAnExclusionError>`
- **Wire**: `GET /lists/exclusions/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListsExclusionsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.ExclusionsRetrieveAnExclusionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"listsExclusions404ErrorModel"` [404] `ListsExclusions404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.ExclusionsRetrieveAnExclusionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListsExclusionsResponse` | `listsExclusionsResponseSchema` | `src/models/lists-exclusions-response.ts` |
| `ListsExclusions404ErrorModel` | `listsExclusions404ErrorModelSchema` | `src/models/lists-exclusions404-error-model.ts` |

### retrieveAList

- **Signature**: `retrieveAList(request: Lists.RetrieveAListRequest, options?: RequestOptions): ApiPromise<ListsResponseRetrieveAList, Lists.RetrieveAListError>`
- **Wire**: `GET /lists/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListsResponseRetrieveAList`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.RetrieveAListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"lists403ErrorModel"` [403] `Lists403ErrorModel` · `"lists404ErrorRetrieveAList"` [404] `Lists404ErrorRetrieveAList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.RetrieveAListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListsResponseRetrieveAList` | `listsResponseRetrieveAListSchema` | `src/models/lists-response-retrieve-alist.ts` |
| `Lists403ErrorModel` | `lists403ErrorModelSchema` | `src/models/lists403-error-model.ts` |
| `Lists404ErrorRetrieveAList` | `lists404ErrorRetrieveAListSchema` | `src/models/lists404-error-retrieve-alist.ts` |

### retrieveAllLists

- **Signature**: `retrieveAllLists(request?: Lists.RetrieveAllListsRequest, options?: RequestOptions): ApiPromise<ListsResponseRetrieveAllLists, Lists.RetrieveAllListsError>`
- **Wire**: `GET /lists`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListsResponseRetrieveAllLists`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.RetrieveAllListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"lists403ErrorModel"` [403] `Lists403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.RetrieveAllListsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersName` | `query` | `filters[name]` | `string` | no |
| `limit` | `query` | — | `number` | no |
| `filtersNameOperator` | `query` | `filters[name][<operator>]` | `string` | no |
| `ordersName` | `query` | `orders[name]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListsResponseRetrieveAllLists` | `listsResponseRetrieveAllListsSchema` | `src/models/lists-response-retrieve-all-lists.ts` |
| `Lists403ErrorModel` | `lists403ErrorModelSchema` | `src/models/lists403-error-model.ts` |

### updateAnExclusion

- **Signature**: `updateAnExclusion(request: Lists.UpdateAnExclusionRequest, options?: RequestOptions): ApiPromise<ListsExclusionsResponse, Lists.UpdateAnExclusionError>`
- **Wire**: `PUT /lists/exclusions/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListsExclusionsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Lists.UpdateAnExclusionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"listsExclusions403ErrorUpdateAnExclusion"` [403] `ListsExclusions403ErrorUpdateAnExclusion` · `"listsExclusions404ErrorModel"` [404] `ListsExclusions404ErrorModel` · `"listsExclusions422ErrorModel"` [422] `ListsExclusions422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Lists.UpdateAnExclusionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `ListsExclusionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListsExclusionsRequest` | `listsExclusionsRequestSchema` | `src/models/lists-exclusions-request.ts` |
| `ListsExclusionsResponse` | `listsExclusionsResponseSchema` | `src/models/lists-exclusions-response.ts` |
| `ListsExclusions403ErrorUpdateAnExclusion` | `listsExclusions403ErrorUpdateAnExclusionSchema` | `src/models/lists-exclusions403-error-update-an-exclusion.ts` |
| `ListsExclusions404ErrorModel` | `listsExclusions404ErrorModelSchema` | `src/models/lists-exclusions404-error-model.ts` |
| `ListsExclusions422ErrorModel` | `listsExclusions422ErrorModelSchema` | `src/models/lists-exclusions422-error-model.ts` |

