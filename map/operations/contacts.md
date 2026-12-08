<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contacts — operations

Accessor: `client.contacts` · Source: `src/resources/contacts.ts` · 36 operations · Request and error types: namespace `Contacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createANewContact

- **Signature**: `createANewContact(request?: Contacts.CreateANewContactRequest, options?: RequestOptions): ApiPromise<ContactsResponse, Contacts.CreateANewContactError>`
- **Wire**: `POST /contacts`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.CreateANewContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contacts404ErrorModel"` [404] `Contacts404ErrorModel` · `"contacts422ErrorCreateANewContact"` [422] `Contacts422ErrorCreateANewContact` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateANewContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsRequest` | `contactsRequestSchema` | `src/models/contacts-request.ts` |
| `ContactsResponse` | `contactsResponseSchema` | `src/models/contacts-response.ts` |
| `Contacts404ErrorModel` | `contacts404ErrorModelSchema` | `src/models/contacts404-error-model.ts` |
| `Contacts422ErrorCreateANewContact` | `contacts422ErrorCreateANewContactSchema` | `src/models/contacts422-error-create-anew-contact.ts` |

### createASecondaryContact

- **Signature**: `createASecondaryContact(request?: Contacts.CreateASecondaryContactRequest, options?: RequestOptions): ApiPromise<ContactDealsResponse, Contacts.CreateASecondaryContactError>`
- **Wire**: `POST /contactDeals`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactDealsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.CreateASecondaryContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactDeals422ErrorModel"` [422] `ContactDeals422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateASecondaryContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactDealsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDealsRequest` | `contactDealsRequestSchema` | `src/models/contact-deals-request.ts` |
| `ContactDealsResponse` | `contactDealsResponseSchema` | `src/models/contact-deals-response.ts` |
| `ContactDeals422ErrorModel` | `contactDeals422ErrorModelSchema` | `src/models/contact-deals422-error-model.ts` |

### createContactTag

- **Signature**: `createContactTag(request?: Contacts.CreateContactTagRequest, options?: RequestOptions): ApiPromise<ContactTagsResponse, Contacts.CreateContactTagError>`
- **Wire**: `POST /contactTags`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactTagsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.CreateContactTagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactTags404ErrorCreateContactTag"` [404] `ContactTags404ErrorCreateContactTag` · `"contactTags422ErrorCreateContactTag"` [422] `ContactTags422ErrorCreateContactTag` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateContactTagRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactTagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTagsRequest` | `contactTagsRequestSchema` | `src/models/contact-tags-request.ts` |
| `ContactTagsResponse` | `contactTagsResponseSchema` | `src/models/contact-tags-response.ts` |
| `ContactTags404ErrorCreateContactTag` | `contactTags404ErrorCreateContactTagSchema` | `src/models/contact-tags404-error-create-contact-tag.ts` |
| `ContactTags422ErrorCreateContactTag` | `contactTags422ErrorCreateContactTagSchema` | `src/models/contact-tags422-error-create-contact-tag.ts` |

### createNewContactautomation

- **Signature**: `createNewContactautomation(request?: Contacts.CreateNewContactautomationRequest, options?: RequestOptions): ApiPromise<ContactAutomationsResponse, Contacts.CreateNewContactautomationError>`
- **Wire**: `POST /contactAutomations`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactAutomationsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.CreateNewContactautomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactAutomations403ErrorModel"` [403] `ContactAutomations403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.CreateNewContactautomationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactAutomationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAutomationsRequest` | `contactAutomationsRequestSchema` | `src/models/contact-automations-request.ts` |
| `ContactAutomationsResponse` | `contactAutomationsResponseSchema` | `src/models/contact-automations-response.ts` |
| `ContactAutomations403ErrorModel` | `contactAutomations403ErrorModelSchema` | `src/models/contact-automations403-error-model.ts` |

### deleteAContactautomation

