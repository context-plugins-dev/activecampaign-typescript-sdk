<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notes — operations

Accessor: `client.notes` · Source: `src/resources/notes.ts` · 5 operations · Request and error types: namespace `Notes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createANote

- **Signature**: `createANote(request?: Notes.CreateANoteRequest, options?: RequestOptions): ApiPromise<NotesResponseCreateANote, Notes.CreateANoteError>`
- **Wire**: `POST /notes`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NotesResponseCreateANote`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Notes.CreateANoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.CreateANoteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NotesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NotesRequest` | `notesRequestSchema` | `src/models/notes-request.ts` |
| `NotesResponseCreateANote` | `notesResponseCreateANoteSchema` | `src/models/notes-response-create-anote.ts` |

### deleteNote

- **Signature**: `deleteNote(request: Notes.DeleteNoteRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notes.DeleteNoteError>`
- **Wire**: `DELETE /notes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Notes.DeleteNoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notes403ErrorModel"` [403] `Notes403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.DeleteNoteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Notes403ErrorModel` | `notes403ErrorModelSchema` | `src/models/notes403-error-model.ts` |

### retrieveANote

- **Signature**: `retrieveANote(request: Notes.RetrieveANoteRequest, options?: RequestOptions): ApiPromise<NotesResponseRetrieveANote, Notes.RetrieveANoteError>`
- **Wire**: `GET /notes/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NotesResponseRetrieveANote`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Notes.RetrieveANoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.RetrieveANoteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `NotesResponseRetrieveANote` | `notesResponseRetrieveANoteSchema` | `src/models/notes-response-retrieve-anote.ts` |

### retrieveListOfAllNotes

- **Signature**: `retrieveListOfAllNotes(options?: RequestOptions): ApiPromise<NotesResponse, ApiError>`
- **Wire**: `GET /notes`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NotesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `NotesResponse` | `notesResponseSchema` | `src/models/notes-response.ts` |

### updateANote

- **Signature**: `updateANote(request: Notes.UpdateANoteRequest, options?: RequestOptions): ApiPromise<NotesResponseUpdateANote, Notes.UpdateANoteError>`
- **Wire**: `PUT /notes/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NotesResponseUpdateANote`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Notes.UpdateANoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notes403ErrorModel"` [403] `Notes403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.UpdateANoteRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `NotesRequestUpdateANote` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NotesRequestUpdateANote` | `notesRequestUpdateANoteSchema` | `src/models/notes-request-update-anote.ts` |
| `NotesResponseUpdateANote` | `notesResponseUpdateANoteSchema` | `src/models/notes-response-update-anote.ts` |
| `Notes403ErrorModel` | `notes403ErrorModelSchema` | `src/models/notes403-error-model.ts` |

