import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  contactAutomationsRequestSchema,
  type ContactAutomationsRequest,
} from "../models/contact-automations-request.js";
import {
  contactAutomationsResponseListAllContactAutomationsSchema,
  type ContactAutomationsResponseListAllContactAutomations,
} from "../models/contact-automations-response-list-all-contact-automations.js";
import {
  contactAutomationsResponseRetrieveAContactautomationSchema,
  type ContactAutomationsResponseRetrieveAContactautomation,
} from "../models/contact-automations-response-retrieve-acontactautomation.js";
import {
  contactAutomationsResponseSchema,
  type ContactAutomationsResponse,
} from "../models/contact-automations-response.js";
import {
  contactAutomations403ErrorModelSchema,
  type ContactAutomations403ErrorModel,
} from "../models/contact-automations403-error-model.js";
import {
  contactAutomations404ErrorRetrieveAContactautomationSchema,
  type ContactAutomations404ErrorRetrieveAContactautomation,
} from "../models/contact-automations404-error-retrieve-acontactautomation.js";
import {
  contactDealsRequestUpdateASecondaryContactSchema,
  type ContactDealsRequestUpdateASecondaryContact,
} from "../models/contact-deals-request-update-asecondary-contact.js";
import { contactDealsRequestSchema, type ContactDealsRequest } from "../models/contact-deals-request.js";
import {
  contactDealsResponseListAllSecondaryContactsSchema,
  type ContactDealsResponseListAllSecondaryContacts,
} from "../models/contact-deals-response-list-all-secondary-contacts.js";
import {
  contactDealsResponseRetrieveASecondaryContactSchema,
  type ContactDealsResponseRetrieveASecondaryContact,
} from "../models/contact-deals-response-retrieve-asecondary-contact.js";
import {
  contactDealsResponseUpdateASecondaryContactWithDealsSchema,
  type ContactDealsResponseUpdateASecondaryContactWithDeals,
} from "../models/contact-deals-response-update-asecondary-contact-with-deals.js";
import { contactDealsResponseSchema, type ContactDealsResponse } from "../models/contact-deals-response.js";
import {
  contactDeals404ErrorModelSchema,
  type ContactDeals404ErrorModel,
} from "../models/contact-deals404-error-model.js";
import {
  contactDeals422ErrorModelSchema,
  type ContactDeals422ErrorModel,
} from "../models/contact-deals422-error-model.js";
import { contactListsRequestSchema, type ContactListsRequest } from "../models/contact-lists-request.js";
import { contactListsResponseSchema, type ContactListsResponse } from "../models/contact-lists-response.js";
import { contactSyncRequestSchema, type ContactSyncRequest } from "../models/contact-sync-request.js";
import { contactSyncResponseSchema, type ContactSyncResponse } from "../models/contact-sync-response.js";
import { contactTagsRequestSchema, type ContactTagsRequest } from "../models/contact-tags-request.js";
import { contactTagsResponseSchema, type ContactTagsResponse } from "../models/contact-tags-response.js";
import {
  contactTags404ErrorCreateContactTagSchema,
  type ContactTags404ErrorCreateContactTag,
} from "../models/contact-tags404-error-create-contact-tag.js";
import {
  contactTags404ErrorRemoveAContactsTagModelSchema,
  type ContactTags404ErrorRemoveAContactsTagModel,
} from "../models/contact-tags404-error-remove-acontacts-tag-model.js";
import {
  contactTags422ErrorCreateContactTagSchema,
  type ContactTags422ErrorCreateContactTag,
} from "../models/contact-tags422-error-create-contact-tag.js";
import {
  contactsAccountContactsResponseSchema,
  type ContactsAccountContactsResponse,
} from "../models/contacts-account-contacts-response.js";
import {
  contactsAccountContacts404ErrorRetrieveContactAccountContactsSchema,
  type ContactsAccountContacts404ErrorRetrieveContactAccountContacts,
} from "../models/contacts-account-contacts404-error-retrieve-contact-account-contacts.js";
import {
  contactsAutomationEntryCountsResponseSchema,
  type ContactsAutomationEntryCountsResponse,
} from "../models/contacts-automation-entry-counts-response.js";
import {
  contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCountsSchema,
  type ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts,
} from "../models/contacts-automation-entry-counts404-error-retrieve-contact-automation-entry-counts.js";
import {
  contactsBounceLogsResponseSchema,
  type ContactsBounceLogsResponse,
} from "../models/contacts-bounce-logs-response.js";
import {
  contactsBounceLogs404ErrorRetrieveContactBounceLogsSchema,
  type ContactsBounceLogs404ErrorRetrieveContactBounceLogs,
} from "../models/contacts-bounce-logs404-error-retrieve-contact-bounce-logs.js";
import {
  contactsContactAutomationsResponseSchema,
  type ContactsContactAutomationsResponse,
} from "../models/contacts-contact-automations-response.js";
import {
  contactsContactAutomations404ErrorListAllContactautomationsForContactSchema,
  type ContactsContactAutomations404ErrorListAllContactautomationsForContact,
} from "../models/contacts-contact-automations404-error-list-all-contactautomations-for-contact.js";
import {
  contactsContactDataResponseSchema,
  type ContactsContactDataResponse,
} from "../models/contacts-contact-data-response.js";
import {
  contactsContactData404ErrorRetrieveContactDataSchema,
  type ContactsContactData404ErrorRetrieveContactData,
} from "../models/contacts-contact-data404-error-retrieve-contact-data.js";
import {
  contactsContactDealsResponseSchema,
  type ContactsContactDealsResponse,
} from "../models/contacts-contact-deals-response.js";
import {
  contactsContactDeals404ErrorRetrieveContactDealsListSchema,
  type ContactsContactDeals404ErrorRetrieveContactDealsList,
} from "../models/contacts-contact-deals404-error-retrieve-contact-deals-list.js";
import {
  contactsContactGoalsResponseSchema,
  type ContactsContactGoalsResponse,
} from "../models/contacts-contact-goals-response.js";
import {
  contactsContactGoals404ErrorRetrieveContactGoalsSchema,
  type ContactsContactGoals404ErrorRetrieveContactGoals,
} from "../models/contacts-contact-goals404-error-retrieve-contact-goals.js";
import {
  contactsContactListsResponseSchema,
  type ContactsContactListsResponse,
} from "../models/contacts-contact-lists-response.js";
import {
  contactsContactLists404ErrorRetrieveContactListMembershipsSchema,
  type ContactsContactLists404ErrorRetrieveContactListMemberships,
} from "../models/contacts-contact-lists404-error-retrieve-contact-list-memberships.js";
import {
  contactsContactLogsResponseSchema,
  type ContactsContactLogsResponse,
} from "../models/contacts-contact-logs-response.js";
import {
  contactsContactLogs404ErrorRetrieveContactLogsSchema,
  type ContactsContactLogs404ErrorRetrieveContactLogs,
} from "../models/contacts-contact-logs404-error-retrieve-contact-logs.js";
import {
  contactsDealsResponseSchema,
  type ContactsDealsResponse,
} from "../models/contacts-deals-response.js";
import {
  contactsDeals404ErrorRetrieveContactDealsSchema,
  type ContactsDeals404ErrorRetrieveContactDeals,
} from "../models/contacts-deals404-error-retrieve-contact-deals.js";
import {
  contactsFieldValuesResponseSchema,
  type ContactsFieldValuesResponse,
} from "../models/contacts-field-values-response.js";
import {
  contactsFieldValues404ErrorRetrieveContactFieldValuesSchema,
  type ContactsFieldValues404ErrorRetrieveContactFieldValues,
} from "../models/contacts-field-values404-error-retrieve-contact-field-values.js";
import {
  contactsGeoIpsResponseSchema,
  type ContactsGeoIpsResponse,
} from "../models/contacts-geo-ips-response.js";
import {
  contactsGeoIps404ErrorRetrieveContactGeoIpsSchema,
  type ContactsGeoIps404ErrorRetrieveContactGeoIps,
} from "../models/contacts-geo-ips404-error-retrieve-contact-geo-ips.js";
import {
  contactsNotesResponseSchema,
  type ContactsNotesResponse,
} from "../models/contacts-notes-response.js";
import {
  contactsNotes404ErrorRetrieveContactNotesSchema,
  type ContactsNotes404ErrorRetrieveContactNotes,
} from "../models/contacts-notes404-error-retrieve-contact-notes.js";
import {
  contactsOrganizationResponseSchema,
  type ContactsOrganizationResponse,
} from "../models/contacts-organization-response.js";
import {
  contactsOrganization404ErrorRetrieveContactOrganizationSchema,
  type ContactsOrganization404ErrorRetrieveContactOrganization,
} from "../models/contacts-organization404-error-retrieve-contact-organization.js";
import {
  contactsPlusAppendResponseSchema,
  type ContactsPlusAppendResponse,
} from "../models/contacts-plus-append-response.js";
import {
  contactsPlusAppend404ErrorRetrieveContactPlusAppendSchema,
  type ContactsPlusAppend404ErrorRetrieveContactPlusAppend,
} from "../models/contacts-plus-append404-error-retrieve-contact-plus-append.js";
import {
  contactsRequestUpdateAContactNewSchema,
  type ContactsRequestUpdateAContactNew,
} from "../models/contacts-request-update-acontact-new.js";
import { contactsRequestSchema, type ContactsRequest } from "../models/contacts-request.js";
import {
  contactsResponseGetContactSchema,
  type ContactsResponseGetContact,
} from "../models/contacts-response-get-contact.js";
import {
  contactsResponseUpdateAContactNewSchema,
  type ContactsResponseUpdateAContactNew,
} from "../models/contacts-response-update-acontact-new.js";
import { contactsResponseSchema, type ContactsResponse } from "../models/contacts-response.js";
import {
  contactsScoreValuesResponseSchema,
  type ContactsScoreValuesResponse,
} from "../models/contacts-score-values-response.js";
import {
  contactsScoreValues404ErrorRetrieveAContactsScoreValueSchema,
  type ContactsScoreValues404ErrorRetrieveAContactsScoreValue,
} from "../models/contacts-score-values404-error-retrieve-acontacts-score-value.js";
import {
  contactsTrackingLogsResponseGetContactsTrackingLogseventsSchema,
  type ContactsTrackingLogsResponseGetContactsTrackingLogsevents,
} from "../models/contacts-tracking-logs-response-get-contacts-tracking-logsevents.js";
import {
  contactsTrackingLogsResponseSchema,
  type ContactsTrackingLogsResponse,
} from "../models/contacts-tracking-logs-response.js";
import {
  contactsTrackingLogs404ErrorRetrieveContactTrackingLogsSchema,
  type ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs,
} from "../models/contacts-tracking-logs404-error-retrieve-contact-tracking-logs.js";
import {
  contacts404ErrorModelSchema,
  type Contacts404ErrorModel,
} from "../models/contacts404-error-model.js";
import {
  contacts422ErrorCreateANewContactSchema,
  type Contacts422ErrorCreateANewContact,
} from "../models/contacts422-error-create-anew-contact.js";
import { ForceQuery, forceQuerySchema } from "../models/force-query.js";
import { ordersCdateSchema, type OrdersCdate } from "../models/orders-cdate.js";
import { ordersEmailSchema, type OrdersEmail } from "../models/orders-email.js";
import { ordersFirstNameSchema, type OrdersFirstName } from "../models/orders-first-name.js";
import { ordersIdSchema, type OrdersId } from "../models/orders-id.js";
import { ordersLastNameSchema, type OrdersLastName } from "../models/orders-last-name.js";
import { ordersNameSchema, type OrdersName } from "../models/orders-name.js";
import { ordersScoreSchema, type OrdersScore } from "../models/orders-score.js";
import {
  contactsResponseListAllContactsOneOfSchema,
  type ContactsResponseListAllContactsOneOf,
} from "../models/unions/contacts-response-list-all-contacts-one-of.js";
import type { Servers } from "../servers.js";

