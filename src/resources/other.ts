import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { configsResponseSchema, type ConfigsResponse } from "../models/configs-response.js";
import {
  configs404ErrorSetConfigSchema,
  type Configs404ErrorSetConfig,
} from "../models/configs404-error-set-config.js";
import {
  connectionsRequestUpdateConnectionSchema,
  type ConnectionsRequestUpdateConnection,
} from "../models/connections-request-update-connection.js";
import { connectionsRequestSchema, type ConnectionsRequest } from "../models/connections-request.js";
import {
  connectionsResponseListAllConnectionsSchema,
  type ConnectionsResponseListAllConnections,
} from "../models/connections-response-list-all-connections.js";
import {
  connectionsResponseUpdateConnectionSchema,
  type ConnectionsResponseUpdateConnection,
} from "../models/connections-response-update-connection.js";
import { connectionsResponseSchema, type ConnectionsResponse } from "../models/connections-response.js";
import {
  contentEditorMarkupResponseSchema,
  type ContentEditorMarkupResponse,
} from "../models/content-editor-markup-response.js";
import {
  contentEditorMarkup404ErrorGetEditorMarkupSchema,
  type ContentEditorMarkup404ErrorGetEditorMarkup,
} from "../models/content-editor-markup404-error-get-editor-markup.js";
import {
  geoIpsGeoAddressResponseSchema,
  type GeoIpsGeoAddressResponse,
} from "../models/geo-ips-geo-address-response.js";
import {
  geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddressSchema,
  type GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress,
} from "../models/geo-ips-geo-address404-error-retrieve-acontacts-geo-ip-address.js";
import { localeventRequestSchema, type LocaleventRequest } from "../models/localevent-request.js";
import {
  localevent403ErrorLocalEventsSchema,
  type Localevent403ErrorLocalEvents,
} from "../models/localevent403-error-local-events.js";
import {
  prismUrlWhitelistingsRequestSchema,
  type PrismUrlWhitelistingsRequest,
} from "../models/prism-url-whitelistings-request.js";
import {
  prismUrlWhitelistingsResponseSchema,
  type PrismUrlWhitelistingsResponse,
} from "../models/prism-url-whitelistings-response.js";
import {
  recordsExternalResponseSchema,
  type RecordsExternalResponse,
} from "../models/records-external-response.js";
import {
  recordsExternal400ErrorGetASingleRecordUsingExternalIdSchema,
  type RecordsExternal400ErrorGetASingleRecordUsingExternalId,
} from "../models/records-external400-error-get-asingle-record-using-external-id.js";
import { stripoConfigResponseSchema, type StripoConfigResponse } from "../models/stripo-config-response.js";
import {
  stripoConfig422ErrorStripoConfigSchema,
  type StripoConfig422ErrorStripoConfig,
} from "../models/stripo-config422-error-stripo-config.js";
import {
  stripoPersonalizationTagsResponseSchema,
  type StripoPersonalizationTagsResponse,
} from "../models/stripo-personalization-tags-response.js";
import {
  trackingLogsContactResponseSchema,
  type TrackingLogsContactResponse,
} from "../models/tracking-logs-contact-response.js";
import type { Servers } from "../servers.js";

