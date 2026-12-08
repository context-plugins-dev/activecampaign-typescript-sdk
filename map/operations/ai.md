<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ai — operations

Accessor: `client.ai` · Source: `src/resources/ai.ts` · 3 operations · Request types: namespace `Ai`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAiBroadcast

- **Signature**: `createAiBroadcast(request: Ai.CreateAiBroadcastRequest, options?: RequestOptions): ApiPromise<AiBroadcastResponse, ApiError>`
- **Wire**: `POST /sms/broadcasts/ai`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AiBroadcastResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ai.CreateAiBroadcastRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AiBroadcastRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AiBroadcastRequest` | `aiBroadcastRequestSchema` | `src/models/ai-broadcast-request.ts` |
| `AiBroadcastResponse` | `aiBroadcastResponseSchema` | `src/models/ai-broadcast-response.ts` |

### getAiBroadcastStatus

- **Signature**: `getAiBroadcastStatus(request: Ai.GetAiBroadcastStatusRequest, options?: RequestOptions): ApiPromise<AiBroadcastStatus, ApiError>`
- **Wire**: `GET /sms/broadcasts/ai/{Id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AiBroadcastStatus`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ai.GetAiBroadcastStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AiBroadcastStatus` | `aiBroadcastStatusSchema` | `src/models/ai-broadcast-status.ts` |

### updateAiBroadcast

- **Signature**: `updateAiBroadcast(request: Ai.UpdateAiBroadcastRequest, options?: RequestOptions): ApiPromise<AiBroadcastResponse, ApiError>`
- **Wire**: `PUT /sms/broadcasts/ai`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AiBroadcastResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ai.UpdateAiBroadcastRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AiBroadcastUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AiBroadcastUpdateRequest` | `aiBroadcastUpdateRequestSchema` | `src/models/ai-broadcast-update-request.ts` |
| `AiBroadcastResponse` | `aiBroadcastResponseSchema` | `src/models/ai-broadcast-response.ts` |

