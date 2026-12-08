<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 5 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createANewTag

- **Signature**: `createANewTag(request?: Tags.CreateANewTagRequest, options?: RequestOptions): ApiPromise<TagsResponse, ApiError>`
- **Wire**: `POST /tags`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TagsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Tags.CreateANewTagRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `TagsResponse` | `tagsResponseSchema` | `src/models/tags-response.ts` |

### deleteATag

- **Signature**: `deleteATag(request: Tags.DeleteATagRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.DeleteATagError>`
- **Wire**: `DELETE /tags/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tags.DeleteATagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"tags404ErrorModel"` [404] `Tags404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.DeleteATagRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Tags404ErrorModel` | `tags404ErrorModelSchema` | `src/models/tags404-error-model.ts` |

### retrieveATag

- **Signature**: `retrieveATag(request: Tags.RetrieveATagRequest, options?: RequestOptions): ApiPromise<TagsResponseRetrieveATag, Tags.RetrieveATagError>`
- **Wire**: `GET /tags/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TagsResponseRetrieveATag`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tags.RetrieveATagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"tags404ErrorModel"` [404] `Tags404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.RetrieveATagRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsResponseRetrieveATag` | `tagsResponseRetrieveATagSchema` | `src/models/tags-response-retrieve-atag.ts` |
| `Tags404ErrorModel` | `tags404ErrorModelSchema` | `src/models/tags404-error-model.ts` |

### retrieveAllTags

- **Signature**: `retrieveAllTags(request?: Tags.RetrieveAllTagsRequest, options?: RequestOptions): ApiPromise<TagsResponseRetrieveAllTags, Tags.RetrieveAllTagsError>`
- **Wire**: `GET /tags`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TagsResponseRetrieveAllTags`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Tags.RetrieveAllTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.RetrieveAllTagsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `search` | `query` | — | `string` | no |
| `filtersSearchOperator` | `query` | `filters[search][<operator>]` | `string` | no |
| `ordersSearch` | `query` | `orders[search]` | `OrdersSearch` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrdersSearch` | `ordersSearchSchema` | `src/models/orders-search.ts` |
| `TagsResponseRetrieveAllTags` | `tagsResponseRetrieveAllTagsSchema` | `src/models/tags-response-retrieve-all-tags.ts` |

### updateATag

- **Signature**: `updateATag(request: Tags.UpdateATagRequest, options?: RequestOptions): ApiPromise<TagsResponse, ApiError>`
- **Wire**: `PUT /tags/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TagsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Tags.UpdateATagRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `TagsRequestUpdateATag` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequestUpdateATag` | `tagsRequestUpdateATagSchema` | `src/models/tags-request-update-atag.ts` |
| `TagsResponse` | `tagsResponseSchema` | `src/models/tags-response.ts` |

