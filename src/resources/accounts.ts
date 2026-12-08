import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accountContactsRequestSchema,
  type AccountContactsRequest,
} from "../models/account-contacts-request.js";
import {
  accountContactsResponseListAllAssociations1Schema,
  type AccountContactsResponseListAllAssociations1,
} from "../models/account-contacts-response-list-all-associations1.js";
import {
  accountContactsResponseRetrieveAnAssociationSchema,
  type AccountContactsResponseRetrieveAnAssociation,
} from "../models/account-contacts-response-retrieve-an-association.js";
import {
  accountContactsResponseUpdateAnAssociation1Schema,
  type AccountContactsResponseUpdateAnAssociation1,
} from "../models/account-contacts-response-update-an-association1.js";
import {
  accountContactsResponseSchema,
  type AccountContactsResponse,
} from "../models/account-contacts-response.js";
import {
  accountContacts404ErrorModelSchema,
  type AccountContacts404ErrorModel,
} from "../models/account-contacts404-error-model.js";
import {
  accountContacts422ErrorCreateAnAccount1Schema,
  type AccountContacts422ErrorCreateAnAccount1,
} from "../models/account-contacts422-error-create-an-account1.js";
import {
  accountCustomFieldDataBulkCreateRequestSchema,
  type AccountCustomFieldDataBulkCreateRequest,
} from "../models/account-custom-field-data-bulk-create-request.js";
import {
  accountCustomFieldDataBulkCreateResponseSchema,
  type AccountCustomFieldDataBulkCreateResponse,
} from "../models/account-custom-field-data-bulk-create-response.js";
import {
  accountCustomFieldDataBulkUpdateRequestSchema,
  type AccountCustomFieldDataBulkUpdateRequest,
} from "../models/account-custom-field-data-bulk-update-request.js";
import {
  accountCustomFieldDataBulkUpdateResponseSchema,
  type AccountCustomFieldDataBulkUpdateResponse,
} from "../models/account-custom-field-data-bulk-update-response.js";
import {
  accountCustomFieldDataRequestUpdateACustomFieldValueSchema,
  type AccountCustomFieldDataRequestUpdateACustomFieldValue,
} from "../models/account-custom-field-data-request-update-acustom-field-value.js";
import {
  accountCustomFieldDataRequestSchema,
  type AccountCustomFieldDataRequest,
} from "../models/account-custom-field-data-request.js";
import {
  accountCustomFieldDataResponseDeleteACustomFieldValueSchema,
  type AccountCustomFieldDataResponseDeleteACustomFieldValue,
} from "../models/account-custom-field-data-response-delete-acustom-field-value.js";
import {
  accountCustomFieldDataResponseListAllCustomFieldValues2Schema,
  type AccountCustomFieldDataResponseListAllCustomFieldValues2,
} from "../models/account-custom-field-data-response-list-all-custom-field-values2.js";
import {
  accountCustomFieldDataResponseRetrieveACustomFieldValueSchema,
  type AccountCustomFieldDataResponseRetrieveACustomFieldValue,
} from "../models/account-custom-field-data-response-retrieve-acustom-field-value.js";
import {
  accountCustomFieldDataResponseUpdateACustomFieldValueSchema,
  type AccountCustomFieldDataResponseUpdateACustomFieldValue,
} from "../models/account-custom-field-data-response-update-acustom-field-value.js";
import {
  accountCustomFieldDataResponseSchema,
  type AccountCustomFieldDataResponse,
} from "../models/account-custom-field-data-response.js";
import {
  accountCustomFieldData404ErrorModelSchema,
  type AccountCustomFieldData404ErrorModel,
} from "../models/account-custom-field-data404-error-model.js";
import {
  accountCustomFieldMetaRequestUpdateACustomFieldSchema,
  type AccountCustomFieldMetaRequestUpdateACustomField,
} from "../models/account-custom-field-meta-request-update-acustom-field.js";
import {
  accountCustomFieldMetaRequestSchema,
  type AccountCustomFieldMetaRequest,
} from "../models/account-custom-field-meta-request.js";
import {
  accountCustomFieldMetaResponseDeleteACustomFieldSchema,
  type AccountCustomFieldMetaResponseDeleteACustomField,
} from "../models/account-custom-field-meta-response-delete-acustom-field.js";
import {
  accountCustomFieldMetaResponseListAllCustomFieldsMetaSchema,
  type AccountCustomFieldMetaResponseListAllCustomFieldsMeta,
} from "../models/account-custom-field-meta-response-list-all-custom-fields-meta.js";
import {
  accountCustomFieldMetaResponseSchema,
  type AccountCustomFieldMetaResponse,
} from "../models/account-custom-field-meta-response.js";
import {
  accountCustomFieldMeta404ErrorModelSchema,
  type AccountCustomFieldMeta404ErrorModel,
} from "../models/account-custom-field-meta404-error-model.js";
import {
  accountsBulkDeleteResponseSchema,
  type AccountsBulkDeleteResponse,
} from "../models/accounts-bulk-delete-response.js";
import { accountsNotesRequestSchema, type AccountsNotesRequest } from "../models/accounts-notes-request.js";
import {
  accountsNotesResponseUpdateAAccountNoteSchema,
  type AccountsNotesResponseUpdateAAccountNote,
} from "../models/accounts-notes-response-update-aaccount-note.js";
import {
  accountsNotesResponseSchema,
  type AccountsNotesResponse,
} from "../models/accounts-notes-response.js";
import {
  accountsRequestUpdateAnAccountNewSchema,
  type AccountsRequestUpdateAnAccountNew,
} from "../models/accounts-request-update-an-account-new.js";
import { accountsRequestSchema, type AccountsRequest } from "../models/accounts-request.js";
import {
  accountsResponseRetrieveAnAccountSchema,
  type AccountsResponseRetrieveAnAccount,
} from "../models/accounts-response-retrieve-an-account.js";
import { accountsResponseSchema, type AccountsResponse } from "../models/accounts-response.js";
import {
  accounts422ErrorCreateAnAccountNewSchema,
  type Accounts422ErrorCreateAnAccountNew,
} from "../models/accounts422-error-create-an-account-new.js";
import type { Servers } from "../servers.js";

