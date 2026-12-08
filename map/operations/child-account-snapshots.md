<!-- Generated file — do not edit; regenerated with the SDK. -->

# ChildAccountSnapshots — operations

Accessor: `client.childAccountSnapshots` · Source: `src/resources/child-account-snapshots.ts` · 4 operations · Request and error types: namespace `ChildAccountSnapshots`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteChildAccountSnapshotsDeleteSnapshot

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteChildAccountSnapshotsDeleteSnapshot(request: ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError>`
- **Wire**: `DELETE /api/child-account-snapshots/v1/{snapshotId}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `snapshotId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getChildAccountSnapshotsGetList

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getChildAccountSnapshotsGetList(request?: ChildAccountSnapshots.GetChildAccountSnapshotsGetListRequest, options?: RequestOptions): ApiPromise<AccountCloningStatusListResponse, ChildAccountSnapshots.GetChildAccountSnapshotsGetListError>`
- **Wire**: `GET /api/child-account-snapshots/v1/status`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccountCloningStatusListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccountSnapshots.GetChildAccountSnapshotsGetListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccountSnapshots.GetChildAccountSnapshotsGetListRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `status` | `query` | — | `string` | no | — |
| `page` | `query` | — | `number` | no | `1` |
| `perPage` | `query` | `per_page` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountCloningStatusListResponse` | `accountCloningStatusListResponseSchema` | `src/models/account-cloning-status-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getChildAccountSnapshotsListSnapshotByReseller

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getChildAccountSnapshotsListSnapshotByReseller(request?: ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerRequest, options?: RequestOptions): ApiPromise<Am2GetSnapshotsResponse, ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError>`
- **Wire**: `GET /api/child-account-snapshots/v1/`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Am2GetSnapshotsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `nextCursor` | `query` | `next_cursor` | `string` | no | — |
| `limit` | `query` | — | `number` | no | `25` |
| `name` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Am2GetSnapshotsResponse` | `am2GetSnapshotsResponseSchema` | `src/models/am2-get-snapshots-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### postChildAccountSnapshotsCreateSnapshot

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postChildAccountSnapshotsCreateSnapshot(request: ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError>`
- **Wire**: `POST /api/child-account-snapshots/v1/`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Am2CreateSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Am2CreateSnapshotRequest` | `am2CreateSnapshotRequestSchema` | `src/models/am2-create-snapshot-request.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

