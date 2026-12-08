<!-- Generated file — do not edit; regenerated with the SDK. -->

# Accounts — operations

Accessor: `client.accounts` · Source: `src/resources/accounts.ts` · 25 operations · Request and error types: namespace `Accounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkCreateACustomAccountFieldValue

- **Signature**: `bulkCreateACustomAccountFieldValue(request?: Accounts.BulkCreateACustomAccountFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataBulkCreateResponse, ApiError>`
- **Wire**: `POST /accountCustomFieldData/bulkCreate`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldDataBulkCreateResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.BulkCreateACustomAccountFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountCustomFieldDataBulkCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataBulkCreateRequest` | `accountCustomFieldDataBulkCreateRequestSchema` | `src/models/account-custom-field-data-bulk-create-request.ts` |
| `AccountCustomFieldDataBulkCreateResponse` | `accountCustomFieldDataBulkCreateResponseSchema` | `src/models/account-custom-field-data-bulk-create-response.ts` |

### bulkDeleteAccounts

- **Signature**: `bulkDeleteAccounts(request?: Accounts.BulkDeleteAccountsRequest, options?: RequestOptions): ApiPromise<AccountsBulkDeleteResponse, Accounts.BulkDeleteAccountsError>`
- **Wire**: `DELETE /accounts/bulk_delete`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountsBulkDeleteResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.BulkDeleteAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.BulkDeleteAccountsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ids` | `query` | `[]ids` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsBulkDeleteResponse` | `accountsBulkDeleteResponseSchema` | `src/models/accounts-bulk-delete-response.ts` |

### bulkUpdateACustomAccountFieldValue

- **Signature**: `bulkUpdateACustomAccountFieldValue(request?: Accounts.BulkUpdateACustomAccountFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataBulkUpdateResponse, ApiError>`
- **Wire**: `PATCH /accountCustomFieldData/bulkUpdate`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldDataBulkUpdateResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.BulkUpdateACustomAccountFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountCustomFieldDataBulkUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataBulkUpdateRequest` | `accountCustomFieldDataBulkUpdateRequestSchema` | `src/models/account-custom-field-data-bulk-update-request.ts` |
| `AccountCustomFieldDataBulkUpdateResponse` | `accountCustomFieldDataBulkUpdateResponseSchema` | `src/models/account-custom-field-data-bulk-update-response.ts` |

### createACustomFieldValue

- **Signature**: `createACustomFieldValue(request?: Accounts.CreateACustomFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataResponse, ApiError>`
- **Wire**: `POST /accountCustomFieldData`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldDataResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.CreateACustomFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountCustomFieldDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataRequest` | `accountCustomFieldDataRequestSchema` | `src/models/account-custom-field-data-request.ts` |
| `AccountCustomFieldDataResponse` | `accountCustomFieldDataResponseSchema` | `src/models/account-custom-field-data-response.ts` |

### createACustomfieldmeta

- **Signature**: `createACustomfieldmeta(request?: Accounts.CreateACustomfieldmetaRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldMetaResponse, Accounts.CreateACustomfieldmetaError>`
- **Wire**: `POST /accountCustomFieldMeta`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.CreateACustomfieldmetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error422"` [422] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.CreateACustomfieldmetaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountCustomFieldMetaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldMetaRequest` | `accountCustomFieldMetaRequestSchema` | `src/models/account-custom-field-meta-request.ts` |
| `AccountCustomFieldMetaResponse` | `accountCustomFieldMetaResponseSchema` | `src/models/account-custom-field-meta-response.ts` |

### createAnAccount1

- **Signature**: `createAnAccount1(request?: Accounts.CreateAnAccount1Request, options?: RequestOptions): ApiPromise<AccountContactsResponse, Accounts.CreateAnAccount1Error>`
- **Wire**: `POST /accountContacts`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountContactsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.CreateAnAccount1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountContacts422ErrorCreateAnAccount1"` [422] `AccountContacts422ErrorCreateAnAccount1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.CreateAnAccount1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountContactsRequest` | `accountContactsRequestSchema` | `src/models/account-contacts-request.ts` |
| `AccountContactsResponse` | `accountContactsResponseSchema` | `src/models/account-contacts-response.ts` |
| `AccountContacts422ErrorCreateAnAccount1` | `accountContacts422ErrorCreateAnAccount1Schema` | `src/models/account-contacts422-error-create-an-account1.ts` |

### createAnAccountNew

- **Signature**: `createAnAccountNew(request?: Accounts.CreateAnAccountNewRequest, options?: RequestOptions): ApiPromise<AccountsResponse, Accounts.CreateAnAccountNewError>`
- **Wire**: `POST /accounts`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.CreateAnAccountNewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accounts422ErrorCreateAnAccountNew"` [422] `Accounts422ErrorCreateAnAccountNew` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.CreateAnAccountNewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsRequest` | `accountsRequestSchema` | `src/models/accounts-request.ts` |
| `AccountsResponse` | `accountsResponseSchema` | `src/models/accounts-response.ts` |
| `Accounts422ErrorCreateAnAccountNew` | `accounts422ErrorCreateAnAccountNewSchema` | `src/models/accounts422-error-create-an-account-new.ts` |

### createAnAccountNote

- **Signature**: `createAnAccountNote(request: Accounts.CreateAnAccountNoteRequest, options?: RequestOptions): ApiPromise<AccountsNotesResponse, ApiError>`
- **Wire**: `POST /accounts/{id}/notes`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountsNotesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.CreateAnAccountNoteRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AccountsNotesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsNotesRequest` | `accountsNotesRequestSchema` | `src/models/accounts-notes-request.ts` |
| `AccountsNotesResponse` | `accountsNotesResponseSchema` | `src/models/accounts-notes-response.ts` |

### deleteACustomField

- **Signature**: `deleteACustomField(request: Accounts.DeleteACustomFieldRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldMetaResponseDeleteACustomField, Accounts.DeleteACustomFieldError>`
- **Wire**: `DELETE /accountCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldMetaResponseDeleteACustomField`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.DeleteACustomFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldMeta404ErrorModel"` [404] `AccountCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.DeleteACustomFieldRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldMetaResponseDeleteACustomField` | `accountCustomFieldMetaResponseDeleteACustomFieldSchema` | `src/models/account-custom-field-meta-response-delete-acustom-field.ts` |
| `AccountCustomFieldMeta404ErrorModel` | `accountCustomFieldMeta404ErrorModelSchema` | `src/models/account-custom-field-meta404-error-model.ts` |

### deleteACustomFieldValue

- **Signature**: `deleteACustomFieldValue(request: Accounts.DeleteACustomFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataResponseDeleteACustomFieldValue, Accounts.DeleteACustomFieldValueError>`
- **Wire**: `DELETE /accountCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldDataResponseDeleteACustomFieldValue`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.DeleteACustomFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldData404ErrorModel"` [404] `AccountCustomFieldData404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.DeleteACustomFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataResponseDeleteACustomFieldValue` | `accountCustomFieldDataResponseDeleteACustomFieldValueSchema` | `src/models/account-custom-field-data-response-delete-acustom-field-value.ts` |
| `AccountCustomFieldData404ErrorModel` | `accountCustomFieldData404ErrorModelSchema` | `src/models/account-custom-field-data404-error-model.ts` |

### deleteAnAccount

- **Signature**: `deleteAnAccount(request: Accounts.DeleteAnAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Accounts.DeleteAnAccountError>`
- **Wire**: `DELETE /accounts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.DeleteAnAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.DeleteAnAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteAnAssociation1

- **Signature**: `deleteAnAssociation1(request: Accounts.DeleteAnAssociation1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Accounts.DeleteAnAssociation1Error>`
- **Wire**: `DELETE /accountContacts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.DeleteAnAssociation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountContacts404ErrorModel"` [404] `AccountContacts404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.DeleteAnAssociation1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountContacts404ErrorModel` | `accountContacts404ErrorModelSchema` | `src/models/account-contacts404-error-model.ts` |

### listAllAccounts

- **Signature**: `listAllAccounts(request?: Accounts.ListAllAccountsRequest, options?: RequestOptions): ApiPromise<unknown, Accounts.ListAllAccountsError>`
- **Wire**: `GET /accounts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.ListAllAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.ListAllAccountsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `search` | `query` | — | `string` | no |
| `countDeals` | `query` | `count_deals` | `boolean` | no |

### listAllAssociations1

- **Signature**: `listAllAssociations1(request?: Accounts.ListAllAssociations1Request, options?: RequestOptions): ApiPromise<AccountContactsResponseListAllAssociations1, ApiError>`
- **Wire**: `GET /accountContacts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountContactsResponseListAllAssociations1`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.ListAllAssociations1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersContact` | `query` | `filters[contact]` | `number` | no |
| `filtersAccount` | `query` | `filters[account]` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountContactsResponseListAllAssociations1` | `accountContactsResponseListAllAssociations1Schema` | `src/models/account-contacts-response-list-all-associations1.ts` |

### listAllCustomFieldValues2

- **Signature**: `listAllCustomFieldValues2(request?: Accounts.ListAllCustomFieldValues2Request, options?: RequestOptions): ApiPromise<AccountCustomFieldDataResponseListAllCustomFieldValues2, ApiError>`
- **Wire**: `GET /accountCustomFieldData`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountCustomFieldDataResponseListAllCustomFieldValues2`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.ListAllCustomFieldValues2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersCustomerAccountId` | `query` | `filters[customerAccountId]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataResponseListAllCustomFieldValues2` | `accountCustomFieldDataResponseListAllCustomFieldValues2Schema` | `src/models/account-custom-field-data-response-list-all-custom-field-values2.ts` |

### listAllCustomFieldsMeta

- **Signature**: `listAllCustomFieldsMeta(request?: Accounts.ListAllCustomFieldsMetaRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldMetaResponseListAllCustomFieldsMeta, ApiError>`
- **Wire**: `GET /accountCustomFieldMeta`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountCustomFieldMetaResponseListAllCustomFieldsMeta`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.ListAllCustomFieldsMetaRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldMetaResponseListAllCustomFieldsMeta` | `accountCustomFieldMetaResponseListAllCustomFieldsMetaSchema` | `src/models/account-custom-field-meta-response-list-all-custom-fields-meta.ts` |

### retrieveACustomFieldMeta

- **Signature**: `retrieveACustomFieldMeta(request: Accounts.RetrieveACustomFieldMetaRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldMetaResponse, Accounts.RetrieveACustomFieldMetaError>`
- **Wire**: `GET /accountCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.RetrieveACustomFieldMetaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldMeta404ErrorModel"` [404] `AccountCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.RetrieveACustomFieldMetaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldMetaResponse` | `accountCustomFieldMetaResponseSchema` | `src/models/account-custom-field-meta-response.ts` |
| `AccountCustomFieldMeta404ErrorModel` | `accountCustomFieldMeta404ErrorModelSchema` | `src/models/account-custom-field-meta404-error-model.ts` |

### retrieveACustomFieldValue

- **Signature**: `retrieveACustomFieldValue(request: Accounts.RetrieveACustomFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataResponseRetrieveACustomFieldValue, Accounts.RetrieveACustomFieldValueError>`
- **Wire**: `GET /accountCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountCustomFieldDataResponseRetrieveACustomFieldValue`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.RetrieveACustomFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldData404ErrorModel"` [404] `AccountCustomFieldData404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.RetrieveACustomFieldValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataResponseRetrieveACustomFieldValue` | `accountCustomFieldDataResponseRetrieveACustomFieldValueSchema` | `src/models/account-custom-field-data-response-retrieve-acustom-field-value.ts` |
| `AccountCustomFieldData404ErrorModel` | `accountCustomFieldData404ErrorModelSchema` | `src/models/account-custom-field-data404-error-model.ts` |

### retrieveAnAccount

- **Signature**: `retrieveAnAccount(request: Accounts.RetrieveAnAccountRequest, options?: RequestOptions): ApiPromise<AccountsResponseRetrieveAnAccount, ApiError>`
- **Wire**: `GET /accounts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountsResponseRetrieveAnAccount`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.RetrieveAnAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsResponseRetrieveAnAccount` | `accountsResponseRetrieveAnAccountSchema` | `src/models/accounts-response-retrieve-an-account.ts` |

### retrieveAnAssociation

- **Signature**: `retrieveAnAssociation(request: Accounts.RetrieveAnAssociationRequest, options?: RequestOptions): ApiPromise<AccountContactsResponseRetrieveAnAssociation, Accounts.RetrieveAnAssociationError>`
- **Wire**: `GET /accountContacts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountContactsResponseRetrieveAnAssociation`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.RetrieveAnAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountContacts404ErrorModel"` [404] `AccountContacts404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.RetrieveAnAssociationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountContactsResponseRetrieveAnAssociation` | `accountContactsResponseRetrieveAnAssociationSchema` | `src/models/account-contacts-response-retrieve-an-association.ts` |
| `AccountContacts404ErrorModel` | `accountContacts404ErrorModelSchema` | `src/models/account-contacts404-error-model.ts` |

### updateAAccountNote

- **Signature**: `updateAAccountNote(request: Accounts.UpdateAAccountNoteRequest, options?: RequestOptions): ApiPromise<AccountsNotesResponseUpdateAAccountNote, ApiError>`
- **Wire**: `PUT /accounts/{id}/notes/{noteid}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountsNotesResponseUpdateAAccountNote`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.UpdateAAccountNoteRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `noteid` | `path` | `string` | yes |
| `body` | `body` | `AccountsNotesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsNotesRequest` | `accountsNotesRequestSchema` | `src/models/accounts-notes-request.ts` |
| `AccountsNotesResponseUpdateAAccountNote` | `accountsNotesResponseUpdateAAccountNoteSchema` | `src/models/accounts-notes-response-update-aaccount-note.ts` |

### updateACustomField

- **Signature**: `updateACustomField(request: Accounts.UpdateACustomFieldRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldMetaResponse, Accounts.UpdateACustomFieldError>`
- **Wire**: `PUT /accountCustomFieldMeta/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldMetaResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.UpdateACustomFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldMeta404ErrorModel"` [404] `AccountCustomFieldMeta404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.UpdateACustomFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AccountCustomFieldMetaRequestUpdateACustomField` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldMetaRequestUpdateACustomField` | `accountCustomFieldMetaRequestUpdateACustomFieldSchema` | `src/models/account-custom-field-meta-request-update-acustom-field.ts` |
| `AccountCustomFieldMetaResponse` | `accountCustomFieldMetaResponseSchema` | `src/models/account-custom-field-meta-response.ts` |
| `AccountCustomFieldMeta404ErrorModel` | `accountCustomFieldMeta404ErrorModelSchema` | `src/models/account-custom-field-meta404-error-model.ts` |

### updateACustomFieldValue

- **Signature**: `updateACustomFieldValue(request: Accounts.UpdateACustomFieldValueRequest, options?: RequestOptions): ApiPromise<AccountCustomFieldDataResponseUpdateACustomFieldValue, Accounts.UpdateACustomFieldValueError>`
- **Wire**: `PUT /accountCustomFieldData/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountCustomFieldDataResponseUpdateACustomFieldValue`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.UpdateACustomFieldValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accountCustomFieldData404ErrorModel"` [404] `AccountCustomFieldData404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.UpdateACustomFieldValueRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AccountCustomFieldDataRequestUpdateACustomFieldValue` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCustomFieldDataRequestUpdateACustomFieldValue` | `accountCustomFieldDataRequestUpdateACustomFieldValueSchema` | `src/models/account-custom-field-data-request-update-acustom-field-value.ts` |
| `AccountCustomFieldDataResponseUpdateACustomFieldValue` | `accountCustomFieldDataResponseUpdateACustomFieldValueSchema` | `src/models/account-custom-field-data-response-update-acustom-field-value.ts` |
| `AccountCustomFieldData404ErrorModel` | `accountCustomFieldData404ErrorModelSchema` | `src/models/account-custom-field-data404-error-model.ts` |

### updateAnAccountNew

- **Signature**: `updateAnAccountNew(request: Accounts.UpdateAnAccountNewRequest, options?: RequestOptions): ApiPromise<AccountsResponse, Accounts.UpdateAnAccountNewError>`
- **Wire**: `PUT /accounts/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Accounts.UpdateAnAccountNewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.UpdateAnAccountNewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AccountsRequestUpdateAnAccountNew` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountsRequestUpdateAnAccountNew` | `accountsRequestUpdateAnAccountNewSchema` | `src/models/accounts-request-update-an-account-new.ts` |
| `AccountsResponse` | `accountsResponseSchema` | `src/models/accounts-response.ts` |

### updateAnAssociation1

- **Signature**: `updateAnAssociation1(request: Accounts.UpdateAnAssociation1Request, options?: RequestOptions): ApiPromise<AccountContactsResponseUpdateAnAssociation1, ApiError>`
- **Wire**: `PUT /accountContacts/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccountContactsResponseUpdateAnAssociation1`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Accounts.UpdateAnAssociation1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AccountContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountContactsRequest` | `accountContactsRequestSchema` | `src/models/account-contacts-request.ts` |
| `AccountContactsResponseUpdateAnAssociation1` | `accountContactsResponseUpdateAnAssociation1Schema` | `src/models/account-contacts-response-update-an-association1.ts` |

