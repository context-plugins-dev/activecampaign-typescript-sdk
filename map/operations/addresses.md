<!-- Generated file — do not edit; regenerated with the SDK. -->

# Addresses — operations

Accessor: `client.addresses` · Source: `src/resources/addresses.ts` · 7 operations · Request and error types: namespace `Addresses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnAddress

- **Signature**: `createAnAddress(request?: Addresses.CreateAnAddressRequest, options?: RequestOptions): ApiPromise<AddressesResponse, Addresses.CreateAnAddressError>`
- **Wire**: `POST /addresses`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddressesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.CreateAnAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.CreateAnAddressRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressesRequest` | `addressesRequestSchema` | `src/models/addresses-request.ts` |
| `AddressesResponse` | `addressesResponseSchema` | `src/models/addresses-response.ts` |

### deleteAnAddress

- **Signature**: `deleteAnAddress(request: Addresses.DeleteAnAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddressError>`
- **Wire**: `DELETE /addresses/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.DeleteAnAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addresses404ErrorModel"` [404] `Addresses404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.DeleteAnAddressRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Addresses404ErrorModel` | `addresses404ErrorModelSchema` | `src/models/addresses404-error-model.ts` |

### deleteAnAddressgroup

- **Signature**: `deleteAnAddressgroup(request: Addresses.DeleteAnAddressgroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddressgroupError>`
- **Wire**: `DELETE /addressGroups/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.DeleteAnAddressgroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addressGroups404ErrorDeleteAnAddressgroup"` [404] `AddressGroups404ErrorDeleteAnAddressgroup` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.DeleteAnAddressgroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressGroups404ErrorDeleteAnAddressgroup` | `addressGroups404ErrorDeleteAnAddressgroupSchema` | `src/models/address-groups404-error-delete-an-addressgroup.ts` |

### deleteAnAddresslist

- **Signature**: `deleteAnAddresslist(request: Addresses.DeleteAnAddresslistRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddresslistError>`
- **Wire**: `DELETE /addressLists/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.DeleteAnAddresslistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addressLists404ErrorDeleteAnAddresslist"` [404] `AddressLists404ErrorDeleteAnAddresslist` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.DeleteAnAddresslistRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressLists404ErrorDeleteAnAddresslist` | `addressLists404ErrorDeleteAnAddresslistSchema` | `src/models/address-lists404-error-delete-an-addresslist.ts` |

### listAllAddresses

- **Signature**: `listAllAddresses(options?: RequestOptions): ApiPromise<AddressesResponseListAllAddresses, Addresses.ListAllAddressesError>`
- **Wire**: `GET /addresses`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AddressesResponseListAllAddresses`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.ListAllAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressesResponseListAllAddresses` | `addressesResponseListAllAddressesSchema` | `src/models/addresses-response-list-all-addresses.ts` |

### retrieveAnAddress

- **Signature**: `retrieveAnAddress(request: Addresses.RetrieveAnAddressRequest, options?: RequestOptions): ApiPromise<AddressesResponseRetrieveAnAddress, Addresses.RetrieveAnAddressError>`
- **Wire**: `GET /addresses/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AddressesResponseRetrieveAnAddress`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.RetrieveAnAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.RetrieveAnAddressRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressesResponseRetrieveAnAddress` | `addressesResponseRetrieveAnAddressSchema` | `src/models/addresses-response-retrieve-an-address.ts` |

### updateAnAddress

- **Signature**: `updateAnAddress(request: Addresses.UpdateAnAddressRequest, options?: RequestOptions): ApiPromise<AddressesResponseUpdateAnAddress, Addresses.UpdateAnAddressError>`
- **Wire**: `PUT /addresses/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddressesResponseUpdateAnAddress`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Addresses.UpdateAnAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"addresses404ErrorModel"` [404] `Addresses404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Addresses.UpdateAnAddressRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AddressesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressesRequest` | `addressesRequestSchema` | `src/models/addresses-request.ts` |
| `AddressesResponseUpdateAnAddress` | `addressesResponseUpdateAnAddressSchema` | `src/models/addresses-response-update-an-address.ts` |
| `Addresses404ErrorModel` | `addresses404ErrorModelSchema` | `src/models/addresses404-error-model.ts` |

