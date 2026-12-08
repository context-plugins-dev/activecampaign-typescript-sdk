<!-- Generated file — do not edit; regenerated with the SDK. -->

# Users — operations

Accessor: `client.users` · Source: `src/resources/users.ts` · 8 operations · Request and error types: namespace `Users`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUser

- **Signature**: `createUser(request?: Users.CreateUserRequest, options?: RequestOptions): ApiPromise<UsersResponse, Users.CreateUserError>`
- **Wire**: `POST /users`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UsersResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.CreateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.CreateUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UsersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersRequest` | `usersRequestSchema` | `src/models/users-request.ts` |
| `UsersResponse` | `usersResponseSchema` | `src/models/users-response.ts` |

### deleteUser

- **Signature**: `deleteUser(request: Users.DeleteUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.DeleteUserError>`
- **Wire**: `DELETE /users/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.DeleteUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### getUser

- **Signature**: `getUser(request: Users.GetUserRequest, options?: RequestOptions): ApiPromise<UsersResponseGetUser, Users.GetUserError>`
- **Wire**: `GET /users/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsersResponseGetUser`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.GetUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.GetUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersResponseGetUser` | `usersResponseGetUserSchema` | `src/models/users-response-get-user.ts` |

### getUserEmail

- **Signature**: `getUserEmail(request: Users.GetUserEmailRequest, options?: RequestOptions): ApiPromise<UsersEmailResponse, Users.GetUserEmailError>`
- **Wire**: `GET /users/email/{email}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsersEmailResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.GetUserEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.GetUserEmailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `email` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersEmailResponse` | `usersEmailResponseSchema` | `src/models/users-email-response.ts` |

### getUserLoggedin

- **Signature**: `getUserLoggedin(options?: RequestOptions): ApiPromise<UsersMeResponse, Users.GetUserLoggedinError>`
- **Wire**: `GET /users/me`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsersMeResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.GetUserLoggedinError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersMeResponse` | `usersMeResponseSchema` | `src/models/users-me-response.ts` |

### getUserUsername

- **Signature**: `getUserUsername(request: Users.GetUserUsernameRequest, options?: RequestOptions): ApiPromise<UsersUsernameResponse, Users.GetUserUsernameError>`
- **Wire**: `GET /users/username/{username}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsersUsernameResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.GetUserUsernameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.GetUserUsernameRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `username` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersUsernameResponse` | `usersUsernameResponseSchema` | `src/models/users-username-response.ts` |

### listAllUsers

- **Signature**: `listAllUsers(options?: RequestOptions): ApiPromise<UsersResponseListAllUsers, Users.ListAllUsersError>`
- **Wire**: `GET /users`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UsersResponseListAllUsers`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.ListAllUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersResponseListAllUsers` | `usersResponseListAllUsersSchema` | `src/models/users-response-list-all-users.ts` |

### updateUser

- **Signature**: `updateUser(request: Users.UpdateUserRequest, options?: RequestOptions): ApiPromise<UsersResponseUpdateUser, Users.UpdateUserError>`
- **Wire**: `PUT /users/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UsersResponseUpdateUser`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Users.UpdateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UpdateUserRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `UsersRequestUpdateUser` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersRequestUpdateUser` | `usersRequestUpdateUserSchema` | `src/models/users-request-update-user.ts` |
| `UsersResponseUpdateUser` | `usersResponseUpdateUserSchema` | `src/models/users-response-update-user.ts` |