- **Signature**: `deleteAContactautomation(request: Contacts.DeleteAContactautomationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.DeleteAContactautomationError>`
- **Wire**: `DELETE /contactAutomations/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.DeleteAContactautomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactAutomations403ErrorModel"` [403] `ContactAutomations403ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DeleteAContactautomationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAutomations403ErrorModel` | `contactAutomations403ErrorModelSchema` | `src/models/contact-automations403-error-model.ts` |

### deleteASecondaryContact

- **Signature**: `deleteASecondaryContact(request: Contacts.DeleteASecondaryContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.DeleteASecondaryContactError>`
- **Wire**: `DELETE /contactDeals/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.DeleteASecondaryContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactDeals404ErrorModel"` [404] `ContactDeals404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DeleteASecondaryContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDeals404ErrorModel` | `contactDeals404ErrorModelSchema` | `src/models/contact-deals404-error-model.ts` |

### deleteContact

- **Signature**: `deleteContact(request: Contacts.DeleteContactRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.DeleteContactError>`
- **Wire**: `DELETE /contacts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.DeleteContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contacts404ErrorModel"` [404] `Contacts404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.DeleteContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Contacts404ErrorModel` | `contacts404ErrorModelSchema` | `src/models/contacts404-error-model.ts` |

### getContact

- **Signature**: `getContact(request: Contacts.GetContactRequest, options?: RequestOptions): ApiPromise<ContactsResponseGetContact, Contacts.GetContactError>`
- **Wire**: `GET /contacts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsResponseGetContact`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.GetContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contacts404ErrorModel"` [404] `Contacts404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.GetContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsResponseGetContact` | `contactsResponseGetContactSchema` | `src/models/contacts-response-get-contact.ts` |
| `Contacts404ErrorModel` | `contacts404ErrorModelSchema` | `src/models/contacts404-error-model.ts` |

### getContactsTrackingLogsevents

- **Signature**: `getContactsTrackingLogsevents(request: Contacts.GetContactsTrackingLogseventsRequest, options?: RequestOptions): ApiPromise<ContactsTrackingLogsResponseGetContactsTrackingLogsevents, ApiError>`
- **Wire**: `GET /contacts/{contactId}/trackingLogs`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsTrackingLogsResponseGetContactsTrackingLogsevents`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Contacts.GetContactsTrackingLogseventsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsTrackingLogsResponseGetContactsTrackingLogsevents` | `contactsTrackingLogsResponseGetContactsTrackingLogseventsSchema` | `src/models/contacts-tracking-logs-response-get-contacts-tracking-logsevents.ts` |

### listAllContactAutomations

- **Signature**: `listAllContactAutomations(options?: RequestOptions): ApiPromise<ContactAutomationsResponseListAllContactAutomations, ApiError>`
- **Wire**: `GET /contactAutomations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactAutomationsResponseListAllContactAutomations`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAutomationsResponseListAllContactAutomations` | `contactAutomationsResponseListAllContactAutomationsSchema` | `src/models/contact-automations-response-list-all-contact-automations.ts` |

### listAllContactautomationsForContact

- **Signature**: `listAllContactautomationsForContact(request: Contacts.ListAllContactautomationsForContactRequest, options?: RequestOptions): ApiPromise<ContactsContactAutomationsResponse, Contacts.ListAllContactautomationsForContactError>`
- **Wire**: `GET /contacts/{id}/contactAutomations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactAutomationsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.ListAllContactautomationsForContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactAutomations404ErrorListAllContactautomationsForContact"` [404] `ContactsContactAutomations404ErrorListAllContactautomationsForContact` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ListAllContactautomationsForContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactAutomationsResponse` | `contactsContactAutomationsResponseSchema` | `src/models/contacts-contact-automations-response.ts` |
| `ContactsContactAutomations404ErrorListAllContactautomationsForContact` | `contactsContactAutomations404ErrorListAllContactautomationsForContactSchema` | `src/models/contacts-contact-automations404-error-list-all-contactautomations-for-contact.ts` |

### listAllContacts

