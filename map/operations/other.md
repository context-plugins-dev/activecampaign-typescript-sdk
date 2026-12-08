<!-- Generated file — do not edit; regenerated with the SDK. -->

# Other — operations

Accessor: `client.other` · Source: `src/resources/other.ts` · 18 operations · Request and error types: namespace `Other`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addDomainToWhitelist

- **Signature**: `addDomainToWhitelist(request?: Other.AddDomainToWhitelistRequest, options?: RequestOptions): ApiPromise<unknown, Other.AddDomainToWhitelistError>`
- **Wire**: `POST /prism/urlWhitelistings`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.AddDomainToWhitelistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error409"` [409] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.AddDomainToWhitelistRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PrismUrlWhitelistingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrismUrlWhitelistingsRequest` | `prismUrlWhitelistingsRequestSchema` | `src/models/prism-url-whitelistings-request.ts` |

### createConnection

- **Signature**: `createConnection(request?: Other.CreateConnectionRequest, options?: RequestOptions): ApiPromise<ConnectionsResponse, ApiError>`
- **Wire**: `POST /connections`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConnectionsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Other.CreateConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsRequest` | `connectionsRequestSchema` | `src/models/connections-request.ts` |
| `ConnectionsResponse` | `connectionsResponseSchema` | `src/models/connections-response.ts` |

### deleteConnection

- **Signature**: `deleteConnection(request: Other.DeleteConnectionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Other.DeleteConnectionError>`
- **Wire**: `DELETE /connections/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.DeleteConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getASingleRecordUsingExternalId

- **Signature**: `getASingleRecordUsingExternalId(request: Other.GetASingleRecordUsingExternalIdRequest, options?: RequestOptions): ApiPromise<RecordsExternalResponse, Other.GetASingleRecordUsingExternalIdError>`
- **Wire**: `GET /records/{schemdId}/external/{externalId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordsExternalResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.GetASingleRecordUsingExternalIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"recordsExternal400ErrorGetASingleRecordUsingExternalId"` [400] `RecordsExternal400ErrorGetASingleRecordUsingExternalId` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.GetASingleRecordUsingExternalIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `schemdId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordsExternalResponse` | `recordsExternalResponseSchema` | `src/models/records-external-response.ts` |
| `RecordsExternal400ErrorGetASingleRecordUsingExternalId` | `recordsExternal400ErrorGetASingleRecordUsingExternalIdSchema` | `src/models/records-external400-error-get-asingle-record-using-external-id.ts` |

### getConnection

- **Signature**: `getConnection(request: Other.GetConnectionRequest, options?: RequestOptions): ApiPromise<ConnectionsResponse, Other.GetConnectionError>`
- **Wire**: `GET /connections/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConnectionsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.GetConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.GetConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsResponse` | `connectionsResponseSchema` | `src/models/connections-response.ts` |

### getContactByEventId

- **Signature**: `getContactByEventId(request: Other.GetContactByEventIdRequest, options?: RequestOptions): ApiPromise<TrackingLogsContactResponse, ApiError>`
- **Wire**: `GET /trackingLogs/{eventId}/contact`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrackingLogsContactResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Other.GetContactByEventIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `eventId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrackingLogsContactResponse` | `trackingLogsContactResponseSchema` | `src/models/tracking-logs-contact-response.ts` |

### getEditorMarkup

- **Signature**: `getEditorMarkup(request: Other.GetEditorMarkupRequest, options?: RequestOptions): ApiPromise<ContentEditorMarkupResponse, Other.GetEditorMarkupError>`
- **Wire**: `GET /content/editorMarkup/{messageId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ContentEditorMarkupResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.GetEditorMarkupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"contentEditorMarkup404ErrorGetEditorMarkup"` [404] `ContentEditorMarkup404ErrorGetEditorMarkup` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.GetEditorMarkupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `messageId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentEditorMarkupResponse` | `contentEditorMarkupResponseSchema` | `src/models/content-editor-markup-response.ts` |
| `ContentEditorMarkup404ErrorGetEditorMarkup` | `contentEditorMarkup404ErrorGetEditorMarkupSchema` | `src/models/content-editor-markup404-error-get-editor-markup.ts` |

### listAllConnections

- **Signature**: `listAllConnections(request?: Other.ListAllConnectionsRequest, options?: RequestOptions): ApiPromise<ConnectionsResponseListAllConnections, Other.ListAllConnectionsError>`
- **Wire**: `GET /connections`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ConnectionsResponseListAllConnections`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.ListAllConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.ListAllConnectionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersService` | `query` | `filters[service]` | `string` | no |
| `filtersExternalid` | `query` | `filters[externalid]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsResponseListAllConnections` | `connectionsResponseListAllConnectionsSchema` | `src/models/connections-response-list-all-connections.ts` |

### listAllEmailActivities

- **Signature**: `listAllEmailActivities(request?: Other.ListAllEmailActivitiesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Other.ListAllEmailActivitiesError>`
- **Wire**: `GET /emailActivities`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.ListAllEmailActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.ListAllEmailActivitiesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersSubscriberid` | `query` | `filters[subscriberid]` | `number` | no |
| `filtersDealId` | `query` | `filters[dealId]` | `number` | no |

### listAllWhitelistedDomains

- **Signature**: `listAllWhitelistedDomains(options?: RequestOptions): ApiPromise<PrismUrlWhitelistingsResponse, ApiError>`
- **Wire**: `GET /prism/urlWhitelistings`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PrismUrlWhitelistingsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `PrismUrlWhitelistingsResponse` | `prismUrlWhitelistingsResponseSchema` | `src/models/prism-url-whitelistings-response.ts` |

### listContactActivities

- **Signature**: `listContactActivities(request?: Other.ListContactActivitiesRequest, options?: RequestOptions): ApiPromise<unknown, Other.ListContactActivitiesError>`
- **Wire**: `GET /activities`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.ListContactActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.ListContactActivitiesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `contact` | `query` | — | `number` | no | — |
| `after` | `query` | — | `string` (date) | no | — |
| `include` | `query` | — | `string` | no | `"activities to include"` |
| `ordersTstamp` | `query` | `orders[tstamp]` | `string` | no | — |
| `emails` | `query` | — | `boolean` | no | `false` |

### localEvents

- **Signature**: `localEvents(request?: Other.LocalEventsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Other.LocalEventsError>`
- **Wire**: `POST /localevent`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.LocalEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"localevent403ErrorLocalEvents"` [403] `Localevent403ErrorLocalEvents` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.LocalEventsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LocaleventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LocaleventRequest` | `localeventRequestSchema` | `src/models/localevent-request.ts` |
| `Localevent403ErrorLocalEvents` | `localevent403ErrorLocalEventsSchema` | `src/models/localevent403-error-local-events.ts` |

### personalizationTags

- **Signature**: `personalizationTags(request?: Other.PersonalizationTagsRequest, options?: RequestOptions): ApiPromise<StripoPersonalizationTagsResponse[], Other.PersonalizationTagsError>`
- **Wire**: `GET /stripo/personalizationTags`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StripoPersonalizationTagsResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.PersonalizationTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.PersonalizationTagsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scope` | `query` | `string` | no |
| `campaignId` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StripoPersonalizationTagsResponse` | `stripoPersonalizationTagsResponseSchema` | `src/models/stripo-personalization-tags-response.ts` |

### removeDomainFromWhitelist

- **Signature**: `removeDomainFromWhitelist(request: Other.RemoveDomainFromWhitelistRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `DELETE /prism/urlWhitelistings/{domain_id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Other.RemoveDomainFromWhitelistRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainId` | `path` | `domain_id` | `string` | yes |

### retrieveAContactsGeoIpAddress

- **Signature**: `retrieveAContactsGeoIpAddress(request: Other.RetrieveAContactsGeoIpAddressRequest, options?: RequestOptions): ApiPromise<GeoIpsGeoAddressResponse, Other.RetrieveAContactsGeoIpAddressError>`
- **Wire**: `GET /geoIps/{geoAddressID}/geoAddress`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GeoIpsGeoAddressResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.RetrieveAContactsGeoIpAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress"` [404] `GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.RetrieveAContactsGeoIpAddressRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `geoAddressId` | `path` | `geoAddressID` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GeoIpsGeoAddressResponse` | `geoIpsGeoAddressResponseSchema` | `src/models/geo-ips-geo-address-response.ts` |
| `GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress` | `geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddressSchema` | `src/models/geo-ips-geo-address404-error-retrieve-acontacts-geo-ip-address.ts` |

### setConfig

- **Signature**: `setConfig(request: Other.SetConfigRequest, options?: RequestOptions): ApiPromise<ConfigsResponse, Other.SetConfigError>`
- **Wire**: `PUT /configs/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.SetConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"configs404ErrorSetConfig"` [404] `Configs404ErrorSetConfig` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.SetConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigsResponse` | `configsResponseSchema` | `src/models/configs-response.ts` |
| `Configs404ErrorSetConfig` | `configs404ErrorSetConfigSchema` | `src/models/configs404-error-set-config.ts` |

### stripoConfig

- **Signature**: `stripoConfig(request?: Other.StripoConfigRequest, options?: RequestOptions): ApiPromise<StripoConfigResponse, Other.StripoConfigError>`
- **Wire**: `GET /stripo/config`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StripoConfigResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.StripoConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"stripoConfig422ErrorStripoConfig"` [422] `StripoConfig422ErrorStripoConfig` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.StripoConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `campaignId` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StripoConfigResponse` | `stripoConfigResponseSchema` | `src/models/stripo-config-response.ts` |
| `StripoConfig422ErrorStripoConfig` | `stripoConfig422ErrorStripoConfigSchema` | `src/models/stripo-config422-error-stripo-config.ts` |

### updateConnection

- **Signature**: `updateConnection(request: Other.UpdateConnectionRequest, options?: RequestOptions): ApiPromise<ConnectionsResponseUpdateConnection, Other.UpdateConnectionError>`
- **Wire**: `PUT /connections/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConnectionsResponseUpdateConnection`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Other.UpdateConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Other.UpdateConnectionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ConnectionsRequestUpdateConnection` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsRequestUpdateConnection` | `connectionsRequestUpdateConnectionSchema` | `src/models/connections-request-update-connection.ts` |
| `ConnectionsResponseUpdateConnection` | `connectionsResponseUpdateConnectionSchema` | `src/models/connections-response-update-connection.ts` |

