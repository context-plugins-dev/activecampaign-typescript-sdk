<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomObjects — operations

Accessor: `client.customObjects` · Source: `src/resources/custom-objects.ts` · 13 operations · Request and error types: namespace `CustomObjects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAChildSchema

- **Signature**: `createAChildSchema(request: CustomObjects.CreateAChildSchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasChildResponse, CustomObjects.CreateAChildSchemaError>`
- **Wire**: `POST /customObjects/schemas/{id}/child`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsSchemasChildResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.CreateAChildSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.CreateAChildSchemaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasChildResponse` | `customObjectsSchemasChildResponseSchema` | `src/models/custom-objects-schemas-child-response.ts` |

### createAPublicSchema

- **Signature**: `createAPublicSchema(request?: CustomObjects.CreateAPublicSchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasPublicResponse, CustomObjects.CreateAPublicSchemaError>`
- **Wire**: `POST /customObjects/schemas/public`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsSchemasPublicResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.CreateAPublicSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.CreateAPublicSchemaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomObjectsSchemasPublicRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasPublicRequest` | `customObjectsSchemasPublicRequestSchema` | `src/models/custom-objects-schemas-public-request.ts` |
| `CustomObjectsSchemasPublicResponse` | `customObjectsSchemasPublicResponseSchema` | `src/models/custom-objects-schemas-public-response.ts` |

### createASchema

- **Signature**: `createASchema(request?: CustomObjects.CreateASchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasResponseWithSchema, CustomObjects.CreateASchemaError>`
- **Wire**: `POST /customObjects/schemas`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsSchemasResponseWithSchema`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.CreateASchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsSchemasResponseCreateASchema"` [422] `CustomObjectsSchemasResponseCreateASchema` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.CreateASchemaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomObjectsSchemasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasRequest` | `customObjectsSchemasRequestSchema` | `src/models/custom-objects-schemas-request.ts` |
| `CustomObjectsSchemasResponseWithSchema` | `customObjectsSchemasResponseWithSchemaSchema` | `src/models/custom-objects-schemas-response-with-schema.ts` |
| `CustomObjectsSchemasResponseCreateASchema` | `customObjectsSchemasResponseCreateASchemaSchema` | `src/models/unions/custom-objects-schemas-response-create-aschema.ts` |

### createOrUpdateRecord

- **Signature**: `createOrUpdateRecord(request: CustomObjects.CreateOrUpdateRecordRequest, options?: RequestOptions): ApiPromise<CustomObjectsRecordsResponseCreateOrUpdateRecord, CustomObjects.CreateOrUpdateRecordError>`
- **Wire**: `POST /customObjects/records/{schemaId}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsRecordsResponseCreateOrUpdateRecord`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.CreateOrUpdateRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsRecords400ErrorModel"` [400] `CustomObjectsRecords400ErrorModel` · `"customObjectsRecords422ErrorCreateOrUpdateRecord"` [422] `CustomObjectsRecords422ErrorCreateOrUpdateRecord` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.CreateOrUpdateRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes |
| `body` | `body` | `CustomObjectsRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsRecordsRequest` | `customObjectsRecordsRequestSchema` | `src/models/custom-objects-records-request.ts` |
| `CustomObjectsRecordsResponseCreateOrUpdateRecord` | `customObjectsRecordsResponseCreateOrUpdateRecordSchema` | `src/models/custom-objects-records-response-create-or-update-record.ts` |
| `CustomObjectsRecords400ErrorModel` | `customObjectsRecords400ErrorModelSchema` | `src/models/custom-objects-records400-error-model.ts` |
| `CustomObjectsRecords422ErrorCreateOrUpdateRecord` | `customObjectsRecords422ErrorCreateOrUpdateRecordSchema` | `src/models/custom-objects-records422-error-create-or-update-record.ts` |

### deleteAField1

- **Signature**: `deleteAField1(request: CustomObjects.DeleteAField1Request, options?: RequestOptions): ApiPromise<CustomObjectsSchemasFieldsResponseDeleteAField1, ApiError>`
- **Wire**: `DELETE /customObjects/schemas/{schemaId}/fields/{fieldId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsSchemasFieldsResponseDeleteAField1`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomObjects.DeleteAField1Request` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes | — |
| `fieldId` | `path` | `string` | yes | — |
| `showFields` | `query` | `string` | no | `"all"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasFieldsResponseDeleteAField1` | `customObjectsSchemasFieldsResponseDeleteAField1Schema` | `src/models/unions/custom-objects-schemas-fields-response-delete-afield1.ts` |

### deleteARecord

- **Signature**: `deleteARecord(request: CustomObjects.DeleteARecordRequest, options?: RequestOptions): ApiPromise<unknown, CustomObjects.DeleteARecordError>`
- **Wire**: `DELETE /customObjects/records/{schemaId}/{recordId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.DeleteARecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsRecords400ErrorModel"` [400] `CustomObjectsRecords400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.DeleteARecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsRecords400ErrorModel` | `customObjectsRecords400ErrorModelSchema` | `src/models/custom-objects-records400-error-model.ts` |

### deleteARecordByExternalId

- **Signature**: `deleteARecordByExternalId(request: CustomObjects.DeleteARecordByExternalIdRequest, options?: RequestOptions): ApiPromise<unknown, CustomObjects.DeleteARecordByExternalIdError>`
- **Wire**: `DELETE /customObjects/records/{schemaId}/external/{externalId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.DeleteARecordByExternalIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsRecordsExternal400ErrorDeleteARecordByExternalId"` [400] `CustomObjectsRecordsExternal400ErrorDeleteARecordByExternalId` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.DeleteARecordByExternalIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsRecordsExternal400ErrorDeleteARecordByExternalId` | `customObjectsRecordsExternal400ErrorDeleteARecordByExternalIdSchema` | `src/models/custom-objects-records-external400-error-delete-arecord-by-external-id.ts` |

### deleteASchema

- **Signature**: `deleteASchema(request: CustomObjects.DeleteASchemaRequest, options?: RequestOptions): ApiPromise<unknown, CustomObjects.DeleteASchemaError>`
- **Wire**: `DELETE /customObjects/schemas/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.DeleteASchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsSchemas404ErrorModel"` [404] `CustomObjectsSchemas404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.DeleteASchemaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemas404ErrorModel` | `customObjectsSchemas404ErrorModelSchema` | `src/models/custom-objects-schemas404-error-model.ts` |

### getASingleRecord

- **Signature**: `getASingleRecord(request: CustomObjects.GetASingleRecordRequest, options?: RequestOptions): ApiPromise<CustomObjectsRecordsResponseGetASingleRecord, CustomObjects.GetASingleRecordError>`
- **Wire**: `GET /customObjects/records/{schemaId}/{recordId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomObjectsRecordsResponseGetASingleRecord`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.GetASingleRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsRecords400ErrorModel"` [400] `CustomObjectsRecords400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.GetASingleRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsRecordsResponseGetASingleRecord` | `customObjectsRecordsResponseGetASingleRecordSchema` | `src/models/custom-objects-records-response-get-asingle-record.ts` |
| `CustomObjectsRecords400ErrorModel` | `customObjectsRecords400ErrorModelSchema` | `src/models/custom-objects-records400-error-model.ts` |

### listAllSchemas

- **Signature**: `listAllSchemas(request?: CustomObjects.ListAllSchemasRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasResponse, CustomObjects.ListAllSchemasError>`
- **Wire**: `GET /customObjects/schemas`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomObjectsSchemasResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.ListAllSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.ListAllSchemasRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `orders` | `query` | `string[]` | no | — |
| `filters` | `query` | `string` | no | — |
| `showFields` | `query` | `string` | no | `"all"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasResponse` | `customObjectsSchemasResponseSchema` | `src/models/custom-objects-schemas-response.ts` |

### listRecordsCreatedFromASchema

- **Signature**: `listRecordsCreatedFromASchema(request: CustomObjects.ListRecordsCreatedFromASchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsRecordsResponse, CustomObjects.ListRecordsCreatedFromASchemaError>`
- **Wire**: `GET /customObjects/records/{schemaId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomObjectsRecordsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.ListRecordsCreatedFromASchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsRecords400ErrorModel"` [400] `CustomObjectsRecords400ErrorModel` · `"customObjectsRecords404ErrorListRecordsCreatedFromASchema"` [404] `CustomObjectsRecords404ErrorListRecordsCreatedFromASchema` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.ListRecordsCreatedFromASchemaRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `filters` | `query` | `string[]` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsRecordsResponse` | `customObjectsRecordsResponseSchema` | `src/models/custom-objects-records-response.ts` |
| `CustomObjectsRecords400ErrorModel` | `customObjectsRecords400ErrorModelSchema` | `src/models/custom-objects-records400-error-model.ts` |
| `CustomObjectsRecords404ErrorListRecordsCreatedFromASchema` | `customObjectsRecords404ErrorListRecordsCreatedFromASchemaSchema` | `src/models/custom-objects-records404-error-list-records-created-from-aschema.ts` |

### retrieveASchema

- **Signature**: `retrieveASchema(request: CustomObjects.RetrieveASchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasResponseWithSchema, CustomObjects.RetrieveASchemaError>`
- **Wire**: `GET /customObjects/schemas/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomObjectsSchemasResponseWithSchema`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.RetrieveASchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"customObjectsSchemas404ErrorModel"` [404] `CustomObjectsSchemas404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.RetrieveASchemaRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `showFields` | `query` | `string` | no | `"all"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasResponseWithSchema` | `customObjectsSchemasResponseWithSchemaSchema` | `src/models/custom-objects-schemas-response-with-schema.ts` |
| `CustomObjectsSchemas404ErrorModel` | `customObjectsSchemas404ErrorModelSchema` | `src/models/custom-objects-schemas404-error-model.ts` |

### updateASchema

- **Signature**: `updateASchema(request: CustomObjects.UpdateASchemaRequest, options?: RequestOptions): ApiPromise<CustomObjectsSchemasResponseUpdateASchema, CustomObjects.UpdateASchemaError>`
- **Wire**: `PUT /customObjects/schemas/{schemaId}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomObjectsSchemasResponseUpdateASchema`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `CustomObjects.UpdateASchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] `unknown` · `"customObjectsSchemas422ErrorUpdateASchema"` [422] `CustomObjectsSchemas422ErrorUpdateASchema` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomObjects.UpdateASchemaRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `schemaId` | `path` | `string` | yes | — |
| `showFields` | `query` | `string` | no | `"all"` |
| `validateOnly` | `header` | `boolean` | no | `false` |
| `body` | `body` | `CustomObjectsSchemasRequestUpdateASchema` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomObjectsSchemasRequestUpdateASchema` | `customObjectsSchemasRequestUpdateASchemaSchema` | `src/models/custom-objects-schemas-request-update-aschema.ts` |
| `CustomObjectsSchemasResponseUpdateASchema` | `customObjectsSchemasResponseUpdateASchemaSchema` | `src/models/custom-objects-schemas-response-update-aschema.ts` |
| `CustomObjectsSchemas422ErrorUpdateASchema` | `customObjectsSchemas422ErrorUpdateASchemaSchema` | `src/models/custom-objects-schemas422-error-update-aschema.ts` |