- **Signature**: `listAllContacts(request?: Contacts.ListAllContactsRequest, options?: RequestOptions): ApiPromise<ContactsResponseListAllContactsOneOf, Contacts.ListAllContactsError>`
- **Wire**: `GET /contacts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsResponseListAllContactsOneOf`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.ListAllContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ListAllContactsRequest` (30):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `ids` | `query` | — | `string` | no | — |
| `email` | `query` | — | `string` | no | — |
| `emailLike` | `query` | `email_like` | `string` | no | — |
| `exclude` | `query` | — | `number` | no | — |
| `formid` | `query` | — | `number` | no | — |
| `idGreater` | `query` | `id_greater` | `number` | no | — |
| `idLess` | `query` | `id_less` | `number` | no | — |
| `listid` | `query` | — | `string` | no | — |
| `phone` | `query` | — | `string` | no | — |
| `organization` | `query` | — | `number` | no | — |
| `search` | `query` | — | `string` | no | `"null"` |
| `segmentid` | `query` | — | `string` | no | — |
| `seriesid` | `query` | — | `number` | no | — |
| `status` | `query` | — | `number` | no | `-1` |
| `tagid` | `query` | — | `number` | no | — |
| `filtersCreatedBefore` | `query` | `filters[created_before]` | `string` (date) | no | — |
| `filtersCreatedAfter` | `query` | `filters[created_after]` | `string` (date) | no | — |
| `filtersUpdatedBefore` | `query` | `filters[updated_before]` | `string` (date) | no | — |
| `filtersUpdatedAfter` | `query` | `filters[updated_after]` | `string` (date) | no | — |
| `waitid` | `query` | — | `number` | no | — |
| `ordersId` | `query` | `orders[id]` | `OrdersId` | no | — |
| `ordersCdate` | `query` | `orders[cdate]` | `OrdersCdate` | no | — |
| `ordersEmail` | `query` | `orders[email]` | `OrdersEmail` | no | — |
| `ordersFirstName` | `query` | `orders[first_name]` | `OrdersFirstName` | no | — |
| `ordersLastName` | `query` | `orders[last_name]` | `OrdersLastName` | no | — |
| `ordersName` | `query` | `orders[name]` | `OrdersName` | no | — |
| `ordersScore` | `query` | `orders[score]` | `OrdersScore` | no | — |
| `inGroupLists` | `query` | `in_group_lists` | `string` | no | — |
| `forceQuery` | `query` | — | `ForceQuery` | no | `ForceQuery._0` |
| `sortId` | `query` | — | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrdersId` | `ordersIdSchema` | `src/models/orders-id.ts` |
| `OrdersCdate` | `ordersCdateSchema` | `src/models/orders-cdate.ts` |
| `OrdersEmail` | `ordersEmailSchema` | `src/models/orders-email.ts` |
| `OrdersFirstName` | `ordersFirstNameSchema` | `src/models/orders-first-name.ts` |
| `OrdersLastName` | `ordersLastNameSchema` | `src/models/orders-last-name.ts` |
| `OrdersName` | `ordersNameSchema` | `src/models/orders-name.ts` |
| `OrdersScore` | `ordersScoreSchema` | `src/models/orders-score.ts` |
| `ForceQuery` | `forceQuerySchema` | `src/models/force-query.ts` |
| `ContactsResponseListAllContactsOneOf` | `contactsResponseListAllContactsOneOfSchema` | `src/models/unions/contacts-response-list-all-contacts-one-of.ts` |

### listAllSecondaryContacts

- **Signature**: `listAllSecondaryContacts(options?: RequestOptions): ApiPromise<ContactDealsResponseListAllSecondaryContacts, Contacts.ListAllSecondaryContactsError>`
- **Wire**: `GET /contactDeals`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactDealsResponseListAllSecondaryContacts`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.ListAllSecondaryContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDealsResponseListAllSecondaryContacts` | `contactDealsResponseListAllSecondaryContactsSchema` | `src/models/contact-deals-response-list-all-secondary-contacts.ts` |

