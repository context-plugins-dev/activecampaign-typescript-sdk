<!-- Generated file — do not edit; regenerated with the SDK. -->

# Fields — operations

Accessor: `client.fields` · Source: `src/resources/fields.ts` · 13 operations · Request and error types: namespace `Fields`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAContactCustomField

- **Signature**: `createAContactCustomField(request?: Fields.CreateAContactCustomFieldRequest, options?: RequestOptions): ApiPromise<FieldsResponse, Fields.CreateAContactCustomFieldError>`
- **Wire**: `POST /fields`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.CreateAContactCustomFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fields403ErrorModel"` [403] `Fields403ErrorModel` · `"fieldsResponseCreateAContactCustomFieldOneOf"` [422] `FieldsResponseCreateAContactCustomFieldOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.CreateAContactCustomFieldRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FieldsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldsRequest` | `fieldsRequestSchema` | `src/models/fields-request.ts` |
| `FieldsResponse` | `fieldsResponseSchema` | `src/models/fields-response.ts` |
| `Fields403ErrorModel` | `fields403ErrorModelSchema` | `src/models/fields403-error-model.ts` |
| `FieldsResponseCreateAContactCustomFieldOneOf` | `fieldsResponseCreateAContactCustomFieldOneOfSchema` | `src/models/unions/fields-response-create-acontact-custom-field-one-of.ts` |

### createACustomFieldRelationshipToLists

- **Signature**: `createACustomFieldRelationshipToLists(request?: Fields.CreateACustomFieldRelationshipToListsRequest, options?: RequestOptions): ApiPromise<FieldRelsResponse, Fields.CreateACustomFieldRelationshipToListsError>`
- **Wire**: `POST /fieldRels`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldRelsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.CreateACustomFieldRelationshipToListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldRels403ErrorModel"` [403] `FieldRels403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.CreateACustomFieldRelationshipToListsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FieldRelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldRelsRequest` | `fieldRelsRequestSchema` | `src/models/field-rels-request.ts` |
| `FieldRelsResponse` | `fieldRelsResponseSchema` | `src/models/field-rels-response.ts` |
| `FieldRels403ErrorModel` | `fieldRels403ErrorModelSchema` | `src/models/field-rels403-error-model.ts` |

### createCustomFieldOptions

- **Signature**: `createCustomFieldOptions(request?: Fields.CreateCustomFieldOptionsRequest, options?: RequestOptions): ApiPromise<FieldOptionBulkResponse, Fields.CreateCustomFieldOptionsError>`
- **Wire**: `POST /fieldOption/bulk`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldOptionBulkResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.CreateCustomFieldOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldOptionBulk422ErrorCreateCustomFieldOptions"` [422] `FieldOptionBulk422ErrorCreateCustomFieldOptions` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.CreateCustomFieldOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FieldOptionBulkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldOptionBulkRequest` | `fieldOptionBulkRequestSchema` | `src/models/field-option-bulk-request.ts` |
| `FieldOptionBulkResponse` | `fieldOptionBulkResponseSchema` | `src/models/field-option-bulk-response.ts` |
| `FieldOptionBulk422ErrorCreateCustomFieldOptions` | `fieldOptionBulk422ErrorCreateCustomFieldOptionsSchema` | `src/models/field-option-bulk422-error-create-custom-field-options.ts` |

### createFieldvalue

- **Signature**: `createFieldvalue(request?: Fields.CreateFieldvalueRequest, options?: RequestOptions): ApiPromise<FieldValuesResponse, Fields.CreateFieldvalueError>`
- **Wire**: `POST /fieldValues`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldValuesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.CreateFieldvalueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldValues403ErrorModel"` [403] `FieldValues403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.CreateFieldvalueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FieldValuesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldValuesRequest` | `fieldValuesRequestSchema` | `src/models/field-values-request.ts` |
| `FieldValuesResponse` | `fieldValuesResponseSchema` | `src/models/field-values-response.ts` |
| `FieldValues403ErrorModel` | `fieldValues403ErrorModelSchema` | `src/models/field-values403-error-model.ts` |

### deleteACustomFieldRelationshipToLists

