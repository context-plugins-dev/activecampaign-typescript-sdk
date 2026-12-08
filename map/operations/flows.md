<!-- Generated file — do not edit; regenerated with the SDK. -->

# Flows — operations

Accessor: `client.flows` · Source: `src/resources/flows.ts` · 5 operations · Request types: namespace `Flows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAFlowExecution

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAFlowExecution(request: Flows.CreateAFlowExecutionRequest, options?: RequestOptions): ApiPromise<FlowExecutionEdit, ApiError>`
- **Wire**: `POST /channel/whatsapp/flow/{id}/run`
- **Auth**: `tokenAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FlowExecutionEdit`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Flows.CreateAFlowExecutionRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `executeFor` | `form` | `execute_for` | `FlowExecutionCreateRequestExecuteForEnum` | yes | — |
| `contactList` | `form` | `contact_list` | `PatchedContactEdit[]` | yes | — |
| `hasPriority` | `form` | `has_priority` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowExecutionCreateRequestExecuteForEnum` | `flowExecutionCreateRequestExecuteForEnumSchema` | `src/models/flow-execution-create-request-execute-for-enum.ts` |
| `PatchedContactEdit` | `patchedContactEditSchema` | `src/models/patched-contact-edit.ts` |
| `FlowExecutionEdit` | `flowExecutionEditSchema` | `src/models/flow-execution-edit.ts` |

### getFlowExecution

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFlowExecution(request: Flows.GetFlowExecutionRequest, options?: RequestOptions): ApiPromise<FlowExecutionReadDetail, ApiError>`
- **Wire**: `GET /channel/whatsapp/flow-execution/{id}`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FlowExecutionReadDetail`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Flows.GetFlowExecutionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowExecutionReadDetail` | `flowExecutionReadDetailSchema` | `src/models/flow-execution-read-detail.ts` |

### getFlowExecutionContact

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFlowExecutionContact(request: Flows.GetFlowExecutionContactRequest, options?: RequestOptions): ApiPromise<FlowExecutionContactReadDetail, ApiError>`
- **Wire**: `GET /channel/whatsapp/flow-execution-contact/{id}`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FlowExecutionContactReadDetail`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Flows.GetFlowExecutionContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowExecutionContactReadDetail` | `flowExecutionContactReadDetailSchema` | `src/models/flow-execution-contact-read-detail.ts` |

### listFlowExecution

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowExecution(request?: Flows.ListFlowExecutionRequest, options?: RequestOptions): ApiPromise<PaginatedFlowExecutionListList, ApiError>`
- **Wire**: `GET /channel/whatsapp/flow-execution`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedFlowExecutionListList`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Flows.ListFlowExecutionRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flow` | `query` | — | `string` | no |
| `flowVersion` | `query` | `flow_version` | `string` | no |
| `page` | `query` | — | `number` | no |
| `search` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedFlowExecutionListList` | `paginatedFlowExecutionListListSchema` | `src/models/paginated-flow-execution-list-list.ts` |

### listFlowExecutionContact

- **Server**: `defaultWhatsAppConversationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowExecutionContact(request?: Flows.ListFlowExecutionContactRequest, options?: RequestOptions): ApiPromise<PaginatedFlowExecutionContactListSimpleList, ApiError>`
- **Wire**: `GET /channel/whatsapp/flow-execution-contact`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedFlowExecutionContactListSimpleList`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Flows.ListFlowExecutionContactRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contact` | `query` | — | `string` | no |
| `executionStepsStepId` | `query` | `execution_steps__step_id` | `string` | no |
| `flow` | `query` | — | `string` | no |
| `flowExecution` | `query` | `flow_execution` | `string` | no |
| `flowVersion` | `query` | `flow_version` | `string` | no |
| `id` | `query` | — | `string` | no |
| `isActive` | `query` | `is_active` | `boolean` | no |
| `page` | `query` | — | `number` | no |
| `pageSize` | `query` | `page_size` | `number` | no |
| `search` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedFlowExecutionContactListSimpleList` | `paginatedFlowExecutionContactListSimpleListSchema` | `src/models/paginated-flow-execution-contact-list-simple-list.ts` |