### removeAContactsTag

- **Signature**: `removeAContactsTag(request: Contacts.RemoveAContactsTagRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.RemoveAContactsTagError>`
- **Wire**: `DELETE /contactTags/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RemoveAContactsTagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactTags404ErrorRemoveAContactsTagModel"` [404] `ContactTags404ErrorRemoveAContactsTagModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RemoveAContactsTagRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactTags404ErrorRemoveAContactsTagModel` | `contactTags404ErrorRemoveAContactsTagModelSchema` | `src/models/contact-tags404-error-remove-acontacts-tag-model.ts` |

### retrieveAContactautomation

- **Signature**: `retrieveAContactautomation(request: Contacts.RetrieveAContactautomationRequest, options?: RequestOptions): ApiPromise<ContactAutomationsResponseRetrieveAContactautomation, Contacts.RetrieveAContactautomationError>`
- **Wire**: `GET /contactAutomations/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactAutomationsResponseRetrieveAContactautomation`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveAContactautomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactAutomations404ErrorRetrieveAContactautomation"` [404] `ContactAutomations404ErrorRetrieveAContactautomation` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveAContactautomationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactAutomationsResponseRetrieveAContactautomation` | `contactAutomationsResponseRetrieveAContactautomationSchema` | `src/models/contact-automations-response-retrieve-acontactautomation.ts` |
| `ContactAutomations404ErrorRetrieveAContactautomation` | `contactAutomations404ErrorRetrieveAContactautomationSchema` | `src/models/contact-automations404-error-retrieve-acontactautomation.ts` |

### retrieveAContactsScoreValue

- **Signature**: `retrieveAContactsScoreValue(request: Contacts.RetrieveAContactsScoreValueRequest, options?: RequestOptions): ApiPromise<ContactsScoreValuesResponse, Contacts.RetrieveAContactsScoreValueError>`
- **Wire**: `GET /contacts/{id}/scoreValues`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsScoreValuesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveAContactsScoreValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsScoreValues404ErrorRetrieveAContactsScoreValue"` [404] `ContactsScoreValues404ErrorRetrieveAContactsScoreValue` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveAContactsScoreValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsScoreValuesResponse` | `contactsScoreValuesResponseSchema` | `src/models/contacts-score-values-response.ts` |
| `ContactsScoreValues404ErrorRetrieveAContactsScoreValue` | `contactsScoreValues404ErrorRetrieveAContactsScoreValueSchema` | `src/models/contacts-score-values404-error-retrieve-acontacts-score-value.ts` |

### retrieveASecondaryContact

- **Signature**: `retrieveASecondaryContact(request: Contacts.RetrieveASecondaryContactRequest, options?: RequestOptions): ApiPromise<ContactDealsResponseRetrieveASecondaryContact, Contacts.RetrieveASecondaryContactError>`
- **Wire**: `GET /contactDeals/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactDealsResponseRetrieveASecondaryContact`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveASecondaryContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactDeals404ErrorModel"` [404] `ContactDeals404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveASecondaryContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDealsResponseRetrieveASecondaryContact` | `contactDealsResponseRetrieveASecondaryContactSchema` | `src/models/contact-deals-response-retrieve-asecondary-contact.ts` |
| `ContactDeals404ErrorModel` | `contactDeals404ErrorModelSchema` | `src/models/contact-deals404-error-model.ts` |

### retrieveContactAccountContacts

