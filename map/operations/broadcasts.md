<!-- Generated file — do not edit; regenerated with the SDK. -->

# Broadcasts — operations

Accessor: `client.broadcasts` · Source: `src/resources/broadcasts.ts` · 6 operations · Request and error types: namespace `Broadcasts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBroadcast

- **Signature**: `createBroadcast(request: Broadcasts.CreateBroadcastRequest, options?: RequestOptions): ApiPromise<BroadcastMessage, Broadcasts.CreateBroadcastError>`
- **Wire**: `POST /sms/broadcasts`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BroadcastMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Broadcasts.CreateBroadcastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Broadcasts.CreateBroadcastRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BroadcastCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BroadcastCreateRequest` | `broadcastCreateRequestSchema` | `src/models/broadcast-create-request.ts` |
| `BroadcastMessage` | `broadcastMessageSchema` | `src/models/broadcast-message.ts` |

### deleteBroadcast

- **Signature**: `deleteBroadcast(request: Broadcasts.DeleteBroadcastRequest, options?: RequestOptions): ApiPromise<BroadcastMessage, Broadcasts.DeleteBroadcastError>`
- **Wire**: `DELETE /sms/broadcasts/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BroadcastMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Broadcasts.DeleteBroadcastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Broadcasts.DeleteBroadcastRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BroadcastMessage` | `broadcastMessageSchema` | `src/models/broadcast-message.ts` |

### getBroadcast

- **Signature**: `getBroadcast(request: Broadcasts.GetBroadcastRequest, options?: RequestOptions): ApiPromise<BroadcastMessage, Broadcasts.GetBroadcastError>`
- **Wire**: `GET /sms/broadcasts/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BroadcastMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Broadcasts.GetBroadcastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Broadcasts.GetBroadcastRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BroadcastMessage` | `broadcastMessageSchema` | `src/models/broadcast-message.ts` |

### listBroadcastLists

- **Signature**: `listBroadcastLists(request?: Broadcasts.ListBroadcastListsRequest, options?: RequestOptions): ApiPromise<BroadcastListsResponse, ApiError>`
- **Wire**: `GET /sms/lists`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BroadcastListsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Broadcasts.ListBroadcastListsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `offset` | `query` | — | `number` | no | `0` |
| `limit` | `query` | — | `number` | no | `20` |
| `filtersName` | `query` | `filters[name]` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `BroadcastListsResponse` | `broadcastListsResponseSchema` | `src/models/broadcast-lists-response.ts` |

### listBroadcasts

- **Signature**: `listBroadcasts(request?: Broadcasts.ListBroadcastsRequest, options?: RequestOptions): ApiPromise<BroadcastListResponse, Broadcasts.ListBroadcastsError>`
- **Wire**: `GET /sms/broadcasts`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BroadcastListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Broadcasts.ListBroadcastsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Broadcasts.ListBroadcastsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `offset` | `query` | — | `number` | no | `0` |
| `limit` | `query` | — | `number` | no | `20` |
| `filtersName` | `query` | `filters[name]` | `string` | no | — |
| `filtersStatus` | `query` | `filters[status]` | `FiltersStatus` | no | — |
| `filtersType` | `query` | `filters[type]` | `string` | no | — |
| `ordersField` | `query` | `orders[field]` | `OrdersField` | no | — |
| `startDate` | `query` | `start_date` | `string` (date) | no | — |
| `endDate` | `query` | `end_date` | `string` (date) | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersStatus` | `filtersStatusSchema` | `src/models/filters-status.ts` |
| `OrdersField` | `ordersFieldSchema` | `src/models/orders-field.ts` |
| `BroadcastListResponse` | `broadcastListResponseSchema` | `src/models/broadcast-list-response.ts` |

### updateBroadcast

- **Signature**: `updateBroadcast(request: Broadcasts.UpdateBroadcastRequest, options?: RequestOptions): ApiPromise<BroadcastMessage, Broadcasts.UpdateBroadcastError>`
- **Wire**: `PUT /sms/broadcasts/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BroadcastMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Broadcasts.UpdateBroadcastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Broadcasts.UpdateBroadcastRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `BroadcastUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BroadcastUpdateRequest` | `broadcastUpdateRequestSchema` | `src/models/broadcast-update-request.ts` |
| `BroadcastMessage` | `broadcastMessageSchema` | `src/models/broadcast-message.ts` |

