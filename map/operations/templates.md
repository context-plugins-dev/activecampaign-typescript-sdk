<!-- Generated file — do not edit; regenerated with the SDK. -->

# Templates — operations

Accessor: `client.templates` · Source: `src/resources/templates.ts` · 6 operations · Request and error types: namespace `Templates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteWhatsAppTemplate

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWhatsAppTemplate(request: Templates.DeleteWhatsAppTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `DELETE /channel/whatsapp/channels/whatsapp/template/{id}`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.DeleteWhatsAppTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getWhatsAppTemplate

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWhatsAppTemplate(request: Templates.GetWhatsAppTemplateRequest, options?: RequestOptions): ApiPromise<WhatsAppTemplateRead, ApiError>`
- **Wire**: `GET /channel/whatsapp/channels/whatsapp/template/{id}`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WhatsAppTemplateRead`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.GetWhatsAppTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WhatsAppTemplateRead` | `whatsAppTemplateReadSchema` | `src/models/whats-app-template-read.ts` |

### listWhatsAppTemplates

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWhatsAppTemplates(request?: Templates.ListWhatsAppTemplatesRequest, options?: RequestOptions): ApiPromise<PaginatedWhatsAppTemplateSimpleReadList, ApiError>`
- **Wire**: `GET /channel/whatsapp/channels/whatsapp/template`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedWhatsAppTemplateSimpleReadList`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.ListWhatsAppTemplatesRequest` (10):

| Field | Channel | Wire | Type | Req | Style |
| --- | --- | --- | --- | --- | --- |
| `category` | `query` | — | `CategoryActivecampaignTemplatesApi` | no | — |
| `categoryIn` | `query` | `category__in` | `string[]` | no | `csv` |
| `channel` | `query` | — | `number` | no | — |
| `channelIn` | `query` | `channel__in` | `number[]` | no | `csv` |
| `ordering` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | — |
| `pageSize` | `query` | `page_size` | `number` | no | — |
| `search` | `query` | — | `string` | no | — |
| `status` | `query` | — | `StatusActivecampaignTemplatesApi` | no | — |
| `statusIn` | `query` | `status__in` | `string[]` | no | `csv` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CategoryActivecampaignTemplatesApi` | `categoryActivecampaignTemplatesApiSchema` | `src/models/category-activecampaign-templates-api.ts` |
| `StatusActivecampaignTemplatesApi` | `statusActivecampaignTemplatesApiSchema` | `src/models/status-activecampaign-templates-api.ts` |
| `PaginatedWhatsAppTemplateSimpleReadList` | `paginatedWhatsAppTemplateSimpleReadListSchema` | `src/models/paginated-whats-app-template-simple-read-list.ts` |

### sendAWhatsAppTemplateMessage

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendAWhatsAppTemplateMessage(request: Templates.SendAWhatsAppTemplateMessageRequest, options?: RequestOptions): ApiPromise<WhatsAppTemplateSendPublicResponse, ApiError>`
- **Wire**: `POST /channel/whatsapp/channels/whatsapp/template/{id}/send`
- **Auth**: `tokenAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WhatsAppTemplateSendPublicResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.SendAWhatsAppTemplateMessageRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `phone` | `form` | `string` | yes |
| `variables` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WhatsAppTemplateSendPublicResponse` | `whatsAppTemplateSendPublicResponseSchema` | `src/models/whats-app-template-send-public-response.ts` |

### channelsWhatsappTemplateUpdate

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `channelsWhatsappTemplateUpdate(request: Templates.ChannelsWhatsappTemplateUpdateRequest, options?: RequestOptions): ApiPromise<WhatsAppTemplateRead, ApiError>`
- **Wire**: `PUT /channel/whatsapp/channels/whatsapp/template/{id}`
- **Auth**: `tokenAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WhatsAppTemplateRead`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.ChannelsWhatsappTemplateUpdateRequest` (12):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `name` | `form` | — | `string` | yes |
| `language` | `form` | — | `LanguageEnum` | yes |
| `id` | `form` | — | `string` | yes |
| `category` | `form` | — | `CategoryEnum` | yes |
| `channel` | `form` | — | `SimpleChannel` | yes |
| `components` | `form` | — | `Uint8Array` | no |
| `status` | `form` | — | `WhatsAppTemplateStatusEnum` | no |
| `rejectedReason` | `form` | `rejected_reason` | `string` | no |
| `isDeleted` | `form` | `is_deleted` | `boolean` | no |
| `isSample` | `form` | `is_sample` | `boolean` | no |
| `showInSandbox` | `form` | `show_in_sandbox` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LanguageEnum` | `languageEnumSchema` | `src/models/language-enum.ts` |
| `CategoryEnum` | `categoryEnumSchema` | `src/models/category-enum.ts` |
| `SimpleChannel` | `simpleChannelSchema` | `src/models/simple-channel.ts` |
| `WhatsAppTemplateStatusEnum` | `whatsAppTemplateStatusEnumSchema` | `src/models/whats-app-template-status-enum.ts` |
| `WhatsAppTemplateRead` | `whatsAppTemplateReadSchema` | `src/models/whats-app-template-read.ts` |

### retrieveATemplate

- **Signature**: `retrieveATemplate(request: Templates.RetrieveATemplateRequest, options?: RequestOptions): ApiPromise<TemplatesResponse, Templates.RetrieveATemplateError>`
- **Wire**: `GET /templates/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TemplatesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Templates.RetrieveATemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"templates404ErrorRetrieveATemplate"` [404] `Templates404ErrorRetrieveATemplate` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.RetrieveATemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplatesResponse` | `templatesResponseSchema` | `src/models/templates-response.ts` |
| `Templates404ErrorRetrieveATemplate` | `templates404ErrorRetrieveATemplateSchema` | `src/models/templates404-error-retrieve-atemplate.ts` |

