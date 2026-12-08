<!-- Generated file — do not edit; regenerated with the SDK. -->

# Messages — operations

Accessor: `client.messages` · Source: `src/resources/messages.ts` · 5 operations · Request and error types: namespace `Messages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createANewMessage

- **Signature**: `createANewMessage(request?: Messages.CreateANewMessageRequest, options?: RequestOptions): ApiPromise<MessagesResponse, Messages.CreateANewMessageError>`
- **Wire**: `POST /messages`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MessagesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Messages.CreateANewMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.CreateANewMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MessagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MessagesRequest` | `messagesRequestSchema` | `src/models/messages-request.ts` |
| `MessagesResponse` | `messagesResponseSchema` | `src/models/messages-response.ts` |

### deleteAMessage

- **Signature**: `deleteAMessage(request: Messages.DeleteAMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Messages.DeleteAMessageError>`
- **Wire**: `DELETE /messages/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Messages.DeleteAMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.DeleteAMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### listAllMessages

- **Signature**: `listAllMessages(options?: RequestOptions): ApiPromise<MessagesResponseListAllMessages, Messages.ListAllMessagesError>`
- **Wire**: `GET /messages`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MessagesResponseListAllMessages`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Messages.ListAllMessagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `MessagesResponseListAllMessages` | `messagesResponseListAllMessagesSchema` | `src/models/messages-response-list-all-messages.ts` |

### retrieveAMessage

- **Signature**: `retrieveAMessage(request: Messages.RetrieveAMessageRequest, options?: RequestOptions): ApiPromise<MessagesResponseRetrieveAMessage, Messages.RetrieveAMessageError>`
- **Wire**: `GET /messages/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MessagesResponseRetrieveAMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Messages.RetrieveAMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"messages404ErrorModel"` [404] `Messages404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.RetrieveAMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MessagesResponseRetrieveAMessage` | `messagesResponseRetrieveAMessageSchema` | `src/models/messages-response-retrieve-amessage.ts` |
| `Messages404ErrorModel` | `messages404ErrorModelSchema` | `src/models/messages404-error-model.ts` |

### updateAMessage

- **Signature**: `updateAMessage(request: Messages.UpdateAMessageRequest, options?: RequestOptions): ApiPromise<MessagesResponseUpdateAMessage, Messages.UpdateAMessageError>`
- **Wire**: `PUT /messages/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MessagesResponseUpdateAMessage`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Messages.UpdateAMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"messages404ErrorModel"` [404] `Messages404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Messages.UpdateAMessageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `MessagesRequestUpdateAMessage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MessagesRequestUpdateAMessage` | `messagesRequestUpdateAMessageSchema` | `src/models/messages-request-update-amessage.ts` |
| `MessagesResponseUpdateAMessage` | `messagesResponseUpdateAMessageSchema` | `src/models/messages-response-update-amessage.ts` |
| `Messages404ErrorModel` | `messages404ErrorModelSchema` | `src/models/messages404-error-model.ts` |

