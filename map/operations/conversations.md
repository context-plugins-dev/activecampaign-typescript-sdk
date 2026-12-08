<!-- Generated file — do not edit; regenerated with the SDK. -->

# Conversations — operations

Accessor: `client.conversations` · Source: `src/resources/conversations.ts` · 3 operations · Request types: namespace `Conversations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listConversations

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConversations(request?: Conversations.ListConversationsRequest, options?: RequestOptions): ApiPromise<PaginatedConversationReadSimpleList, ApiError>`
- **Wire**: `GET /channel/whatsapp/inbox/conversation`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedConversationReadSimpleList`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Conversations.ListConversationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contact` | `query` | — | `string` | no |
| `page` | `query` | — | `number` | no |
| `pageSize` | `query` | `page_size` | `number` | no |
| `search` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedConversationReadSimpleList` | `paginatedConversationReadSimpleListSchema` | `src/models/paginated-conversation-read-simple-list.ts` |

### partiallyUpdateAConversation

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `partiallyUpdateAConversation(request: Conversations.PartiallyUpdateAConversationRequest, options?: RequestOptions): ApiPromise<ConversationEdit, ApiError>`
- **Wire**: `PATCH /channel/whatsapp/inbox/conversation/{id}/update`
- **Auth**: `tokenAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationEdit`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Conversations.PartiallyUpdateAConversationRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `contact` | `form` | — | `string` | no |
| `status` | `form` | — | `ConversationStatusEnum` | no |
| `assigned` | `form` | — | `UserBasicEdit[]` | no |
| `tags` | `form` | — | `ConversationTag[]` | no |
| `createdOn` | `form` | `created_on` | `Date` (date-time) | no |
| `source` | `form` | — | `ConversationSourceEnum` | no |
| `assignedTeam` | `form` | `assigned_team` | `number` | no |
| `channel` | `form` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConversationStatusEnum` | `conversationStatusEnumSchema` | `src/models/conversation-status-enum.ts` |
| `UserBasicEdit` | `userBasicEditSchema` | `src/models/user-basic-edit.ts` |
| `ConversationTag` | `conversationTagSchema` | `src/models/conversation-tag.ts` |
| `ConversationSourceEnum` | `conversationSourceEnumSchema` | `src/models/conversation-source-enum.ts` |
| `ConversationEdit` | `conversationEditSchema` | `src/models/conversation-edit.ts` |

### updateAConversation

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAConversation(request: Conversations.UpdateAConversationRequest, options?: RequestOptions): ApiPromise<ConversationEdit, ApiError>`
- **Wire**: `PUT /channel/whatsapp/inbox/conversation/{id}/update`
- **Auth**: `tokenAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConversationEdit`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Conversations.UpdateAConversationRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | yes |
| `contact` | `form` | — | `string` | yes |
| `assigned` | `form` | — | `UserBasicEdit[]` | yes |
| `createdOn` | `form` | `created_on` | `Date` (date-time) | yes |
| `source` | `form` | — | `ConversationSourceEnum` | yes |
| `status` | `form` | — | `ConversationStatusEnum` | no |
| `tags` | `form` | — | `ConversationTag[]` | no |
| `assignedTeam` | `form` | `assigned_team` | `number` | no |
| `channel` | `form` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserBasicEdit` | `userBasicEditSchema` | `src/models/user-basic-edit.ts` |
| `ConversationSourceEnum` | `conversationSourceEnumSchema` | `src/models/conversation-source-enum.ts` |
| `ConversationStatusEnum` | `conversationStatusEnumSchema` | `src/models/conversation-status-enum.ts` |
| `ConversationTag` | `conversationTagSchema` | `src/models/conversation-tag.ts` |
| `ConversationEdit` | `conversationEditSchema` | `src/models/conversation-edit.ts` |