export class Accounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Bulk Create a Custom Account Field Value
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkCreateACustomAccountFieldValue(
    request: Accounts.BulkCreateACustomAccountFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldDataBulkCreateResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accountCustomFieldData/bulkCreate"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldDataBulkCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataBulkCreateResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Delete Accounts
   *
   * @remarks
   * Delete an existing account
   *
   * @returns 200
   *
   * @throws {@link Accounts.BulkDeleteAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkDeleteAccounts(
    request: Accounts.BulkDeleteAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountsBulkDeleteResponse, Accounts.BulkDeleteAccountsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/accounts/bulk_delete"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "[]ids", value: request.ids, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountsBulkDeleteResponseSchema },
        errorFactory: Accounts.BulkDeleteAccountsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Update a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkUpdateACustomAccountFieldValue(
    request: Accounts.BulkUpdateACustomAccountFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldDataBulkUpdateResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/accountCustomFieldData/bulkUpdate"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldDataBulkUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataBulkUpdateResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createACustomFieldValue(
    request: Accounts.CreateACustomFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldDataResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accountCustomFieldData"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Accounts.CreateACustomfieldmetaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createACustomfieldmeta(
    request: Accounts.CreateACustomfieldmetaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldMetaResponse, Accounts.CreateACustomfieldmetaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accountCustomFieldMeta"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldMetaRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldMetaResponseSchema },
        errorFactory: Accounts.CreateACustomfieldmetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create an Association
   *
   * @remarks
   * Create a new account association
   *
   * @returns 201
   *
   * @throws {@link Accounts.CreateAnAccount1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAnAccount1(
    request: Accounts.CreateAnAccount1Request = {},
    options?: RequestOptions,
  ): ApiPromise<AccountContactsResponse, Accounts.CreateAnAccount1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accountContacts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountContactsResponseSchema },
        errorFactory: Accounts.CreateAnAccount1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create an Account
   *
   * @remarks
   * Create a new account
   *
   * @returns 201
   *
   * @throws {@link Accounts.CreateAnAccountNewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAnAccountNew(
    request: Accounts.CreateAnAccountNewRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountsResponse, Accounts.CreateAnAccountNewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accounts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => accountsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: accountsResponseSchema },
        errorFactory: Accounts.CreateAnAccountNewError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create an Account Note
   *
   * @remarks
   * Create a new note for an account
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAnAccountNote(
    request: Accounts.CreateAnAccountNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsNotesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/accounts/{id}/notes"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountsNotesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountsNotesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Accounts.DeleteACustomFieldError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteACustomField(
    request: Accounts.DeleteACustomFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldMetaResponseDeleteACustomField, Accounts.DeleteACustomFieldError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/accountCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldMetaResponseDeleteACustomFieldSchema },
        errorFactory: Accounts.DeleteACustomFieldError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Accounts.DeleteACustomFieldValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteACustomFieldValue(
    request: Accounts.DeleteACustomFieldValueRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AccountCustomFieldDataResponseDeleteACustomFieldValue,
    Accounts.DeleteACustomFieldValueError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/accountCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataResponseDeleteACustomFieldValueSchema },
        errorFactory: Accounts.DeleteACustomFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete an Account
   *
   * @remarks
   * Delete an existing account
   *
   * @returns 200
   *
   * @throws {@link Accounts.DeleteAnAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnAccount(
    request: Accounts.DeleteAnAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Accounts.DeleteAnAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/accounts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Accounts.DeleteAnAccountError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete an Association
   *
   * @remarks
   * Delete an existing account association
   *
   * @returns 200
   *
   * @throws {@link Accounts.DeleteAnAssociation1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnAssociation1(
    request: Accounts.DeleteAnAssociation1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Accounts.DeleteAnAssociation1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/accountContacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Accounts.DeleteAnAssociation1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Accounts
   *
   * @remarks
   * Retrieve all existing account
   *
   * @returns 200
   *
   * @throws {@link Accounts.ListAllAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllAccounts(
    request: Accounts.ListAllAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Accounts.ListAllAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accounts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "count_deals", value: request.countDeals, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Accounts.ListAllAccountsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Associations
   *
   * @remarks
   * Retrieve all existing account association
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllAssociations1(
    request: Accounts.ListAllAssociations1Request = {},
    options?: RequestOptions,
  ): ApiPromise<AccountContactsResponseListAllAssociations1, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountContacts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[contact]", value: request.filtersContact, schema: s.optional(s.int()) },
          { name: "filters[account]", value: request.filtersAccount, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountContactsResponseListAllAssociations1Schema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Custom Field Values
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCustomFieldValues2(
    request: Accounts.ListAllCustomFieldValues2Request = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldDataResponseListAllCustomFieldValues2, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountCustomFieldData"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          {
            name: "filters[customerAccountId]",
            value: request.filtersCustomerAccountId,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataResponseListAllCustomFieldValues2Schema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Custom Fields
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCustomFieldsMeta(
    request: Accounts.ListAllCustomFieldsMetaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldMetaResponseListAllCustomFieldsMeta, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountCustomFieldMeta"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldMetaResponseListAllCustomFieldsMetaSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Accounts.RetrieveACustomFieldMetaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACustomFieldMeta(
    request: Accounts.RetrieveACustomFieldMetaRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldMetaResponse, Accounts.RetrieveACustomFieldMetaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldMetaResponseSchema },
        errorFactory: Accounts.RetrieveACustomFieldMetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Accounts.RetrieveACustomFieldValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACustomFieldValue(
    request: Accounts.RetrieveACustomFieldValueRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AccountCustomFieldDataResponseRetrieveACustomFieldValue,
    Accounts.RetrieveACustomFieldValueError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataResponseRetrieveACustomFieldValueSchema },
        errorFactory: Accounts.RetrieveACustomFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Account
   *
   * @remarks
   * Retrieve an existing account
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAnAccount(
    request: Accounts.RetrieveAnAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsResponseRetrieveAnAccount, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accounts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountsResponseRetrieveAnAccountSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Association
   *
   * @remarks
   * Retrieve an existing account association
   *
   * @returns 200
   *
   * @throws {@link Accounts.RetrieveAnAssociationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAnAssociation(
    request: Accounts.RetrieveAnAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountContactsResponseRetrieveAnAssociation, Accounts.RetrieveAnAssociationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/accountContacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountContactsResponseRetrieveAnAssociationSchema },
        errorFactory: Accounts.RetrieveAnAssociationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Account Note
   *
   * @remarks
   * Update an existing note for a account
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAAccountNote(
    request: Accounts.UpdateAAccountNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsNotesResponseUpdateAAccountNote, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/accounts/{id}/notes/{noteid}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "noteid", value: request.noteid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountsNotesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountsNotesResponseUpdateAAccountNoteSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Accounts.UpdateACustomFieldError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACustomField(
    request: Accounts.UpdateACustomFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountCustomFieldMetaResponse, Accounts.UpdateACustomFieldError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/accountCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldMetaRequestUpdateACustomFieldSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldMetaResponseSchema },
        errorFactory: Accounts.UpdateACustomFieldError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Accounts.UpdateACustomFieldValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACustomFieldValue(
    request: Accounts.UpdateACustomFieldValueRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AccountCustomFieldDataResponseUpdateACustomFieldValue,
    Accounts.UpdateACustomFieldValueError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/accountCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountCustomFieldDataRequestUpdateACustomFieldValueSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountCustomFieldDataResponseUpdateACustomFieldValueSchema },
        errorFactory: Accounts.UpdateACustomFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Account
   *
   * @remarks
   * Update an existing account
   *
   * @returns 200
   *
   * @throws {@link Accounts.UpdateAnAccountNewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnAccountNew(
    request: Accounts.UpdateAnAccountNewRequest,
    options?: RequestOptions,
  ): ApiPromise<AccountsResponse, Accounts.UpdateAnAccountNewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/accounts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountsRequestUpdateAnAccountNewSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountsResponseSchema },
        errorFactory: Accounts.UpdateAnAccountNewError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Association
   *
   * @remarks
   * Update an existing account association
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnAssociation1(
    request: Accounts.UpdateAnAssociation1Request,
    options?: RequestOptions,
  ): ApiPromise<AccountContactsResponseUpdateAnAssociation1, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/accountContacts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accountContactsResponseUpdateAnAssociation1Schema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Accounts {
  export type BulkCreateACustomAccountFieldValueRequest = {
    body?: AccountCustomFieldDataBulkCreateRequest;
  };

  export type BulkDeleteAccountsRequest = {
    /** An integer id of the account to be deleted */
    ids?: number;
  };

  export class BulkDeleteAccountsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<BulkDeleteAccountsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type BulkUpdateACustomAccountFieldValueRequest = {
    body?: AccountCustomFieldDataBulkUpdateRequest;
  };

  export type CreateACustomFieldValueRequest = {
    body?: AccountCustomFieldDataRequest;
  };

  export type CreateACustomfieldmetaRequest = {
    body?: AccountCustomFieldMetaRequest;
  };

  export class CreateACustomfieldmetaError extends ApiError {
    declare readonly payload: Declared<"error422", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<CreateACustomfieldmetaError> = [
      { on: 422, kind: "error422", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateAnAccount1Request = {
    body?: AccountContactsRequest;
  };

  export class CreateAnAccount1Error extends ApiError {
    declare readonly payload:
      | Declared<"accountContacts422ErrorCreateAnAccount1", AccountContacts422ErrorCreateAnAccount1>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnAccount1Error> = [
      {
        on: 422,
        kind: "accountContacts422ErrorCreateAnAccount1",
        decode: { kind: "json", schema: accountContacts422ErrorCreateAnAccount1Schema },
      },
    ];
  }

  export type CreateAnAccountNewRequest = {
    body?: AccountsRequest;
  };

  export class CreateAnAccountNewError extends ApiError {
    declare readonly payload:
      | Declared<"accounts422ErrorCreateAnAccountNew", Accounts422ErrorCreateAnAccountNew>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnAccountNewError> = [
      {
        on: 422,
        kind: "accounts422ErrorCreateAnAccountNew",
        decode: { kind: "json", schema: accounts422ErrorCreateAnAccountNewSchema },
      },
    ];
  }

  export type CreateAnAccountNoteRequest = {
    /** Account's id to assign new note to */
    id: string;
    body?: AccountsNotesRequest;
  };

  export type DeleteACustomFieldRequest = {
    /** ID of the field to delete */
    id: number;
  };

  export class DeleteACustomFieldError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldMeta404ErrorModel", AccountCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteACustomFieldError> = [
      {
        on: 404,
        kind: "accountCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type DeleteACustomFieldValueRequest = {
    /** ID of the dealCustomFieldData to retrieve */
    id: number;
  };

  export class DeleteACustomFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldData404ErrorModel", AccountCustomFieldData404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteACustomFieldValueError> = [
      {
        on: 404,
        kind: "accountCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldData404ErrorModelSchema },
      },
    ];
  }

  export type DeleteAnAccountRequest = {
    /** Account's id */
    id: number;
  };

  export class DeleteAnAccountError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnAccountError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteAnAssociation1Request = {
    /** Association's ID */
    id: number;
  };

  export class DeleteAnAssociation1Error extends ApiError {
    declare readonly payload:
      | Declared<"accountContacts404ErrorModel", AccountContacts404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnAssociation1Error> = [
      {
        on: 404,
        kind: "accountContacts404ErrorModel",
        decode: { kind: "json", schema: accountContacts404ErrorModelSchema },
      },
    ];
  }

  export type ListAllAccountsRequest = {
    /** Search by name */
    search?: string;
    /**
     * Whether to compute the contactCount and dealCount counts for the number of contacts/deals
     * associated with each account. Set it to true to include the right counts. If set to false or
     * omitted from the call, then contactCount and dealCount will not be counted and be simply
     * displayed as 0.
     */
    countDeals?: boolean;
  };

  export class ListAllAccountsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllAccountsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllAssociations1Request = {
    /** Filter by Contact ID */
    filtersContact?: number;
    /** Filter by Account ID */
    filtersAccount?: number;
  };

  export type ListAllCustomFieldValues2Request = {
    /** Filter results by a specific account (note that Id uses a capital I) */
    filtersCustomerAccountId?: string;
  };

  export type ListAllCustomFieldsMetaRequest = {
    /** The number of fields returned per request. @default 100 */
    limit?: number;
  };

  export type RetrieveACustomFieldMetaRequest = {
    /** ID of the field to retrieve */
    id: number;
  };

  export class RetrieveACustomFieldMetaError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldMeta404ErrorModel", AccountCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveACustomFieldMetaError> = [
      {
        on: 404,
        kind: "accountCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveACustomFieldValueRequest = {
    /** ID of the dealCustomFieldData to retrieve */
    id: number;
  };

  export class RetrieveACustomFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldData404ErrorModel", AccountCustomFieldData404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveACustomFieldValueError> = [
      {
        on: 404,
        kind: "accountCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldData404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveAnAccountRequest = {
    /** Account's ID */
    id: number;
  };

  export type RetrieveAnAssociationRequest = {
    /** Association's ID */
    id: number;
  };

  export class RetrieveAnAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accountContacts404ErrorModel", AccountContacts404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAnAssociationError> = [
      {
        on: 404,
        kind: "accountContacts404ErrorModel",
        decode: { kind: "json", schema: accountContacts404ErrorModelSchema },
      },
    ];
  }

  export type UpdateAAccountNoteRequest = {
    /** Account's id to assign new note to */
    id: string;
    /** Account note's id to update */
    noteid: string;
    body?: AccountsNotesRequest;
  };

  export type UpdateACustomFieldRequest = {
    /** ID of the custom field to update */
    id: number;
    body?: AccountCustomFieldMetaRequestUpdateACustomField;
  };

  export class UpdateACustomFieldError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldMeta404ErrorModel", AccountCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateACustomFieldError> = [
      {
        on: 404,
        kind: "accountCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type UpdateACustomFieldValueRequest = {
    /** ID of the custom fields value to update */
    id: number;
    body?: AccountCustomFieldDataRequestUpdateACustomFieldValue;
  };

  export class UpdateACustomFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<"accountCustomFieldData404ErrorModel", AccountCustomFieldData404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateACustomFieldValueError> = [
      {
        on: 404,
        kind: "accountCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: accountCustomFieldData404ErrorModelSchema },
      },
    ];
  }

  export type UpdateAnAccountNewRequest = {
    /** Account's id */
    id: number;
    body?: AccountsRequestUpdateAnAccountNew;
  };

  export class UpdateAnAccountNewError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnAccountNewError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateAnAssociation1Request = {
    /** Association's ID */
    id: number;
    body?: AccountContactsRequest;
  };
}