export class Other {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Add Domain to Whitelist
   *
   * @remarks
   * Add a domain to the site tracking whitelist
   *
   * @returns Created
   *
   * @throws {@link Other.AddDomainToWhitelistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addDomainToWhitelist(
    request: Other.AddDomainToWhitelistRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Other.AddDomainToWhitelistError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prism/urlWhitelistings"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prismUrlWhitelistingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Other.AddDomainToWhitelistError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Connection
   *
   * @remarks
   * Create a new connection resource.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConnection(
    request: Other.CreateConnectionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConnectionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connections"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: connectionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Connection
   *
   * @remarks
   * Delete an existing connection resource.
   *
   * @returns 200
   *
   * @throws {@link Other.DeleteConnectionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnection(
    request: Other.DeleteConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Other.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/connections/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Other.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get a Record by External Id
   *
   * @returns 200
   *
   * @throws {@link Other.GetASingleRecordUsingExternalIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getASingleRecordUsingExternalId(
    request: Other.GetASingleRecordUsingExternalIdRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordsExternalResponse, Other.GetASingleRecordUsingExternalIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/records/{schemdId}/external/{externalId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "schemdId", value: request.schemdId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordsExternalResponseSchema },
        errorFactory: Other.GetASingleRecordUsingExternalIdError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Connection
   *
   * @remarks
   * Retrieve an existing connection resource.
   *
   * @returns 200
   *
   * @throws {@link Other.GetConnectionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnection(
    request: Other.GetConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConnectionsResponse, Other.GetConnectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connections/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: connectionsResponseSchema },
        errorFactory: Other.GetConnectionError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Contact by Event ID
   *
   * @remarks
   * Get the contact that was involved in an event.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactByEventId(
    request: Other.GetContactByEventIdRequest,
    options?: RequestOptions,
  ): ApiPromise<TrackingLogsContactResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/trackingLogs/{eventId}/contact"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "eventId", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trackingLogsContactResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Editor Markup
   *
   * @remarks
   * Get Editor Markup
   *
   * @returns 200
   *
   * @throws {@link Other.GetEditorMarkupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEditorMarkup(
    request: Other.GetEditorMarkupRequest,
    options?: RequestOptions,
  ): ApiPromise<ContentEditorMarkupResponse, Other.GetEditorMarkupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/content/editorMarkup/{messageId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "messageId", value: request.messageId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contentEditorMarkupResponseSchema },
        errorFactory: Other.GetEditorMarkupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Connections
   *
   * @remarks
   * List all existing connection resources.
   *
   * @returns 200
   *
   * @throws {@link Other.ListAllConnectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllConnections(
    request: Other.ListAllConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConnectionsResponseListAllConnections, Other.ListAllConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connections"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[service]", value: request.filtersService, schema: s.optional(s.string()) },
          { name: "filters[externalid]", value: request.filtersExternalid, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: connectionsResponseListAllConnectionsSchema },
        errorFactory: Other.ListAllConnectionsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Email Activities
   *
   * @returns 200
   *
   * @throws {@link Other.ListAllEmailActivitiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllEmailActivities(
    request: Other.ListAllEmailActivitiesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Other.ListAllEmailActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/emailActivities"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[subscriberid]", value: request.filtersSubscriberid, schema: s.optional(s.int()) },
          { name: "filters[dealId]", value: request.filtersDealId, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Other.ListAllEmailActivitiesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Whitelisted Domains
   *
   * @remarks
   * List of all whitelisted site tracking domains
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllWhitelistedDomains(options?: RequestOptions): ApiPromise<PrismUrlWhitelistingsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prism/urlWhitelistings"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: prismUrlWhitelistingsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List a Contact's Activities
   *
   * @remarks
   * View your contact's recent activity. The activity is generated when a contact is retrieved via
   * /api/3/contacts/[contactID]. This endpoint should be used after retrieving a contact to obtain
   * the latest data. This is useful for searching for contacts that match certain criteria - such
   * as being part of a certain list, or having a specific custom field value.
   *
   * @returns 200
   *
   * @throws {@link Other.ListContactActivitiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactActivities(
    request: Other.ListContactActivitiesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Other.ListContactActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/activities"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "contact", value: request.contact, schema: s.optional(s.int()) },
          { name: "after", value: request.after, schema: s.optional(s.dateOnly()) },
          {
            name: "include",
            value: request.include,
            schema: s.defaulted(s.string(), "activities to include"),
          },
          { name: "orders[tstamp]", value: request.ordersTstamp, schema: s.optional(s.string()) },
          { name: "emails", value: request.emails, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Other.ListContactActivitiesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Local Events
   *
   * @remarks
   * Published by TrackCmp. Creates an em_local_event row in production database.
   *
   * @returns 201
   *
   * @throws {@link Other.LocalEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  localEvents(
    request: Other.LocalEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Other.LocalEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/localevent"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => localeventRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Other.LocalEventsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Personalization Tags
   *
   * @returns 200
   *
   * @throws {@link Other.PersonalizationTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  personalizationTags(
    request: Other.PersonalizationTagsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StripoPersonalizationTagsResponse[], Other.PersonalizationTagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/stripo/personalizationTags"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "scope", value: request.scope, schema: s.optional(s.string()) },
          { name: "campaignId", value: request.campaignId, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => stripoPersonalizationTagsResponseSchema)) },
        errorFactory: Other.PersonalizationTagsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Remove Domain from Whitelist
   *
   * @remarks
   * Remove a domain from the site tracking whitelist
   *
   * @returns 204
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeDomainFromWhitelist(
    request: Other.RemoveDomainFromWhitelistRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prism/urlWhitelistings/{domain_id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "domain_id", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Geo IP Address
   *
   * @returns 200
   *
   * @throws {@link Other.RetrieveAContactsGeoIpAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAContactsGeoIpAddress(
    request: Other.RetrieveAContactsGeoIpAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<GeoIpsGeoAddressResponse, Other.RetrieveAContactsGeoIpAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/geoIps/{geoAddressID}/geoAddress"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "geoAddressID", value: request.geoAddressId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: geoIpsGeoAddressResponseSchema },
        errorFactory: Other.RetrieveAContactsGeoIpAddressError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update Settings
   *
   * @returns 200
   *
   * @throws {@link Other.SetConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setConfig(
    request: Other.SetConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfigsResponse, Other.SetConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/configs/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: configsResponseSchema },
        errorFactory: Other.SetConfigError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Stripo Config
   *
   * @returns 200
   *
   * @throws {@link Other.StripoConfigError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stripoConfig(
    request: Other.StripoConfigRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StripoConfigResponse, Other.StripoConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/stripo/config"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "campaignId", value: request.campaignId, schema: s.optional(s.int()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stripoConfigResponseSchema },
        errorFactory: Other.StripoConfigError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Connection
   *
   * @remarks
   * Update an existing connection resource.
   *
   * @returns 200
   *
   * @throws {@link Other.UpdateConnectionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConnection(
    request: Other.UpdateConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<ConnectionsResponseUpdateConnection, Other.UpdateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/connections/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectionsRequestUpdateConnectionSchema)),
        },
      },
      {
        success: { kind: "json", schema: connectionsResponseUpdateConnectionSchema },
        errorFactory: Other.UpdateConnectionError,
      },
      options,
    );
  }
}

export namespace Other {
  export type AddDomainToWhitelistRequest = {
    body?: PrismUrlWhitelistingsRequest;
  };

  export class AddDomainToWhitelistError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error409", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddDomainToWhitelistError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateConnectionRequest = {
    body?: ConnectionsRequest;
  };

  export type DeleteConnectionRequest = {
    /** The id of the connection to delete. */
    id: string;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetASingleRecordUsingExternalIdRequest = {
    /** ID of schema */
    schemdId: string;
    /** External ID for record */
    externalId: string;
  };

  export class GetASingleRecordUsingExternalIdError extends ApiError {
    declare readonly payload:
      | Declared<
          "recordsExternal400ErrorGetASingleRecordUsingExternalId",
          RecordsExternal400ErrorGetASingleRecordUsingExternalId
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetASingleRecordUsingExternalIdError> = [
      {
        on: 400,
        kind: "recordsExternal400ErrorGetASingleRecordUsingExternalId",
        decode: { kind: "json", schema: recordsExternal400ErrorGetASingleRecordUsingExternalIdSchema },
      },
    ];
  }

  export type GetConnectionRequest = {
    /** The id of the connection to retrieve */
    id: string;
  };

  export class GetConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetContactByEventIdRequest = {
    /** The Event's ID */
    eventId: string;
  };

  export type GetEditorMarkupRequest = {
    /** required */
    messageId: number;
  };

  export class GetEditorMarkupError extends ApiError {
    declare readonly payload:
      | Declared<"contentEditorMarkup404ErrorGetEditorMarkup", ContentEditorMarkup404ErrorGetEditorMarkup>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEditorMarkupError> = [
      {
        on: 404,
        kind: "contentEditorMarkup404ErrorGetEditorMarkup",
        decode: { kind: "json", schema: contentEditorMarkup404ErrorGetEditorMarkupSchema },
      },
    ];
  }

  export type ListAllConnectionsRequest = {
    /** Filter by the external service name. */
    filtersService?: string;
    /** Filter by the external id associated with a connection. */
    filtersExternalid?: string;
  };

  export class ListAllConnectionsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllConnectionsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllEmailActivitiesRequest = {
    /** Set this parameter to return only email activities belonging to a given subscriber. */
    filtersSubscriberid?: number;
    /** Set this parameter to return only email activities belonging to a given deal. */
    filtersDealId?: number;
  };

  export class ListAllEmailActivitiesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllEmailActivitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListContactActivitiesRequest = {
    /** Required Contact ID */
    contact?: number;
    /** Filter for activities after a specific DateTime */
    after?: string;
    /**
     * Activities to include: notes, notes.user, recipients, recipients.recipient, reference,
     * reference.automation, reference.campaign, reference.campaign.campaignList,
     * reference.campaign.campaignMessage, reference.campaignMessage, reference.contact,
     * reference.contactList, reference.contactList.list, reference.deal, reference.deal.contact,
     * reference.dealTasktype, reference.link, reference.list, reference.log,
     * reference.log.campaign, reference.log.contact, reference.log.message, reference.message,
     * reference.note, reference.sms, reference.sms.automation, user
     *
     * @default "activities to include"
     */
    include?: string;
    /** Order activities by tstamp */
    ordersTstamp?: string;
    /**
     * FALSE: Excludes email data fields under each activity. No specific connection to emails is
     * mentioned in the JSON data.​ TRUE: Returns deal activities that include email data fields
     * like "connection_email." Each deal activity specifies the addition of email connection
     * information along with timestamps and relevant metadata.
     *
     * @default false
     */
    emails?: boolean;
  };

  export class ListContactActivitiesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListContactActivitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type LocalEventsRequest = {
    body?: LocaleventRequest;
  };

  export class LocalEventsError extends ApiError {
    declare readonly payload:
      | Declared<"localevent403ErrorLocalEvents", Localevent403ErrorLocalEvents>
      | Undeclared;

    static readonly errors: ErrorDecoders<LocalEventsError> = [
      {
        on: 403,
        kind: "localevent403ErrorLocalEvents",
        decode: { kind: "json", schema: localevent403ErrorLocalEventsSchema },
      },
    ];
  }

  export type PersonalizationTagsRequest = {
    /**
     * (optional) Comma separated values:
     * contacts,accounts,deals,customobjects,message,messageVariables,social,surveymonkey,dropbox,ecom
     */
    scope?: string;
    /** (optional) */
    campaignId?: number;
  };

  export class PersonalizationTagsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<PersonalizationTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RemoveDomainFromWhitelistRequest = {
    /**
     * The id of the whitelisted domain. Can be retrieved using the GET /prism/urlWhitelistings
     * endpoint
     */
    domainId: string;
  };

  export type RetrieveAContactsGeoIpAddressRequest = {
    /** ID of the contact */
    geoAddressId: number;
  };

  export class RetrieveAContactsGeoIpAddressError extends ApiError {
    declare readonly payload:
      | Declared<
          "geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress",
          GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAContactsGeoIpAddressError> = [
      {
        on: 404,
        kind: "geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress",
        decode: { kind: "json", schema: geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddressSchema },
      },
    ];
  }

  export type SetConfigRequest = {
    /** ID of the config to edit */
    id: string;
  };

  export class SetConfigError extends ApiError {
    declare readonly payload: Declared<"configs404ErrorSetConfig", Configs404ErrorSetConfig> | Undeclared;

    static readonly errors: ErrorDecoders<SetConfigError> = [
      {
        on: 404,
        kind: "configs404ErrorSetConfig",
        decode: { kind: "json", schema: configs404ErrorSetConfigSchema },
      },
    ];
  }

  export type StripoConfigRequest = {
    campaignId?: number;
  };

  export class StripoConfigError extends ApiError {
    declare readonly payload:
      | Declared<"stripoConfig422ErrorStripoConfig", StripoConfig422ErrorStripoConfig>
      | Undeclared;

    static readonly errors: ErrorDecoders<StripoConfigError> = [
      {
        on: 422,
        kind: "stripoConfig422ErrorStripoConfig",
        decode: { kind: "json", schema: stripoConfig422ErrorStripoConfigSchema },
      },
    ];
  }

  export type UpdateConnectionRequest = {
    /** The id of the connection to update */
    id: string;
    body?: ConnectionsRequestUpdateConnection;
  };

  export class UpdateConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
