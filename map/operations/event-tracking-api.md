<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventTrackingApi — operations

Accessor: `client.eventTrackingApi` · Source: `src/resources/event-tracking-api.ts` · 5 operations · Request and error types: namespace `EventTrackingApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createANewEventNameOnly

- **Signature**: `createANewEventNameOnly(request?: EventTrackingApi.CreateANewEventNameOnlyRequest, options?: RequestOptions): ApiPromise<EventTrackingEventsResponse, ApiError>`
- **Wire**: `POST /eventTrackingEvents`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventTrackingEventsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `EventTrackingApi.CreateANewEventNameOnlyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventTrackingEventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventTrackingEventsRequest` | `eventTrackingEventsRequestSchema` | `src/models/event-tracking-events-request.ts` |
| `EventTrackingEventsResponse` | `eventTrackingEventsResponseSchema` | `src/models/event-tracking-events-response.ts` |

### enableDisableEventTracking

- **Signature**: `enableDisableEventTracking(request?: EventTrackingApi.EnableDisableEventTrackingRequest, options?: RequestOptions): ApiPromise<unknown, EventTrackingApi.EnableDisableEventTrackingError>`
- **Wire**: `PUT /eventTracking`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `EventTrackingApi.EnableDisableEventTrackingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTrackingApi.EnableDisableEventTrackingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventTrackingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventTrackingRequest` | `eventTrackingRequestSchema` | `src/models/event-tracking-request.ts` |

### listAllEventTypes

- **Signature**: `listAllEventTypes(options?: RequestOptions): ApiPromise<unknown, EventTrackingApi.ListAllEventTypesError>`
- **Wire**: `GET /eventTrackingEvents`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `EventTrackingApi.ListAllEventTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### removeEventNameOnly

- **Signature**: `removeEventNameOnly(request: EventTrackingApi.RemoveEventNameOnlyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EventTrackingApi.RemoveEventNameOnlyError>`
- **Wire**: `DELETE /eventTrackingEvents/{eventName}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `EventTrackingApi.RemoveEventNameOnlyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventTrackingApi.RemoveEventNameOnlyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `eventName` | `path` | `string` | yes |

### retrieveEventTrackingStatus

- **Signature**: `retrieveEventTrackingStatus(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /eventTracking`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