export class Contacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Contact
   *
   * @returns 201
   *
   * @throws {@link Contacts.CreateANewContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewContact(
    request: Contacts.CreateANewContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactsResponse, Contacts.CreateANewContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contacts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => contactsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: contactsResponseSchema },
        errorFactory: Contacts.CreateANewContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Secondary Contact
   *
   * @remarks
   * Create a new secondary contact for a deal
   *
   * @returns 200
   *
   * @throws {@link Contacts.CreateASecondaryContactError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createASecondaryContact(
    request: Contacts.CreateASecondaryContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactDealsResponse, Contacts.CreateASecondaryContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contactDeals"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactDealsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactDealsResponseSchema },
        errorFactory: Contacts.CreateASecondaryContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Add a Tag to Contact
   *
   * @remarks
   * Create a contact tag object
   *
   * @returns 201
   *
   * @throws {@link Contacts.CreateContactTagError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactTag(
    request: Contacts.CreateContactTagRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactTagsResponse, Contacts.CreateContactTagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contactTags"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactTagsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactTagsResponseSchema },
        errorFactory: Contacts.CreateContactTagError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Add a Contact to an Automation
   *
   * @returns 201
   *
   * @throws {@link Contacts.CreateNewContactautomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNewContactautomation(
    request: Contacts.CreateNewContactautomationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactAutomationsResponse, Contacts.CreateNewContactautomationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contactAutomations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactAutomationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactAutomationsResponseSchema },
        errorFactory: Contacts.CreateNewContactautomationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Remove a Contact from an Automation
   *
   * @returns 200
   *
   * @throws {@link Contacts.DeleteAContactautomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAContactautomation(
    request: Contacts.DeleteAContactautomationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.DeleteAContactautomationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contactAutomations/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.DeleteAContactautomationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Secondary Contact
   *
   * @remarks
   * Delete an existing secondary contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.DeleteASecondaryContactError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteASecondaryContact(
    request: Contacts.DeleteASecondaryContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.DeleteASecondaryContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contactDeals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.DeleteASecondaryContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Contact
   *
   * @remarks
   * Delete an existing contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.DeleteContactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContact(
    request: Contacts.DeleteContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.DeleteContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.DeleteContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact
   *
   * @remarks
   * Retrieve an existing contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.GetContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContact(
    request: Contacts.GetContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsResponseGetContact, Contacts.GetContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsResponseGetContactSchema },
        errorFactory: Contacts.GetContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Contact's Tracking Logs/Events
   *
   * @remarks
   * Get a log of events for a Contact
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactsTrackingLogsevents(
    request: Contacts.GetContactsTrackingLogseventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsTrackingLogsResponseGetContactsTrackingLogsevents, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{contactId}/trackingLogs"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsTrackingLogsResponseGetContactsTrackingLogseventsSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Automations a Contact is in
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllContactAutomations(
    options?: RequestOptions,
  ): ApiPromise<ContactAutomationsResponseListAllContactAutomations, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contactAutomations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactAutomationsResponseListAllContactAutomationsSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Automations the Contact is in
   *
   * @returns 200
   *
   * @throws {@link Contacts.ListAllContactautomationsForContactError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllContactautomationsForContact(
    request: Contacts.ListAllContactautomationsForContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactAutomationsResponse, Contacts.ListAllContactautomationsForContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactAutomations"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactAutomationsResponseSchema },
        errorFactory: Contacts.ListAllContactautomationsForContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List, Search, and Filter Contacts
   *
   * @remarks
   * Use this API endpoint to list all contacts, search contacts, or filter contacts by many
   * criteria. For example, search for specific contacts by email, list, account.
   *
   * @returns 200
   *
   * @throws {@link Contacts.ListAllContactsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllContacts(
    request: Contacts.ListAllContactsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactsResponseListAllContactsOneOf, Contacts.ListAllContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "ids", value: request.ids, schema: s.optional(s.string()) },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "email_like", value: request.emailLike, schema: s.optional(s.string()) },
          { name: "exclude", value: request.exclude, schema: s.optional(s.int()) },
          { name: "formid", value: request.formid, schema: s.optional(s.int()) },
          { name: "id_greater", value: request.idGreater, schema: s.optional(s.int()) },
          { name: "id_less", value: request.idLess, schema: s.optional(s.int()) },
          { name: "listid", value: request.listid, schema: s.optional(s.string()) },
          { name: "phone", value: request.phone, schema: s.optional(s.string()) },
          { name: "organization", value: request.organization, schema: s.optional(s.int()) },
          { name: "search", value: request.search, schema: s.defaulted(s.string(), "null") },
          { name: "segmentid", value: request.segmentid, schema: s.optional(s.string()) },
          { name: "seriesid", value: request.seriesid, schema: s.optional(s.int()) },
          { name: "status", value: request.status, schema: s.defaulted(s.int(), -1) },
          { name: "tagid", value: request.tagid, schema: s.optional(s.int()) },
          {
            name: "filters[created_before]",
            value: request.filtersCreatedBefore,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[created_after]",
            value: request.filtersCreatedAfter,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[updated_before]",
            value: request.filtersUpdatedBefore,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[updated_after]",
            value: request.filtersUpdatedAfter,
            schema: s.optional(s.dateOnly()),
          },
          { name: "waitid", value: request.waitid, schema: s.optional(s.int()) },
          { name: "orders[id]", value: request.ordersId, schema: s.optional(s.lazy(() => ordersIdSchema)) },
          {
            name: "orders[cdate]",
            value: request.ordersCdate,
            schema: s.optional(s.lazy(() => ordersCdateSchema)),
          },
          {
            name: "orders[email]",
            value: request.ordersEmail,
            schema: s.optional(s.lazy(() => ordersEmailSchema)),
          },
          {
            name: "orders[first_name]",
            value: request.ordersFirstName,
            schema: s.optional(s.lazy(() => ordersFirstNameSchema)),
          },
          {
            name: "orders[last_name]",
            value: request.ordersLastName,
            schema: s.optional(s.lazy(() => ordersLastNameSchema)),
          },
          {
            name: "orders[name]",
            value: request.ordersName,
            schema: s.optional(s.lazy(() => ordersNameSchema)),
          },
          {
            name: "orders[score]",
            value: request.ordersScore,
            schema: s.optional(s.lazy(() => ordersScoreSchema)),
          },
          { name: "in_group_lists", value: request.inGroupLists, schema: s.optional(s.string()) },
          {
            name: "forceQuery",
            value: request.forceQuery,
            schema: s.defaulted(forceQuerySchema, ForceQuery._0),
          },
          { name: "sortId", value: request.sortId, schema: s.optional(s.float64()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsResponseListAllContactsOneOfSchema },
        errorFactory: Contacts.ListAllContactsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Secondary Contacts
   *
   * @remarks
   * Retrieve all secondary contacts
   *
   * @returns 200
   *
   * @throws {@link Contacts.ListAllSecondaryContactsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllSecondaryContacts(
    options?: RequestOptions,
  ): ApiPromise<ContactDealsResponseListAllSecondaryContacts, Contacts.ListAllSecondaryContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contactDeals"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactDealsResponseListAllSecondaryContactsSchema },
        errorFactory: Contacts.ListAllSecondaryContactsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Remove a Tag from a Contact
   *
   * @remarks
   * Delete a contact tag object
   *
   * @returns 200
   *
   * @throws {@link Contacts.RemoveAContactsTagError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeAContactsTag(
    request: Contacts.RemoveAContactsTagRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.RemoveAContactsTagError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contactTags/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.RemoveAContactsTagError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Automation a Contact is in
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveAContactautomationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAContactautomation(
    request: Contacts.RetrieveAContactautomationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ContactAutomationsResponseRetrieveAContactautomation,
    Contacts.RetrieveAContactautomationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contactAutomations/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactAutomationsResponseRetrieveAContactautomationSchema },
        errorFactory: Contacts.RetrieveAContactautomationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Score Value
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveAContactsScoreValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAContactsScoreValue(
    request: Contacts.RetrieveAContactsScoreValueRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsScoreValuesResponse, Contacts.RetrieveAContactsScoreValueError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/scoreValues"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsScoreValuesResponseSchema },
        errorFactory: Contacts.RetrieveAContactsScoreValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Secondary Contact
   *
   * @remarks
   * Retrieve an existing secondary contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveASecondaryContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveASecondaryContact(
    request: Contacts.RetrieveASecondaryContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactDealsResponseRetrieveASecondaryContact, Contacts.RetrieveASecondaryContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contactDeals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactDealsResponseRetrieveASecondaryContactSchema },
        errorFactory: Contacts.RetrieveASecondaryContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Account Contacts
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactAccountContactsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactAccountContacts(
    request: Contacts.RetrieveContactAccountContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsAccountContactsResponse, Contacts.RetrieveContactAccountContactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/accountContacts"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsAccountContactsResponseSchema },
        errorFactory: Contacts.RetrieveContactAccountContactsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Automation Entry Counts
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactAutomationEntryCountsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactAutomationEntryCounts(
    request: Contacts.RetrieveContactAutomationEntryCountsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsAutomationEntryCountsResponse, Contacts.RetrieveContactAutomationEntryCountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/automationEntryCounts"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsAutomationEntryCountsResponseSchema },
        errorFactory: Contacts.RetrieveContactAutomationEntryCountsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Bounce Logs
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactBounceLogsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactBounceLogs(
    request: Contacts.RetrieveContactBounceLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsBounceLogsResponse, Contacts.RetrieveContactBounceLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/bounceLogs"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsBounceLogsResponseSchema },
        errorFactory: Contacts.RetrieveContactBounceLogsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Data
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactData(
    request: Contacts.RetrieveContactDataRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactDataResponse, Contacts.RetrieveContactDataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactData"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactDataResponseSchema },
        errorFactory: Contacts.RetrieveContactDataError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Deals
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactDealsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactDeals(
    request: Contacts.RetrieveContactDealsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsDealsResponse, Contacts.RetrieveContactDealsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/deals"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsDealsResponseSchema },
        errorFactory: Contacts.RetrieveContactDealsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a List of Contact's Deals
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactDealsListError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactDealsList(
    request: Contacts.RetrieveContactDealsListRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactDealsResponse, Contacts.RetrieveContactDealsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactDeals"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactDealsResponseSchema },
        errorFactory: Contacts.RetrieveContactDealsListError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Field Values
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactFieldValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactFieldValues(
    request: Contacts.RetrieveContactFieldValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsFieldValuesResponse, Contacts.RetrieveContactFieldValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/fieldValues"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsFieldValuesResponseSchema },
        errorFactory: Contacts.RetrieveContactFieldValuesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts List of Geo-ips
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactGeoIpsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactGeoIps(
    request: Contacts.RetrieveContactGeoIpsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsGeoIpsResponse, Contacts.RetrieveContactGeoIpsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/geoIps"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsGeoIpsResponseSchema },
        errorFactory: Contacts.RetrieveContactGeoIpsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Goals
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactGoalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactGoals(
    request: Contacts.RetrieveContactGoalsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactGoalsResponse, Contacts.RetrieveContactGoalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactGoals"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactGoalsResponseSchema },
        errorFactory: Contacts.RetrieveContactGoalsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's List Memberships
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactListMembershipsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactListMemberships(
    request: Contacts.RetrieveContactListMembershipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactListsResponse, Contacts.RetrieveContactListMembershipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactLists"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactListsResponseSchema },
        errorFactory: Contacts.RetrieveContactListMembershipsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contact's Logs
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactLogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactLogs(
    request: Contacts.RetrieveContactLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsContactLogsResponse, Contacts.RetrieveContactLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/contactLogs"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsContactLogsResponseSchema },
        errorFactory: Contacts.RetrieveContactLogsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Notes
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactNotesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactNotes(
    request: Contacts.RetrieveContactNotesRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsNotesResponse, Contacts.RetrieveContactNotesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/notes"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsNotesResponseSchema },
        errorFactory: Contacts.RetrieveContactNotesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Organization
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactOrganizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactOrganization(
    request: Contacts.RetrieveContactOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsOrganizationResponse, Contacts.RetrieveContactOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/organization"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsOrganizationResponseSchema },
        errorFactory: Contacts.RetrieveContactOrganizationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Plus Append
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactPlusAppendError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactPlusAppend(
    request: Contacts.RetrieveContactPlusAppendRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsPlusAppendResponse, Contacts.RetrieveContactPlusAppendError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/plusAppend"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsPlusAppendResponseSchema },
        errorFactory: Contacts.RetrieveContactPlusAppendError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Contacts Tracking Logs
   *
   * @returns 200
   *
   * @throws {@link Contacts.RetrieveContactTrackingLogsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveContactTrackingLogs(
    request: Contacts.RetrieveContactTrackingLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsTrackingLogsResponse, Contacts.RetrieveContactTrackingLogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contacts/{id}/trackingLogs"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contactsTrackingLogsResponseSchema },
        errorFactory: Contacts.RetrieveContactTrackingLogsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Sync a Contact's Data
   *
   * @returns 201
   *
   * @throws {@link Contacts.SyncAContactsDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  syncAContactsData(
    request: Contacts.SyncAContactsDataRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactSyncResponse, Contacts.SyncAContactsDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact/sync"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactSyncRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactSyncResponseSchema },
        errorFactory: Contacts.SyncAContactsDataError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.UpdateAContactNewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAContactNew(
    request: Contacts.UpdateAContactNewRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactsResponseUpdateAContactNew, Contacts.UpdateAContactNewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactsRequestUpdateAContactNewSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactsResponseUpdateAContactNewSchema },
        errorFactory: Contacts.UpdateAContactNewError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Secondary Contact
   *
   * @remarks
   * Update an existing secondary contact
   *
   * @returns 200
   *
   * @throws {@link Contacts.UpdateASecondaryContactError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateASecondaryContact(
    request: Contacts.UpdateASecondaryContactRequest,
    options?: RequestOptions,
  ): ApiPromise<ContactDealsResponseUpdateASecondaryContactWithDeals, Contacts.UpdateASecondaryContactError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contactDeals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactDealsRequestUpdateASecondaryContactSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactDealsResponseUpdateASecondaryContactWithDealsSchema },
        errorFactory: Contacts.UpdateASecondaryContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update List Status for a Contact
   *
   * @remarks
   * Subscribe a contact to a list or unsubscribe a contact from a list.
   *
   * @returns 200
   *
   * @throws {@link Contacts.UpdateListStatusForContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateListStatusForContact(
    request: Contacts.UpdateListStatusForContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ContactListsResponse, Contacts.UpdateListStatusForContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contactLists"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactListsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: contactListsResponseSchema },
        errorFactory: Contacts.UpdateListStatusForContactError,
      },
      options,
    );
  }
}

export namespace Contacts {
  export type CreateANewContactRequest = {
    body?: ContactsRequest;
  };

  export class CreateANewContactError extends ApiError {
    declare readonly payload:
      | Declared<"contacts404ErrorModel", Contacts404ErrorModel>
      | Declared<"contacts422ErrorCreateANewContact", Contacts422ErrorCreateANewContact>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateANewContactError> = [
      {
        on: 404,
        kind: "contacts404ErrorModel",
        decode: { kind: "json", schema: contacts404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "contacts422ErrorCreateANewContact",
        decode: { kind: "json", schema: contacts422ErrorCreateANewContactSchema },
      },
    ];
  }

  export type CreateASecondaryContactRequest = {
    body?: ContactDealsRequest;
  };

  export class CreateASecondaryContactError extends ApiError {
    declare readonly payload: Declared<"contactDeals422ErrorModel", ContactDeals422ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<CreateASecondaryContactError> = [
      {
        on: 422,
        kind: "contactDeals422ErrorModel",
        decode: { kind: "json", schema: contactDeals422ErrorModelSchema },
      },
    ];
  }

  export type CreateContactTagRequest = {
    body?: ContactTagsRequest;
  };

  export class CreateContactTagError extends ApiError {
    declare readonly payload:
      | Declared<"contactTags404ErrorCreateContactTag", ContactTags404ErrorCreateContactTag>
      | Declared<"contactTags422ErrorCreateContactTag", ContactTags422ErrorCreateContactTag>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactTagError> = [
      {
        on: 404,
        kind: "contactTags404ErrorCreateContactTag",
        decode: { kind: "json", schema: contactTags404ErrorCreateContactTagSchema },
      },
      {
        on: 422,
        kind: "contactTags422ErrorCreateContactTag",
        decode: { kind: "json", schema: contactTags422ErrorCreateContactTagSchema },
      },
    ];
  }

  export type CreateNewContactautomationRequest = {
    body?: ContactAutomationsRequest;
  };

  export class CreateNewContactautomationError extends ApiError {
    declare readonly payload:
      | Declared<"contactAutomations403ErrorModel", ContactAutomations403ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNewContactautomationError> = [
      {
        on: 403,
        kind: "contactAutomations403ErrorModel",
        decode: { kind: "json", schema: contactAutomations403ErrorModelSchema },
      },
    ];
  }

  export type DeleteAContactautomationRequest = {
    /** ID of the contactAutomation to delete */
    id: number;
  };

  export class DeleteAContactautomationError extends ApiError {
    declare readonly payload:
      | Declared<"contactAutomations403ErrorModel", ContactAutomations403ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAContactautomationError> = [
      {
        on: 403,
        kind: "contactAutomations403ErrorModel",
        decode: { kind: "json", schema: contactAutomations403ErrorModelSchema },
      },
    ];
  }

  export type DeleteASecondaryContactRequest = {
    /** Secondary Contact's id */
    id: number;
  };

  export class DeleteASecondaryContactError extends ApiError {
    declare readonly payload: Declared<"contactDeals404ErrorModel", ContactDeals404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteASecondaryContactError> = [
      {
        on: 404,
        kind: "contactDeals404ErrorModel",
        decode: { kind: "json", schema: contactDeals404ErrorModelSchema },
      },
    ];
  }

  export type DeleteContactRequest = {
    /** The contact id */
    id: number;
  };

  export class DeleteContactError extends ApiError {
    declare readonly payload: Declared<"contacts404ErrorModel", Contacts404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactError> = [
      {
        on: 404,
        kind: "contacts404ErrorModel",
        decode: { kind: "json", schema: contacts404ErrorModelSchema },
      },
    ];
  }

  export type GetContactRequest = {
    /** ID of the contact */
    id: number;
  };

  export class GetContactError extends ApiError {
    declare readonly payload: Declared<"contacts404ErrorModel", Contacts404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<GetContactError> = [
      {
        on: 404,
        kind: "contacts404ErrorModel",
        decode: { kind: "json", schema: contacts404ErrorModelSchema },
      },
    ];
  }

  export type GetContactsTrackingLogseventsRequest = {
    /** The Contact's ID */
    contactId: string;
  };

  export type ListAllContactautomationsForContactRequest = {
    /** ID of the contact to receive automations for */
    id: number;
  };

  export class ListAllContactautomationsForContactError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactAutomations404ErrorListAllContactautomationsForContact",
          ContactsContactAutomations404ErrorListAllContactautomationsForContact
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAllContactautomationsForContactError> = [
      {
        on: 404,
        kind: "contactsContactAutomations404ErrorListAllContactautomationsForContact",
        decode: {
          kind: "json",
          schema: contactsContactAutomations404ErrorListAllContactautomationsForContactSchema,
        },
      },
    ];
  }

  export type ListAllContactsRequest = {
    /**
     * Filter contacts by ID. Can be repeated for multiple IDs. Example: ids[]=1&ids[]=2&ids[]=42
     */
    ids?: string;
    /** Email address of the contact you want to get */
    email?: string;
    /** Filter contacts that contain the given value in the email address */
    emailLike?: string;
    /** Exclude from the response the contact with the given ID */
    exclude?: number;
    /** Filter contacts associated with the given form */
    formid?: number;
    /** Only include contacts with an ID greater than the given ID */
    idGreater?: number;
    /** Only include contacts with an ID less than the given ID */
    idLess?: number;
    /** Filter contacts associated with the given list */
    listid?: string;
    /** Filter contacts where the phone number starts with the given value */
    phone?: string;
    /**
     * (Deprecated) Please use Account-Contact end points. Filter contacts associated with the given
     * organization ID
     */
    organization?: number;
    /**
     * Filter contacts that match the given value in the contact names, organization, phone or email
     *
     * @default "null"
     */
    search?: string;
    /**
     * Return only contacts that match a list segment. The first API call within 1 hour or an API
     * call with the param `forceQuery=1` will kick off an new segment request. When the segment
     * results are ready, subsequent API calls without the `forceQuery` param will return contacts
     * that match the segment - timeout 1hr)
     */
    segmentid?: string;
    /** Filter contacts associated with the given automation */
    seriesid?: number;
    /**
     * See [available values](https://developers.activecampaign.com/reference/contact)
     *
     * @default -1
     */
    status?: number;
    /** Filter contacts associated with the given tag */
    tagid?: number;
    /** Filter contacts that were created prior to this date */
    filtersCreatedBefore?: string;
    /** Filter contacts that were created after this date */
    filtersCreatedAfter?: string;
    /** Filter contacts that were updated before this date */
    filtersUpdatedBefore?: string;
    /** Filter contacts that were updated after this date */
    filtersUpdatedAfter?: string;
    /** Filter by contacts in the wait queue of an automation block */
    waitid?: number;
    /** Order contacts by unique ID */
    ordersId?: OrdersId;
    /** Order contacts by creation date */
    ordersCdate?: OrdersCdate;
    /** Order contacts by email */
    ordersEmail?: OrdersEmail;
    /** Order contacts by first name */
    ordersFirstName?: OrdersFirstName;
    /** Order contacts by last name */
    ordersLastName?: OrdersLastName;
    /** Order contacts by full name */
    ordersName?: OrdersName;
    /** Order contacts by score. Must be used in conjunction with the `sortId` parameter */
    ordersScore?: OrdersScore;
    /**
     * Set this to "true" in order to return only contacts that the current user has permissions to
     * see.
     */
    inGroupLists?: string;
    /**
     * If present and equal to 1, a new segment request is kicked off which will return an updated
     * result set. Otherwise, a segmented API request with a consistent sorting will return the same
     * results for 1 hour. Note that re-ordering the results will also cause an updated result set
     * to be returned.
     *
     * @default ForceQuery._0
     */
    forceQuery?: ForceQuery;
    /**
     * If sorting results by a score or custom field, this parameter holds the id of the score or
     * custom field respectively
     */
    sortId?: number;
  };

  export class ListAllContactsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllContactsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllSecondaryContactsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllSecondaryContactsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RemoveAContactsTagRequest = {
    /** The contactTag id */
    id: number;
  };

  export class RemoveAContactsTagError extends ApiError {
    declare readonly payload:
      | Declared<"contactTags404ErrorRemoveAContactsTagModel", ContactTags404ErrorRemoveAContactsTagModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveAContactsTagError> = [
      {
        on: 404,
        kind: "contactTags404ErrorRemoveAContactsTagModel",
        decode: { kind: "json", schema: contactTags404ErrorRemoveAContactsTagModelSchema },
      },
    ];
  }

  export type RetrieveAContactautomationRequest = {
    /** ID of the contactAutomation to retrieve */
    id: number;
  };

  export class RetrieveAContactautomationError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactAutomations404ErrorRetrieveAContactautomation",
          ContactAutomations404ErrorRetrieveAContactautomation
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAContactautomationError> = [
      {
        on: 404,
        kind: "contactAutomations404ErrorRetrieveAContactautomation",
        decode: { kind: "json", schema: contactAutomations404ErrorRetrieveAContactautomationSchema },
      },
    ];
  }

  export type RetrieveAContactsScoreValueRequest = {
    /** id of the Contact */
    id: number;
  };

  export class RetrieveAContactsScoreValueError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsScoreValues404ErrorRetrieveAContactsScoreValue",
          ContactsScoreValues404ErrorRetrieveAContactsScoreValue
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAContactsScoreValueError> = [
      {
        on: 404,
        kind: "contactsScoreValues404ErrorRetrieveAContactsScoreValue",
        decode: { kind: "json", schema: contactsScoreValues404ErrorRetrieveAContactsScoreValueSchema },
      },
    ];
  }

  export type RetrieveASecondaryContactRequest = {
    /** Secondary Contact's id */
    id: number;
  };

  export class RetrieveASecondaryContactError extends ApiError {
    declare readonly payload: Declared<"contactDeals404ErrorModel", ContactDeals404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveASecondaryContactError> = [
      {
        on: 404,
        kind: "contactDeals404ErrorModel",
        decode: { kind: "json", schema: contactDeals404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveContactAccountContactsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactAccountContactsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsAccountContacts404ErrorRetrieveContactAccountContacts",
          ContactsAccountContacts404ErrorRetrieveContactAccountContacts
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactAccountContactsError> = [
      {
        on: 404,
        kind: "contactsAccountContacts404ErrorRetrieveContactAccountContacts",
        decode: { kind: "json", schema: contactsAccountContacts404ErrorRetrieveContactAccountContactsSchema },
      },
    ];
  }

  export type RetrieveContactAutomationEntryCountsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactAutomationEntryCountsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts",
          ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactAutomationEntryCountsError> = [
      {
        on: 404,
        kind: "contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts",
        decode: {
          kind: "json",
          schema: contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCountsSchema,
        },
      },
    ];
  }

  export type RetrieveContactBounceLogsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactBounceLogsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsBounceLogs404ErrorRetrieveContactBounceLogs",
          ContactsBounceLogs404ErrorRetrieveContactBounceLogs
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactBounceLogsError> = [
      {
        on: 404,
        kind: "contactsBounceLogs404ErrorRetrieveContactBounceLogs",
        decode: { kind: "json", schema: contactsBounceLogs404ErrorRetrieveContactBounceLogsSchema },
      },
    ];
  }

  export type RetrieveContactDataRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactDataError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactData404ErrorRetrieveContactData",
          ContactsContactData404ErrorRetrieveContactData
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactDataError> = [
      {
        on: 404,
        kind: "contactsContactData404ErrorRetrieveContactData",
        decode: { kind: "json", schema: contactsContactData404ErrorRetrieveContactDataSchema },
      },
    ];
  }

  export type RetrieveContactDealsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactDealsError extends ApiError {
    declare readonly payload:
      | Declared<"contactsDeals404ErrorRetrieveContactDeals", ContactsDeals404ErrorRetrieveContactDeals>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactDealsError> = [
      {
        on: 404,
        kind: "contactsDeals404ErrorRetrieveContactDeals",
        decode: { kind: "json", schema: contactsDeals404ErrorRetrieveContactDealsSchema },
      },
    ];
  }

  export type RetrieveContactDealsListRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactDealsListError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactDeals404ErrorRetrieveContactDealsList",
          ContactsContactDeals404ErrorRetrieveContactDealsList
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactDealsListError> = [
      {
        on: 404,
        kind: "contactsContactDeals404ErrorRetrieveContactDealsList",
        decode: { kind: "json", schema: contactsContactDeals404ErrorRetrieveContactDealsListSchema },
      },
    ];
  }

  export type RetrieveContactFieldValuesRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactFieldValuesError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsFieldValues404ErrorRetrieveContactFieldValues",
          ContactsFieldValues404ErrorRetrieveContactFieldValues
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactFieldValuesError> = [
      {
        on: 404,
        kind: "contactsFieldValues404ErrorRetrieveContactFieldValues",
        decode: { kind: "json", schema: contactsFieldValues404ErrorRetrieveContactFieldValuesSchema },
      },
    ];
  }

  export type RetrieveContactGeoIpsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactGeoIpsError extends ApiError {
    declare readonly payload:
      | Declared<"contactsGeoIps404ErrorRetrieveContactGeoIps", ContactsGeoIps404ErrorRetrieveContactGeoIps>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactGeoIpsError> = [
      {
        on: 404,
        kind: "contactsGeoIps404ErrorRetrieveContactGeoIps",
        decode: { kind: "json", schema: contactsGeoIps404ErrorRetrieveContactGeoIpsSchema },
      },
    ];
  }

  export type RetrieveContactGoalsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactGoalsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactGoals404ErrorRetrieveContactGoals",
          ContactsContactGoals404ErrorRetrieveContactGoals
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactGoalsError> = [
      {
        on: 404,
        kind: "contactsContactGoals404ErrorRetrieveContactGoals",
        decode: { kind: "json", schema: contactsContactGoals404ErrorRetrieveContactGoalsSchema },
      },
    ];
  }

  export type RetrieveContactListMembershipsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactListMembershipsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactLists404ErrorRetrieveContactListMemberships",
          ContactsContactLists404ErrorRetrieveContactListMemberships
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactListMembershipsError> = [
      {
        on: 404,
        kind: "contactsContactLists404ErrorRetrieveContactListMemberships",
        decode: { kind: "json", schema: contactsContactLists404ErrorRetrieveContactListMembershipsSchema },
      },
    ];
  }

  export type RetrieveContactLogsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactLogsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsContactLogs404ErrorRetrieveContactLogs",
          ContactsContactLogs404ErrorRetrieveContactLogs
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactLogsError> = [
      {
        on: 404,
        kind: "contactsContactLogs404ErrorRetrieveContactLogs",
        decode: { kind: "json", schema: contactsContactLogs404ErrorRetrieveContactLogsSchema },
      },
    ];
  }

  export type RetrieveContactNotesRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactNotesError extends ApiError {
    declare readonly payload:
      | Declared<"contactsNotes404ErrorRetrieveContactNotes", ContactsNotes404ErrorRetrieveContactNotes>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactNotesError> = [
      {
        on: 404,
        kind: "contactsNotes404ErrorRetrieveContactNotes",
        decode: { kind: "json", schema: contactsNotes404ErrorRetrieveContactNotesSchema },
      },
    ];
  }

  export type RetrieveContactOrganizationRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsOrganization404ErrorRetrieveContactOrganization",
          ContactsOrganization404ErrorRetrieveContactOrganization
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactOrganizationError> = [
      {
        on: 404,
        kind: "contactsOrganization404ErrorRetrieveContactOrganization",
        decode: { kind: "json", schema: contactsOrganization404ErrorRetrieveContactOrganizationSchema },
      },
    ];
  }

  export type RetrieveContactPlusAppendRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactPlusAppendError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsPlusAppend404ErrorRetrieveContactPlusAppend",
          ContactsPlusAppend404ErrorRetrieveContactPlusAppend
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactPlusAppendError> = [
      {
        on: 404,
        kind: "contactsPlusAppend404ErrorRetrieveContactPlusAppend",
        decode: { kind: "json", schema: contactsPlusAppend404ErrorRetrieveContactPlusAppendSchema },
      },
    ];
  }

  export type RetrieveContactTrackingLogsRequest = {
    /** ID of the contact */
    id: number;
  };

  export class RetrieveContactTrackingLogsError extends ApiError {
    declare readonly payload:
      | Declared<
          "contactsTrackingLogs404ErrorRetrieveContactTrackingLogs",
          ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveContactTrackingLogsError> = [
      {
        on: 404,
        kind: "contactsTrackingLogs404ErrorRetrieveContactTrackingLogs",
        decode: { kind: "json", schema: contactsTrackingLogs404ErrorRetrieveContactTrackingLogsSchema },
      },
    ];
  }

  export type SyncAContactsDataRequest = {
    body?: ContactSyncRequest;
  };

  export class SyncAContactsDataError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<SyncAContactsDataError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateAContactNewRequest = {
    /** ID of the contact to update */
    id: number;
    body?: ContactsRequestUpdateAContactNew;
  };

  export class UpdateAContactNewError extends ApiError {
    declare readonly payload: Declared<"contacts404ErrorModel", Contacts404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAContactNewError> = [
      {
        on: 404,
        kind: "contacts404ErrorModel",
        decode: { kind: "json", schema: contacts404ErrorModelSchema },
      },
    ];
  }

  export type UpdateASecondaryContactRequest = {
    /** Secondary Contact's id */
    id: number;
    body?: ContactDealsRequestUpdateASecondaryContact;
  };

  export class UpdateASecondaryContactError extends ApiError {
    declare readonly payload:
      | Declared<"contactDeals404ErrorModel", ContactDeals404ErrorModel>
      | Declared<"contactDeals422ErrorModel", ContactDeals422ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateASecondaryContactError> = [
      {
        on: 404,
        kind: "contactDeals404ErrorModel",
        decode: { kind: "json", schema: contactDeals404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "contactDeals422ErrorModel",
        decode: { kind: "json", schema: contactDeals422ErrorModelSchema },
      },
    ];
  }

  export type UpdateListStatusForContactRequest = {
    body?: ContactListsRequest;
  };

  export class UpdateListStatusForContactError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateListStatusForContactError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
