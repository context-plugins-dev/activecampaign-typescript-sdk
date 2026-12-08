<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recipients — operations

Accessor: `client.recipients` · Source: `src/resources/recipients.ts` · 2 operations · Request types: namespace `Recipients`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### exportBroadcastRecipients

- **Signature**: `exportBroadcastRecipients(request: Recipients.ExportBroadcastRecipientsRequest, options?: RequestOptions): ApiPromise<string, ApiError>`
- **Wire**: `POST /sms/broadcasts/{broadcastId}/recipients/export`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Recipients.ExportBroadcastRecipientsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `broadcastId` | `path` | `number` | yes |
| `body` | `body` | `SmsBroadcastsRecipientsExportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsBroadcastsRecipientsExportRequest` | `smsBroadcastsRecipientsExportRequestSchema` | `src/models/sms-broadcasts-recipients-export-request.ts` |

### getBroadcastRecipients

- **Signature**: `getBroadcastRecipients(request: Recipients.GetBroadcastRecipientsRequest, options?: RequestOptions): ApiPromise<RecipientsResponse, ApiError>`
- **Wire**: `GET /sms/broadcasts/{broadcastId}/recipients`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecipientsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Recipients.GetBroadcastRecipientsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `broadcastId` | `path` | — | `number` | yes | — |
| `startDate` | `query` | `start_date` | `string` (date) | no | — |
| `endDate` | `query` | `end_date` | `string` (date) | no | — |
| `filtersDeliverability` | `query` | `filters[deliverability][]` | `FiltersDeliverability[]` | no | — |
| `filtersEngagement` | `query` | `filters[engagement][]` | `FiltersEngagement[]` | no | — |
| `search` | `query` | — | `string` | no | — |
| `orderField` | `query` | `order[field]` | `OrderField` | no | — |
| `offset` | `query` | — | `number` | no | `0` |
| `limit` | `query` | — | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersDeliverability` | `filtersDeliverabilitySchema` | `src/models/filters-deliverability.ts` |
| `FiltersEngagement` | `filtersEngagementSchema` | `src/models/filters-engagement.ts` |
| `OrderField` | `orderFieldSchema` | `src/models/order-field.ts` |
| `RecipientsResponse` | `recipientsResponseSchema` | `src/models/recipients-response.ts` |

