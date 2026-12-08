<!-- Generated file — do not edit; regenerated with the SDK. -->

# Event — operations

Accessor: `client.event` · Source: `src/resources/event.ts` · 1 operation · Request and error types: namespace `Event`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### trackEvent

- **Server**: `defaultTrackcmpEventApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `trackEvent(request?: Event.TrackEventRequest, options?: RequestOptions): ApiPromise<EventResponse, Event.TrackEventError>`
- **Wire**: `POST /event`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EventResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Event.TrackEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Event.TrackEventRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventRequest` | `eventRequestSchema` | `src/models/event-request.ts` |
| `EventResponse` | `eventResponseSchema` | `src/models/event-response.ts` |

