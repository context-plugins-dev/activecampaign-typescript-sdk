<!-- Generated file — do not edit; regenerated with the SDK. -->

# Calendars — operations

Accessor: `client.calendars` · Source: `src/resources/calendars.ts` · 5 operations · Request and error types: namespace `Calendars`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createACalendarFeed

- **Signature**: `createACalendarFeed(request?: Calendars.CreateACalendarFeedRequest, options?: RequestOptions): ApiPromise<CalendarsResponse, ApiError>`
- **Wire**: `POST /calendars`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CalendarsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Calendars.CreateACalendarFeedRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CalendarsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarsRequest` | `calendarsRequestSchema` | `src/models/calendars-request.ts` |
| `CalendarsResponse` | `calendarsResponseSchema` | `src/models/calendars-response.ts` |

### listAllCalendarFeeds

- **Signature**: `listAllCalendarFeeds(options?: RequestOptions): ApiPromise<CalendarsResponseListAllCalendarFeeds, ApiError>`
- **Wire**: `GET /calendars`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CalendarsResponseListAllCalendarFeeds`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarsResponseListAllCalendarFeeds` | `calendarsResponseListAllCalendarFeedsSchema` | `src/models/calendars-response-list-all-calendar-feeds.ts` |

### listAllCalendarFeeds1

- **Signature**: `listAllCalendarFeeds1(request: Calendars.ListAllCalendarFeeds1Request, options?: RequestOptions): ApiPromise<CalendarsResponseListAllCalendarFeeds1, Calendars.ListAllCalendarFeeds1Error>`
- **Wire**: `GET /calendars/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CalendarsResponseListAllCalendarFeeds1`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Calendars.ListAllCalendarFeeds1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"calendars404ErrorListAllCalendarFeeds1"` [404] `Calendars404ErrorListAllCalendarFeeds1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.ListAllCalendarFeeds1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarsResponseListAllCalendarFeeds1` | `calendarsResponseListAllCalendarFeeds1Schema` | `src/models/calendars-response-list-all-calendar-feeds1.ts` |
| `Calendars404ErrorListAllCalendarFeeds1` | `calendars404ErrorListAllCalendarFeeds1Schema` | `src/models/calendars404-error-list-all-calendar-feeds1.ts` |

### removeACalendarFeed

- **Signature**: `removeACalendarFeed(request: Calendars.RemoveACalendarFeedRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /calendars/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Calendars.RemoveACalendarFeedRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### updateACalendarFeed

- **Signature**: `updateACalendarFeed(request: Calendars.UpdateACalendarFeedRequest, options?: RequestOptions): ApiPromise<CalendarsResponse, ApiError>`
- **Wire**: `PUT /calendars/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CalendarsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Calendars.UpdateACalendarFeedRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `CalendarsRequestUpdateACalendarFeed` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarsRequestUpdateACalendarFeed` | `calendarsRequestUpdateACalendarFeedSchema` | `src/models/calendars-request-update-acalendar-feed.ts` |
| `CalendarsResponse` | `calendarsResponseSchema` | `src/models/calendars-response.ts` |