- **Signature**: `retrieveContactAccountContacts(request: Contacts.RetrieveContactAccountContactsRequest, options?: RequestOptions): ApiPromise<ContactsAccountContactsResponse, Contacts.RetrieveContactAccountContactsError>`
- **Wire**: `GET /contacts/{id}/accountContacts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsAccountContactsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactAccountContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsAccountContacts404ErrorRetrieveContactAccountContacts"` [404] `ContactsAccountContacts404ErrorRetrieveContactAccountContacts` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactAccountContactsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsAccountContactsResponse` | `contactsAccountContactsResponseSchema` | `src/models/contacts-account-contacts-response.ts` |
| `ContactsAccountContacts404ErrorRetrieveContactAccountContacts` | `contactsAccountContacts404ErrorRetrieveContactAccountContactsSchema` | `src/models/contacts-account-contacts404-error-retrieve-contact-account-contacts.ts` |

### retrieveContactAutomationEntryCounts

- **Signature**: `retrieveContactAutomationEntryCounts(request: Contacts.RetrieveContactAutomationEntryCountsRequest, options?: RequestOptions): ApiPromise<ContactsAutomationEntryCountsResponse, Contacts.RetrieveContactAutomationEntryCountsError>`
- **Wire**: `GET /contacts/{id}/automationEntryCounts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsAutomationEntryCountsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactAutomationEntryCountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts"` [404] `ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactAutomationEntryCountsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsAutomationEntryCountsResponse` | `contactsAutomationEntryCountsResponseSchema` | `src/models/contacts-automation-entry-counts-response.ts` |
| `ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts` | `contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCountsSchema` | `src/models/contacts-automation-entry-counts404-error-retrieve-contact-automation-entry-counts.ts` |

### retrieveContactBounceLogs

- **Signature**: `retrieveContactBounceLogs(request: Contacts.RetrieveContactBounceLogsRequest, options?: RequestOptions): ApiPromise<ContactsBounceLogsResponse, Contacts.RetrieveContactBounceLogsError>`
- **Wire**: `GET /contacts/{id}/bounceLogs`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsBounceLogsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactBounceLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsBounceLogs404ErrorRetrieveContactBounceLogs"` [404] `ContactsBounceLogs404ErrorRetrieveContactBounceLogs` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactBounceLogsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsBounceLogsResponse` | `contactsBounceLogsResponseSchema` | `src/models/contacts-bounce-logs-response.ts` |
| `ContactsBounceLogs404ErrorRetrieveContactBounceLogs` | `contactsBounceLogs404ErrorRetrieveContactBounceLogsSchema` | `src/models/contacts-bounce-logs404-error-retrieve-contact-bounce-logs.ts` |

### retrieveContactData

- **Signature**: `retrieveContactData(request: Contacts.RetrieveContactDataRequest, options?: RequestOptions): ApiPromise<ContactsContactDataResponse, Contacts.RetrieveContactDataError>`
- **Wire**: `GET /contacts/{id}/contactData`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactDataResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactData404ErrorRetrieveContactData"` [404] `ContactsContactData404ErrorRetrieveContactData` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactDataRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactDataResponse` | `contactsContactDataResponseSchema` | `src/models/contacts-contact-data-response.ts` |
| `ContactsContactData404ErrorRetrieveContactData` | `contactsContactData404ErrorRetrieveContactDataSchema` | `src/models/contacts-contact-data404-error-retrieve-contact-data.ts` |

### retrieveContactDeals

- **Signature**: `retrieveContactDeals(request: Contacts.RetrieveContactDealsRequest, options?: RequestOptions): ApiPromise<ContactsDealsResponse, Contacts.RetrieveContactDealsError>`
- **Wire**: `GET /contacts/{id}/deals`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsDealsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactDealsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsDeals404ErrorRetrieveContactDeals"` [404] `ContactsDeals404ErrorRetrieveContactDeals` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactDealsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsDealsResponse` | `contactsDealsResponseSchema` | `src/models/contacts-deals-response.ts` |
| `ContactsDeals404ErrorRetrieveContactDeals` | `contactsDeals404ErrorRetrieveContactDealsSchema` | `src/models/contacts-deals404-error-retrieve-contact-deals.ts` |

### retrieveContactDealsList