- **Signature**: `deleteACustomFieldRelationshipToLists(request: Fields.DeleteACustomFieldRelationshipToListsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Fields.DeleteACustomFieldRelationshipToListsError>`
- **Wire**: `DELETE /fieldRels/{fieldRelId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.DeleteACustomFieldRelationshipToListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldRels403ErrorModel"` [403] `FieldRels403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.DeleteACustomFieldRelationshipToListsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `fieldRelId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldRels403ErrorModel` | `fieldRels403ErrorModelSchema` | `src/models/field-rels403-error-model.ts` |

### deleteAField

- **Signature**: `deleteAField(request: Fields.DeleteAFieldRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Fields.DeleteAFieldError>`
- **Wire**: `DELETE /fields/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.DeleteAFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fields404ErrorDeleteAField"` [404] `Fields404ErrorDeleteAField` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.DeleteAFieldRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Fields404ErrorDeleteAField` | `fields404ErrorDeleteAFieldSchema` | `src/models/fields404-error-delete-afield.ts` |

### deleteAFieldvalue1

- **Signature**: `deleteAFieldvalue1(request: Fields.DeleteAFieldvalue1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Fields.DeleteAFieldvalue1Error>`
- **Wire**: `DELETE /fieldValues/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.DeleteAFieldvalue1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldValues403ErrorModel"` [403] `FieldValues403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.DeleteAFieldvalue1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldValues403ErrorModel` | `fieldValues403ErrorModelSchema` | `src/models/field-values403-error-model.ts` |

### listAllCustomFieldValues

- **Signature**: `listAllCustomFieldValues(request?: Fields.ListAllCustomFieldValuesRequest, options?: RequestOptions): ApiPromise<FieldValuesResponseListAllCustomFieldValues, Fields.ListAllCustomFieldValuesError>`
- **Wire**: `GET /fieldValues`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FieldValuesResponseListAllCustomFieldValues`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.ListAllCustomFieldValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.ListAllCustomFieldValuesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersFieldid` | `query` | `filters[fieldid]` | `string` | no |
| `filtersVal` | `query` | `filters[val]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldValuesResponseListAllCustomFieldValues` | `fieldValuesResponseListAllCustomFieldValuesSchema` | `src/models/field-values-response-list-all-custom-field-values.ts` |

### retrieveACustomFieldContact

- **Signature**: `retrieveACustomFieldContact(request: Fields.RetrieveACustomFieldContactRequest, options?: RequestOptions): ApiPromise<FieldsResponseRetrieveACustomFieldContact, Fields.RetrieveACustomFieldContactError>`
- **Wire**: `GET /fields/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FieldsResponseRetrieveACustomFieldContact`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.RetrieveACustomFieldContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.RetrieveACustomFieldContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldsResponseRetrieveACustomFieldContact` | `fieldsResponseRetrieveACustomFieldContactSchema` | `src/models/fields-response-retrieve-acustom-field-contact.ts` |

### retrieveAFieldvalues

- **Signature**: `retrieveAFieldvalues(request: Fields.RetrieveAFieldvaluesRequest, options?: RequestOptions): ApiPromise<FieldValuesResponseRetrieveAFieldvalues, Fields.RetrieveAFieldvaluesError>`
- **Wire**: `GET /fieldValues/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FieldValuesResponseRetrieveAFieldvalues`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.RetrieveAFieldvaluesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fieldValues403ErrorModel"` [403] `FieldValues403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.RetrieveAFieldvaluesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldValuesResponseRetrieveAFieldvalues` | `fieldValuesResponseRetrieveAFieldvaluesSchema` | `src/models/field-values-response-retrieve-afieldvalues.ts` |
| `FieldValues403ErrorModel` | `fieldValues403ErrorModelSchema` | `src/models/field-values403-error-model.ts` |

### retrieveFields

- **Signature**: `retrieveFields(request?: Fields.RetrieveFieldsRequest, options?: RequestOptions): ApiPromise<FieldsResponse, ApiError>`
- **Wire**: `GET /fields`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FieldsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Fields.RetrieveFieldsRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `100` |
| `filtersPerstag` | `query` | `filters[perstag]` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldsResponse` | `fieldsResponseSchema` | `src/models/fields-response.ts` |

### updateACustomFieldValueForContact

- **Signature**: `updateACustomFieldValueForContact(request: Fields.UpdateACustomFieldValueForContactRequest, options?: RequestOptions): ApiPromise<FieldValuesResponseUpdateACustomFieldValueForContact, Fields.UpdateACustomFieldValueForContactError>`
- **Wire**: `PUT /fieldValues/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldValuesResponseUpdateACustomFieldValueForContact`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.UpdateACustomFieldValueForContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.UpdateACustomFieldValueForContactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FieldValuesRequestUpdateACustomFieldValueForContact` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldValuesRequestUpdateACustomFieldValueForContact` | `fieldValuesRequestUpdateACustomFieldValueForContactSchema` | `src/models/field-values-request-update-acustom-field-value-for-contact.ts` |
| `FieldValuesResponseUpdateACustomFieldValueForContact` | `fieldValuesResponseUpdateACustomFieldValueForContactSchema` | `src/models/field-values-response-update-acustom-field-value-for-contact.ts` |

### updateAField

- **Signature**: `updateAField(request: Fields.UpdateAFieldRequest, options?: RequestOptions): ApiPromise<FieldsResponseUpdateAField, Fields.UpdateAFieldError>`
- **Wire**: `PUT /fields/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldsResponseUpdateAField`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Fields.UpdateAFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"fields403ErrorModel"` [403] `Fields403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.UpdateAFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `FieldsRequestUpdateAField` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldsRequestUpdateAField` | `fieldsRequestUpdateAFieldSchema` | `src/models/fields-request-update-afield.ts` |
| `FieldsResponseUpdateAField` | `fieldsResponseUpdateAFieldSchema` | `src/models/fields-response-update-afield.ts` |
| `Fields403ErrorModel` | `fields403ErrorModelSchema` | `src/models/fields403-error-model.ts` |

