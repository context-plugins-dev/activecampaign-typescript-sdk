<!-- Generated file — do not edit; regenerated with the SDK. -->

# Forms — operations

Accessor: `client.forms` · Source: `src/resources/forms.ts` · 6 operations · Request and error types: namespace `Forms`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteFormsId

- **Signature**: `deleteFormsId(request: Forms.DeleteFormsIdRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `DELETE /forms/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Forms.DeleteFormsIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### forms1

- **Signature**: `forms1(options?: RequestOptions): ApiPromise<FormsResponseForms1, Forms.Forms1Error>`
- **Wire**: `GET /forms`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FormsResponseForms1`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Forms.Forms1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `FormsResponseForms1` | `formsResponseForms1Schema` | `src/models/forms-response-forms1.ts` |

### postFormoptin

- **Signature**: `postFormoptin(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /form/optin`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### postForms

- **Signature**: `postForms(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /forms`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### putFormsId

- **Signature**: `putFormsId(request: Forms.PutFormsIdRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `PUT /forms/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Forms.PutFormsIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### retrieveForms

- **Signature**: `retrieveForms(request: Forms.RetrieveFormsRequest, options?: RequestOptions): ApiPromise<FormsResponse, Forms.RetrieveFormsError>`
- **Wire**: `GET /forms/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FormsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Forms.RetrieveFormsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"forms403ErrorRetrieveForms"` [403] `Forms403ErrorRetrieveForms` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Forms.RetrieveFormsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormsResponse` | `formsResponseSchema` | `src/models/forms-response.ts` |
| `Forms403ErrorRetrieveForms` | `forms403ErrorRetrieveFormsSchema` | `src/models/forms403-error-retrieve-forms.ts` |