- **Signature**: `retrieveContactDealsList(request: Contacts.RetrieveContactDealsListRequest, options?: RequestOptions): ApiPromise<ContactsContactDealsResponse, Contacts.RetrieveContactDealsListError>`
- **Wire**: `GET /contacts/{id}/contactDeals`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactDealsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactDealsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactDeals404ErrorRetrieveContactDealsList"` [404] `ContactsContactDeals404ErrorRetrieveContactDealsList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactDealsListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactDealsResponse` | `contactsContactDealsResponseSchema` | `src/models/contacts-contact-deals-response.ts` |
| `ContactsContactDeals404ErrorRetrieveContactDealsList` | `contactsContactDeals404ErrorRetrieveContactDealsListSchema` | `src/models/contacts-contact-deals404-error-retrieve-contact-deals-list.ts` |

### retrieveContactFieldValues

- **Signature**: `retrieveContactFieldValues(request: Contacts.RetrieveContactFieldValuesRequest, options?: RequestOptions): ApiPromise<ContactsFieldValuesResponse, Contacts.RetrieveContactFieldValuesError>`
- **Wire**: `GET /contacts/{id}/fieldValues`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsFieldValuesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactFieldValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsFieldValues404ErrorRetrieveContactFieldValues"` [404] `ContactsFieldValues404ErrorRetrieveContactFieldValues` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactFieldValuesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsFieldValuesResponse` | `contactsFieldValuesResponseSchema` | `src/models/contacts-field-values-response.ts` |
| `ContactsFieldValues404ErrorRetrieveContactFieldValues` | `contactsFieldValues404ErrorRetrieveContactFieldValuesSchema` | `src/models/contacts-field-values404-error-retrieve-contact-field-values.ts` |

### retrieveContactGeoIps

- **Signature**: `retrieveContactGeoIps(request: Contacts.RetrieveContactGeoIpsRequest, options?: RequestOptions): ApiPromise<ContactsGeoIpsResponse, Contacts.RetrieveContactGeoIpsError>`
- **Wire**: `GET /contacts/{id}/geoIps`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsGeoIpsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactGeoIpsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsGeoIps404ErrorRetrieveContactGeoIps"` [404] `ContactsGeoIps404ErrorRetrieveContactGeoIps` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactGeoIpsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsGeoIpsResponse` | `contactsGeoIpsResponseSchema` | `src/models/contacts-geo-ips-response.ts` |
| `ContactsGeoIps404ErrorRetrieveContactGeoIps` | `contactsGeoIps404ErrorRetrieveContactGeoIpsSchema` | `src/models/contacts-geo-ips404-error-retrieve-contact-geo-ips.ts` |

### retrieveContactGoals

- **Signature**: `retrieveContactGoals(request: Contacts.RetrieveContactGoalsRequest, options?: RequestOptions): ApiPromise<ContactsContactGoalsResponse, Contacts.RetrieveContactGoalsError>`
- **Wire**: `GET /contacts/{id}/contactGoals`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactGoalsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactGoalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactGoals404ErrorRetrieveContactGoals"` [404] `ContactsContactGoals404ErrorRetrieveContactGoals` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactGoalsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactGoalsResponse` | `contactsContactGoalsResponseSchema` | `src/models/contacts-contact-goals-response.ts` |
| `ContactsContactGoals404ErrorRetrieveContactGoals` | `contactsContactGoals404ErrorRetrieveContactGoalsSchema` | `src/models/contacts-contact-goals404-error-retrieve-contact-goals.ts` |

### retrieveContactListMemberships

- **Signature**: `retrieveContactListMemberships(request: Contacts.RetrieveContactListMembershipsRequest, options?: RequestOptions): ApiPromise<ContactsContactListsResponse, Contacts.RetrieveContactListMembershipsError>`
- **Wire**: `GET /contacts/{id}/contactLists`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactListsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactListMembershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactLists404ErrorRetrieveContactListMemberships"` [404] `ContactsContactLists404ErrorRetrieveContactListMemberships` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactListMembershipsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactListsResponse` | `contactsContactListsResponseSchema` | `src/models/contacts-contact-lists-response.ts` |
| `ContactsContactLists404ErrorRetrieveContactListMemberships` | `contactsContactLists404ErrorRetrieveContactListMembershipsSchema` | `src/models/contacts-contact-lists404-error-retrieve-contact-list-memberships.ts` |

