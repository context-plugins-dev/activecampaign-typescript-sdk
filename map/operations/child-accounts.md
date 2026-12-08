<!-- Generated file — do not edit; regenerated with the SDK. -->

# ChildAccounts — operations

Accessor: `client.childAccounts` · Source: `src/resources/child-accounts.ts` · 3 operations · Request and error types: namespace `ChildAccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getChildAccountsGetForSnapshots

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getChildAccountsGetForSnapshots(request?: ChildAccounts.GetChildAccountsGetForSnapshotsRequest, options?: RequestOptions): ApiPromise<ListAccountForSnapshotResponse, ChildAccounts.GetChildAccountsGetForSnapshotsError>`
- **Wire**: `GET /api/child-accounts/v1/snapshots`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccountForSnapshotResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccounts.GetChildAccountsGetForSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [503] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccounts.GetChildAccountsGetForSnapshotsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sortBy` | `query` | `sort_by` | `string` | no |
| `sortDirection` | `query` | `sort_direction` | `SortDirection` | no |
| `search` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortDirection` | `sortDirectionSchema` | `src/models/sort-direction.ts` |
| `ListAccountForSnapshotResponse` | `listAccountForSnapshotResponseSchema` | `src/models/list-account-for-snapshot-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getChildAccountsGetList

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getChildAccountsGetList(request?: ChildAccounts.GetChildAccountsGetListRequest, options?: RequestOptions): ApiPromise<ChildAccountListResponse, ChildAccounts.GetChildAccountsGetListError>`
- **Wire**: `GET /api/child-accounts/v1/`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ChildAccountListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccounts.GetChildAccountsGetListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccounts.GetChildAccountsGetListRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `search` | `query` | — | `string` | no | — |
| `id` | `query` | — | `number` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `20` |
| `isArchived` | `query` | `is_archived` | `boolean` | no | — |
| `sortBy` | `query` | `sort_by` | `SortBy` | no | `SortBy.UpdatedAt` |
| `sortDirection` | `query` | `sort_direction` | `SortDirection` | no | `SortDirection.Desc` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortDirection` | `sortDirectionSchema` | `src/models/sort-direction.ts` |
| `ChildAccountListResponse` | `childAccountListResponseSchema` | `src/models/child-account-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### postChildAccountsCreate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postChildAccountsCreate(request: ChildAccounts.PostChildAccountsCreateRequest, options?: RequestOptions): ApiPromise<undefined, ChildAccounts.PostChildAccountsCreateError>`
- **Wire**: `POST /api/child-accounts/v1/`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccounts.PostChildAccountsCreateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccounts.PostChildAccountsCreateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateAccountRequest` | `createAccountRequestSchema` | `src/models/create-account-request.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

