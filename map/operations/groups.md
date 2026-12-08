<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groups — operations

Accessor: `client.groups` · Source: `src/resources/groups.ts` · 12 operations · Request and error types: namespace `Groups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addCustomFieldToFieldGroup

- **Signature**: `addCustomFieldToFieldGroup(request?: Groups.AddCustomFieldToFieldGroupRequest, options?: RequestOptions): ApiPromise<GroupMembersResponse, Groups.AddCustomFieldToFieldGroupError>`
- **Wire**: `POST /groupMembers`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupMembersResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.AddCustomFieldToFieldGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groupMembers403ErrorModel"` [403] `GroupMembers403ErrorModel` · `"groupMembers404ErrorModel"` [404] `GroupMembers404ErrorModel` · `"groupMembers422ErrorModel"` [422] `GroupMembers422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.AddCustomFieldToFieldGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupMembersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembersRequest` | `groupMembersRequestSchema` | `src/models/group-members-request.ts` |
| `GroupMembersResponse` | `groupMembersResponseSchema` | `src/models/group-members-response.ts` |
| `GroupMembers403ErrorModel` | `groupMembers403ErrorModelSchema` | `src/models/group-members403-error-model.ts` |
| `GroupMembers404ErrorModel` | `groupMembers404ErrorModelSchema` | `src/models/group-members404-error-model.ts` |
| `GroupMembers422ErrorModel` | `groupMembers422ErrorModelSchema` | `src/models/group-members422-error-model.ts` |

### createACustomFieldGroup

- **Signature**: `createACustomFieldGroup(request?: Groups.CreateACustomFieldGroupRequest, options?: RequestOptions): ApiPromise<GroupDefinitionsResponse, Groups.CreateACustomFieldGroupError>`
- **Wire**: `POST /groupDefinitions`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupDefinitionsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.CreateACustomFieldGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.CreateACustomFieldGroupRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupDefinitionLabel` | `query` | `groupDefinition.label` | `string` | no |
| `groupDefinitionOrdernum` | `query` | `groupDefinition.ordernum` | `number` | no |
| `groupDefinitionGroupType` | `query` | `groupDefinition.groupType` | `number` | no |
| `body` | `body` | — | `GroupDefinitionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupDefinitionsRequest` | `groupDefinitionsRequestSchema` | `src/models/group-definitions-request.ts` |
| `GroupDefinitionsResponse` | `groupDefinitionsResponseSchema` | `src/models/group-definitions-response.ts` |

### createANewGroup

- **Signature**: `createANewGroup(request?: Groups.CreateANewGroupRequest, options?: RequestOptions): ApiPromise<GroupsResponse, ApiError>`
- **Wire**: `POST /groups`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Groups.CreateANewGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsRequest` | `groupsRequestSchema` | `src/models/groups-request.ts` |
| `GroupsResponse` | `groupsResponseSchema` | `src/models/groups-response.ts` |

### deleteAGroup1