### retrieveContactLogs

- **Signature**: `retrieveContactLogs(request: Contacts.RetrieveContactLogsRequest, options?: RequestOptions): ApiPromise<ContactsContactLogsResponse, Contacts.RetrieveContactLogsError>`
- **Wire**: `GET /contacts/{id}/contactLogs`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsContactLogsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsContactLogs404ErrorRetrieveContactLogs"` [404] `ContactsContactLogs404ErrorRetrieveContactLogs` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactLogsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsContactLogsResponse` | `contactsContactLogsResponseSchema` | `src/models/contacts-contact-logs-response.ts` |
| `ContactsContactLogs404ErrorRetrieveContactLogs` | `contactsContactLogs404ErrorRetrieveContactLogsSchema` | `src/models/contacts-contact-logs404-error-retrieve-contact-logs.ts` |

### retrieveContactNotes

- **Signature**: `retrieveContactNotes(request: Contacts.RetrieveContactNotesRequest, options?: RequestOptions): ApiPromise<ContactsNotesResponse, Contacts.RetrieveContactNotesError>`
- **Wire**: `GET /contacts/{id}/notes`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsNotesResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactNotesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsNotes404ErrorRetrieveContactNotes"` [404] `ContactsNotes404ErrorRetrieveContactNotes` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactNotesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsNotesResponse` | `contactsNotesResponseSchema` | `src/models/contacts-notes-response.ts` |
| `ContactsNotes404ErrorRetrieveContactNotes` | `contactsNotes404ErrorRetrieveContactNotesSchema` | `src/models/contacts-notes404-error-retrieve-contact-notes.ts` |

### retrieveContactOrganization

- **Signature**: `retrieveContactOrganization(request: Contacts.RetrieveContactOrganizationRequest, options?: RequestOptions): ApiPromise<ContactsOrganizationResponse, Contacts.RetrieveContactOrganizationError>`
- **Wire**: `GET /contacts/{id}/organization`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsOrganizationResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsOrganization404ErrorRetrieveContactOrganization"` [404] `ContactsOrganization404ErrorRetrieveContactOrganization` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactOrganizationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsOrganizationResponse` | `contactsOrganizationResponseSchema` | `src/models/contacts-organization-response.ts` |
| `ContactsOrganization404ErrorRetrieveContactOrganization` | `contactsOrganization404ErrorRetrieveContactOrganizationSchema` | `src/models/contacts-organization404-error-retrieve-contact-organization.ts` |

### retrieveContactPlusAppend

- **Signature**: `retrieveContactPlusAppend(request: Contacts.RetrieveContactPlusAppendRequest, options?: RequestOptions): ApiPromise<ContactsPlusAppendResponse, Contacts.RetrieveContactPlusAppendError>`
- **Wire**: `GET /contacts/{id}/plusAppend`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsPlusAppendResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactPlusAppendError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsPlusAppend404ErrorRetrieveContactPlusAppend"` [404] `ContactsPlusAppend404ErrorRetrieveContactPlusAppend` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactPlusAppendRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsPlusAppendResponse` | `contactsPlusAppendResponseSchema` | `src/models/contacts-plus-append-response.ts` |
| `ContactsPlusAppend404ErrorRetrieveContactPlusAppend` | `contactsPlusAppend404ErrorRetrieveContactPlusAppendSchema` | `src/models/contacts-plus-append404-error-retrieve-contact-plus-append.ts` |

### retrieveContactTrackingLogs

