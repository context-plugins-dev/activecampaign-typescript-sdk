<!-- Generated file — do not edit; regenerated with the SDK. -->

# Automations — operations

Accessor: `client.automations` · Source: `src/resources/automations.ts` · 3 operations · Request and error types: namespace `Automations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAutomationsById

- **Signature**: `getAutomationsById(request?: Automations.GetAutomationsByIdRequest, options?: RequestOptions): ApiPromise<AutomationsResponseGetAutomationsById, Automations.GetAutomationsByIdError>`
- **Wire**: `GET /automations/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AutomationsResponseGetAutomationsById`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Automations.GetAutomationsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.GetAutomationsByIdRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | no | `"ID of the automation to be retrieved"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomationsResponseGetAutomationsById` | `automationsResponseGetAutomationsByIdSchema` | `src/models/automations-response-get-automations-by-id.ts` |

### getAutomations1

- **Signature**: `getAutomations1(request?: Automations.GetAutomations1Request, options?: RequestOptions): ApiPromise<AutomationsResponse, Automations.GetAutomations1Error>`
- **Wire**: `GET /automations/{automationId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AutomationsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Automations.GetAutomations1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Automations.GetAutomations1Request` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `automationId` | `path` | `string` | no | `"Id of the automation to be retrieved"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomationsResponse` | `automationsResponseSchema` | `src/models/automations-response.ts` |

### listAllAutomations

- **Signature**: `listAllAutomations(options?: RequestOptions): ApiPromise<AutomationsResponse, Automations.ListAllAutomationsError>`
- **Wire**: `GET /automations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AutomationsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Automations.ListAllAutomationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomationsResponse` | `automationsResponseSchema` | `src/models/automations-response.ts` |