- **Signature**: `deleteAGroup1(request: Groups.DeleteAGroup1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.DeleteAGroup1Error>`
- **Wire**: `DELETE /groups/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.DeleteAGroup1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DeleteAGroup1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### deleteCustomFieldFieldGroup

- **Signature**: `deleteCustomFieldFieldGroup(request: Groups.DeleteCustomFieldFieldGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.DeleteCustomFieldFieldGroupError>`
- **Wire**: `DELETE /groupMembers/{groupID}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON unknown. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.DeleteCustomFieldFieldGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groupMembers404ErrorWithErrorsModel"` [404] `GroupMembers404ErrorWithErrorsModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DeleteCustomFieldFieldGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `groupID` | `string` | yes |
| `body` | `body` | — | `unknown` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembers404ErrorWithErrorsModel` | `groupMembers404ErrorWithErrorsModelSchema` | `src/models/group-members404-error-with-errors-model.ts` |

### getAllCustomFieldGroups

- **Signature**: `getAllCustomFieldGroups(options?: RequestOptions): ApiPromise<GroupMembersResponseGetAllCustomFieldGroups, Groups.GetAllCustomFieldGroupsError>`
- **Wire**: `GET /groupMembers`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupMembersResponseGetAllCustomFieldGroups`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.GetAllCustomFieldGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembersResponseGetAllCustomFieldGroups` | `groupMembersResponseGetAllCustomFieldGroupsSchema` | `src/models/group-members-response-get-all-custom-field-groups.ts` |

### getCustomFieldToFieldGroup

- **Signature**: `getCustomFieldToFieldGroup(request: Groups.GetCustomFieldToFieldGroupRequest, options?: RequestOptions): ApiPromise<GroupMembersResponseGetCustomFieldToFieldGroup, Groups.GetCustomFieldToFieldGroupError>`
- **Wire**: `GET /groupMembers/{groupID}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupMembersResponseGetCustomFieldToFieldGroup`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.GetCustomFieldToFieldGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groupMembers404ErrorWithErrorsModel"` [404] `GroupMembers404ErrorWithErrorsModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GetCustomFieldToFieldGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | `groupID` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembersResponseGetCustomFieldToFieldGroup` | `groupMembersResponseGetCustomFieldToFieldGroupSchema` | `src/models/group-members-response-get-custom-field-to-field-group.ts` |
| `GroupMembers404ErrorWithErrorsModel` | `groupMembers404ErrorWithErrorsModelSchema` | `src/models/group-members404-error-with-errors-model.ts` |

### listAllGroupLimits

- **Signature**: `listAllGroupLimits(options?: RequestOptions): ApiPromise<GroupLimitsResponse, ApiError>`
- **Wire**: `GET /groupLimits`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupLimitsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupLimitsResponse` | `groupLimitsResponseSchema` | `src/models/group-limits-response.ts` |

### listAllGroups

- **Signature**: `listAllGroups(options?: RequestOptions): ApiPromise<GroupsResponseListAllGroups, ApiError>`
- **Wire**: `GET /groups`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupsResponseListAllGroups`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsResponseListAllGroups` | `groupsResponseListAllGroupsSchema` | `src/models/groups-response-list-all-groups.ts` |

### retrieveAGroup

- **Signature**: `retrieveAGroup(request: Groups.RetrieveAGroupRequest, options?: RequestOptions): ApiPromise<GroupsResponseRetrieveAGroup, Groups.RetrieveAGroupError>`
- **Wire**: `GET /groups/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupsResponseRetrieveAGroup`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.RetrieveAGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groups403ErrorModel"` [403] `Groups403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.RetrieveAGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsResponseRetrieveAGroup` | `groupsResponseRetrieveAGroupSchema` | `src/models/groups-response-retrieve-agroup.ts` |
| `Groups403ErrorModel` | `groups403ErrorModelSchema` | `src/models/groups403-error-model.ts` |

### updateAGroup

- **Signature**: `updateAGroup(request: Groups.UpdateAGroupRequest, options?: RequestOptions): ApiPromise<GroupsResponse, Groups.UpdateAGroupError>`
- **Wire**: `PUT /groups/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.UpdateAGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groups403ErrorModel"` [403] `Groups403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.UpdateAGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `GroupsRequestUpdateAGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsRequestUpdateAGroup` | `groupsRequestUpdateAGroupSchema` | `src/models/groups-request-update-agroup.ts` |
| `GroupsResponse` | `groupsResponseSchema` | `src/models/groups-response.ts` |
| `Groups403ErrorModel` | `groups403ErrorModelSchema` | `src/models/groups403-error-model.ts` |

### updateCustomFieldFieldGroup

- **Signature**: `updateCustomFieldFieldGroup(request: Groups.UpdateCustomFieldFieldGroupRequest, options?: RequestOptions): ApiPromise<GroupMembersResponse, Groups.UpdateCustomFieldFieldGroupError>`
- **Wire**: `PUT /groupMembers/{groupId}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupMembersResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Groups.UpdateCustomFieldFieldGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"groupMembers403ErrorModel"` [403] `GroupMembers403ErrorModel` · `"groupMembers404ErrorModel"` [404] `GroupMembers404ErrorModel` · `"groupMembers422ErrorModel"` [422] `GroupMembers422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.UpdateCustomFieldFieldGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `body` | `body` | `GroupMembersRequestUpdateCustomFieldFieldGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembersRequestUpdateCustomFieldFieldGroup` | `groupMembersRequestUpdateCustomFieldFieldGroupSchema` | `src/models/group-members-request-update-custom-field-field-group.ts` |
| `GroupMembersResponse` | `groupMembersResponseSchema` | `src/models/group-members-response.ts` |
| `GroupMembers403ErrorModel` | `groupMembers403ErrorModelSchema` | `src/models/group-members403-error-model.ts` |
| `GroupMembers404ErrorModel` | `groupMembers404ErrorModelSchema` | `src/models/group-members404-error-model.ts` |
| `GroupMembers422ErrorModel` | `groupMembers422ErrorModelSchema` | `src/models/group-members422-error-model.ts` |