- **Signature**: `retrieveContactTrackingLogs(request: Contacts.RetrieveContactTrackingLogsRequest, options?: RequestOptions): ApiPromise<ContactsTrackingLogsResponse, Contacts.RetrieveContactTrackingLogsError>`
- **Wire**: `GET /contacts/{id}/trackingLogs`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContactsTrackingLogsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.RetrieveContactTrackingLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactsTrackingLogs404ErrorRetrieveContactTrackingLogs"` [404] `ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.RetrieveContactTrackingLogsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsTrackingLogsResponse` | `contactsTrackingLogsResponseSchema` | `src/models/contacts-tracking-logs-response.ts` |
| `ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs` | `contactsTrackingLogs404ErrorRetrieveContactTrackingLogsSchema` | `src/models/contacts-tracking-logs404-error-retrieve-contact-tracking-logs.ts` |

### syncAContactsData

- **Signature**: `syncAContactsData(request?: Contacts.SyncAContactsDataRequest, options?: RequestOptions): ApiPromise<ContactSyncResponse, Contacts.SyncAContactsDataError>`
- **Wire**: `POST /contact/sync`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactSyncResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.SyncAContactsDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.SyncAContactsDataRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactSyncRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactSyncRequest` | `contactSyncRequestSchema` | `src/models/contact-sync-request.ts` |
| `ContactSyncResponse` | `contactSyncResponseSchema` | `src/models/contact-sync-response.ts` |

### updateAContactNew

- **Signature**: `updateAContactNew(request: Contacts.UpdateAContactNewRequest, options?: RequestOptions): ApiPromise<ContactsResponseUpdateAContactNew, Contacts.UpdateAContactNewError>`
- **Wire**: `PUT /contacts/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactsResponseUpdateAContactNew`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.UpdateAContactNewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contacts404ErrorModel"` [404] `Contacts404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateAContactNewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `ContactsRequestUpdateAContactNew` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactsRequestUpdateAContactNew` | `contactsRequestUpdateAContactNewSchema` | `src/models/contacts-request-update-acontact-new.ts` |
| `ContactsResponseUpdateAContactNew` | `contactsResponseUpdateAContactNewSchema` | `src/models/contacts-response-update-acontact-new.ts` |
| `Contacts404ErrorModel` | `contacts404ErrorModelSchema` | `src/models/contacts404-error-model.ts` |

### updateASecondaryContact

- **Signature**: `updateASecondaryContact(request: Contacts.UpdateASecondaryContactRequest, options?: RequestOptions): ApiPromise<ContactDealsResponseUpdateASecondaryContactWithDeals, Contacts.UpdateASecondaryContactError>`
- **Wire**: `PUT /contactDeals/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactDealsResponseUpdateASecondaryContactWithDeals`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.UpdateASecondaryContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contactDeals404ErrorModel"` [404] `ContactDeals404ErrorModel` · `"contactDeals422ErrorModel"` [422] `ContactDeals422ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateASecondaryContactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `ContactDealsRequestUpdateASecondaryContact` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactDealsRequestUpdateASecondaryContact` | `contactDealsRequestUpdateASecondaryContactSchema` | `src/models/contact-deals-request-update-asecondary-contact.ts` |
| `ContactDealsResponseUpdateASecondaryContactWithDeals` | `contactDealsResponseUpdateASecondaryContactWithDealsSchema` | `src/models/contact-deals-response-update-asecondary-contact-with-deals.ts` |
| `ContactDeals404ErrorModel` | `contactDeals404ErrorModelSchema` | `src/models/contact-deals404-error-model.ts` |
| `ContactDeals422ErrorModel` | `contactDeals422ErrorModelSchema` | `src/models/contact-deals422-error-model.ts` |

### updateListStatusForContact

- **Signature**: `updateListStatusForContact(request?: Contacts.UpdateListStatusForContactRequest, options?: RequestOptions): ApiPromise<ContactListsResponse, Contacts.UpdateListStatusForContactError>`
- **Wire**: `POST /contactLists`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ContactListsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Contacts.UpdateListStatusForContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.UpdateListStatusForContactRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ContactListsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContactListsRequest` | `contactListsRequestSchema` | `src/models/contact-lists-request.ts` |
| `ContactListsResponse` | `contactListsResponseSchema` | `src/models/contact-lists-response.ts` |

