<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 6 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhook

- **Signature**: `createWebhook(request?: Webhooks.CreateWebhookRequest, options?: RequestOptions): ApiPromise<WebhooksResponse, ApiError>`
- **Wire**: `POST /webhooks`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhooksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Webhooks.CreateWebhookRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WebhooksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhooksRequest` | `webhooksRequestSchema` | `src/models/webhooks-request.ts` |
| `WebhooksResponse` | `webhooksResponseSchema` | `src/models/webhooks-response.ts` |

### deleteWebhook

- **Signature**: `deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /webhooks/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Webhooks.DeleteWebhookRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### getAListOfWebhookEvents

- **Signature**: `getAListOfWebhookEvents(options?: RequestOptions): ApiPromise<WebhookEventsResponse, ApiError>`
- **Wire**: `GET /webhook/events`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhookEventsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhookEventsResponse` | `webhookEventsResponseSchema` | `src/models/webhook-events-response.ts` |

### getAListOfWebhooks

- **Signature**: `getAListOfWebhooks(request?: Webhooks.GetAListOfWebhooksRequest, options?: RequestOptions): ApiPromise<unknown, Webhooks.GetAListOfWebhooksError>`
- **Wire**: `GET /webhooks`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Webhooks.GetAListOfWebhooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetAListOfWebhooksRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersName` | `query` | `filters[name]` | `string` | no |
| `filtersUrl` | `query` | `filters[url]` | `string` | no |
| `filtersListid` | `query` | `filters[listid]` | `string` | no |

### getWebhook

- **Signature**: `getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise<WebhooksResponse, ApiError>`
- **Wire**: `GET /webhooks/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WebhooksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Webhooks.GetWebhookRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhooksResponse` | `webhooksResponseSchema` | `src/models/webhooks-response.ts` |

### updateWebhook

- **Signature**: `updateWebhook(request: Webhooks.UpdateWebhookRequest, options?: RequestOptions): ApiPromise<WebhooksResponse, Webhooks.UpdateWebhookError>`
- **Wire**: `PUT /webhooks/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WebhooksResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Webhooks.UpdateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.UpdateWebhookRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `WebhooksRequestUpdateWebhook` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebhooksRequestUpdateWebhook` | `webhooksRequestUpdateWebhookSchema` | `src/models/webhooks-request-update-webhook.ts` |
| `WebhooksResponse` | `webhooksResponseSchema` | `src/models/webhooks-response.ts` |

