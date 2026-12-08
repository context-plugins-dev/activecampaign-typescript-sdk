import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  fieldOptionBulkRequestSchema,
  type FieldOptionBulkRequest,
} from "../models/field-option-bulk-request.js";
import {
  fieldOptionBulkResponseSchema,
  type FieldOptionBulkResponse,
} from "../models/field-option-bulk-response.js";
import {
  fieldOptionBulk422ErrorCreateCustomFieldOptionsSchema,
  type FieldOptionBulk422ErrorCreateCustomFieldOptions,
} from "../models/field-option-bulk422-error-create-custom-field-options.js";
import { fieldRelsRequestSchema, type FieldRelsRequest } from "../models/field-rels-request.js";
import { fieldRelsResponseSchema, type FieldRelsResponse } from "../models/field-rels-response.js";
import {
  fieldRels403ErrorModelSchema,
  type FieldRels403ErrorModel,
} from "../models/field-rels403-error-model.js";
import {
  fieldValuesRequestUpdateACustomFieldValueForContactSchema,
  type FieldValuesRequestUpdateACustomFieldValueForContact,
} from "../models/field-values-request-update-acustom-field-value-for-contact.js";
import { fieldValuesRequestSchema, type FieldValuesRequest } from "../models/field-values-request.js";
import {
  fieldValuesResponseListAllCustomFieldValuesSchema,
  type FieldValuesResponseListAllCustomFieldValues,
} from "../models/field-values-response-list-all-custom-field-values.js";
import {
  fieldValuesResponseRetrieveAFieldvaluesSchema,
  type FieldValuesResponseRetrieveAFieldvalues,
} from "../models/field-values-response-retrieve-afieldvalues.js";
import {
  fieldValuesResponseUpdateACustomFieldValueForContactSchema,
  type FieldValuesResponseUpdateACustomFieldValueForContact,
} from "../models/field-values-response-update-acustom-field-value-for-contact.js";
import { fieldValuesResponseSchema, type FieldValuesResponse } from "../models/field-values-response.js";
import {
  fieldValues403ErrorModelSchema,
  type FieldValues403ErrorModel,
} from "../models/field-values403-error-model.js";
import {
  fieldsRequestUpdateAFieldSchema,
  type FieldsRequestUpdateAField,
} from "../models/fields-request-update-afield.js";
import { fieldsRequestSchema, type FieldsRequest } from "../models/fields-request.js";
import {
  fieldsResponseRetrieveACustomFieldContactSchema,
  type FieldsResponseRetrieveACustomFieldContact,
} from "../models/fields-response-retrieve-acustom-field-contact.js";
import {
  fieldsResponseUpdateAFieldSchema,
  type FieldsResponseUpdateAField,
} from "../models/fields-response-update-afield.js";
import { fieldsResponseSchema, type FieldsResponse } from "../models/fields-response.js";
import { fields403ErrorModelSchema, type Fields403ErrorModel } from "../models/fields403-error-model.js";
import {
  fields404ErrorDeleteAFieldSchema,
  type Fields404ErrorDeleteAField,
} from "../models/fields404-error-delete-afield.js";
import {
  fieldsResponseCreateAContactCustomFieldOneOfSchema,
  type FieldsResponseCreateAContactCustomFieldOneOf,
} from "../models/unions/fields-response-create-acontact-custom-field-one-of.js";
import type { Servers } from "../servers.js";

export class Fields {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Custom Field
   *
   * @returns 201
   *
   * @throws {@link Fields.CreateAContactCustomFieldError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAContactCustomField(
    request: Fields.CreateAContactCustomFieldRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldsResponse, Fields.CreateAContactCustomFieldError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/fields"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => fieldsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: fieldsResponseSchema },
        errorFactory: Fields.CreateAContactCustomFieldError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Relationship to List(s)
   *
   * @returns 201
   *
   * @throws {@link Fields.CreateACustomFieldRelationshipToListsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createACustomFieldRelationshipToLists(
    request: Fields.CreateACustomFieldRelationshipToListsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldRelsResponse, Fields.CreateACustomFieldRelationshipToListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/fieldRels"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => fieldRelsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: fieldRelsResponseSchema },
        errorFactory: Fields.CreateACustomFieldRelationshipToListsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create Custom Field Options
   *
   * @returns 201
   *
   * @throws {@link Fields.CreateCustomFieldOptionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomFieldOptions(
    request: Fields.CreateCustomFieldOptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldOptionBulkResponse, Fields.CreateCustomFieldOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/fieldOption/bulk"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fieldOptionBulkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: fieldOptionBulkResponseSchema },
        errorFactory: Fields.CreateCustomFieldOptionsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Fields.CreateFieldvalueError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFieldvalue(
    request: Fields.CreateFieldvalueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldValuesResponse, Fields.CreateFieldvalueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/fieldValues"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fieldValuesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: fieldValuesResponseSchema },
        errorFactory: Fields.CreateFieldvalueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field Relationship to List(s)
   *
   * @returns 200
   *
   * @throws {@link Fields.DeleteACustomFieldRelationshipToListsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteACustomFieldRelationshipToLists(
    request: Fields.DeleteACustomFieldRelationshipToListsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Fields.DeleteACustomFieldRelationshipToListsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/fieldRels/{fieldRelId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "fieldRelId", value: request.fieldRelId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Fields.DeleteACustomFieldRelationshipToListsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Fields.DeleteAFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAField(
    request: Fields.DeleteAFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Fields.DeleteAFieldError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/fields/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Fields.DeleteAFieldError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Fields.DeleteAFieldvalue1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAFieldvalue1(
    request: Fields.DeleteAFieldvalue1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Fields.DeleteAFieldvalue1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/fieldValues/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Fields.DeleteAFieldvalue1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Custom Field Values
   *
   * @returns 200
   *
   * @throws {@link Fields.ListAllCustomFieldValuesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCustomFieldValues(
    request: Fields.ListAllCustomFieldValuesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldValuesResponseListAllCustomFieldValues, Fields.ListAllCustomFieldValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fieldValues"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[fieldid]", value: request.filtersFieldid, schema: s.optional(s.string()) },
          { name: "filters[val]", value: request.filtersVal, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fieldValuesResponseListAllCustomFieldValuesSchema },
        errorFactory: Fields.ListAllCustomFieldValuesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get a Custom Field by ID
   *
   * @returns 200
   *
   * @throws {@link Fields.RetrieveACustomFieldContactError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACustomFieldContact(
    request: Fields.RetrieveACustomFieldContactRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldsResponseRetrieveACustomFieldContact, Fields.RetrieveACustomFieldContactError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fields/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fieldsResponseRetrieveACustomFieldContactSchema },
        errorFactory: Fields.RetrieveACustomFieldContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Fields.RetrieveAFieldvaluesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAFieldvalues(
    request: Fields.RetrieveAFieldvaluesRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldValuesResponseRetrieveAFieldvalues, Fields.RetrieveAFieldvaluesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fieldValues/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fieldValuesResponseRetrieveAFieldvaluesSchema },
        errorFactory: Fields.RetrieveAFieldvaluesError,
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
  retrieveFields(
    request: Fields.RetrieveFieldsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FieldsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/fields"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "filters[perstag]", value: request.filtersPerstag, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fieldsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field Value for Contact
   *
   * @returns 200
   *
   * @throws {@link Fields.UpdateACustomFieldValueForContactError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACustomFieldValueForContact(
    request: Fields.UpdateACustomFieldValueForContactRequest,
    options?: RequestOptions,
  ): ApiPromise<
    FieldValuesResponseUpdateACustomFieldValueForContact,
    Fields.UpdateACustomFieldValueForContactError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/fieldValues/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fieldValuesRequestUpdateACustomFieldValueForContactSchema)),
        },
      },
      {
        success: { kind: "json", schema: fieldValuesResponseUpdateACustomFieldValueForContactSchema },
        errorFactory: Fields.UpdateACustomFieldValueForContactError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Fields.UpdateAFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAField(
    request: Fields.UpdateAFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldsResponseUpdateAField, Fields.UpdateAFieldError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/fields/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fieldsRequestUpdateAFieldSchema)),
        },
      },
      {
        success: { kind: "json", schema: fieldsResponseUpdateAFieldSchema },
        errorFactory: Fields.UpdateAFieldError,
      },
      options,
    );
  }
}

export namespace Fields {
  export type CreateAContactCustomFieldRequest = {
    body?: FieldsRequest;
  };

  export class CreateAContactCustomFieldError extends ApiError {
    declare readonly payload:
      | Declared<"fields403ErrorModel", Fields403ErrorModel>
      | Declared<"fieldsResponseCreateAContactCustomFieldOneOf", FieldsResponseCreateAContactCustomFieldOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAContactCustomFieldError> = [
      { on: 403, kind: "fields403ErrorModel", decode: { kind: "json", schema: fields403ErrorModelSchema } },
      {
        on: 422,
        kind: "fieldsResponseCreateAContactCustomFieldOneOf",
        decode: { kind: "json", schema: fieldsResponseCreateAContactCustomFieldOneOfSchema },
      },
    ];
  }

  export type CreateACustomFieldRelationshipToListsRequest = {
    body?: FieldRelsRequest;
  };

  export class CreateACustomFieldRelationshipToListsError extends ApiError {
    declare readonly payload: Declared<"fieldRels403ErrorModel", FieldRels403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<CreateACustomFieldRelationshipToListsError> = [
      {
        on: 403,
        kind: "fieldRels403ErrorModel",
        decode: { kind: "json", schema: fieldRels403ErrorModelSchema },
      },
    ];
  }

  export type CreateCustomFieldOptionsRequest = {
    body?: FieldOptionBulkRequest;
  };

  export class CreateCustomFieldOptionsError extends ApiError {
    declare readonly payload:
      | Declared<
          "fieldOptionBulk422ErrorCreateCustomFieldOptions",
          FieldOptionBulk422ErrorCreateCustomFieldOptions
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomFieldOptionsError> = [
      {
        on: 422,
        kind: "fieldOptionBulk422ErrorCreateCustomFieldOptions",
        decode: { kind: "json", schema: fieldOptionBulk422ErrorCreateCustomFieldOptionsSchema },
      },
    ];
  }

  export type CreateFieldvalueRequest = {
    body?: FieldValuesRequest;
  };

  export class CreateFieldvalueError extends ApiError {
    declare readonly payload: Declared<"fieldValues403ErrorModel", FieldValues403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFieldvalueError> = [
      {
        on: 403,
        kind: "fieldValues403ErrorModel",
        decode: { kind: "json", schema: fieldValues403ErrorModelSchema },
      },
    ];
  }

  export type DeleteACustomFieldRelationshipToListsRequest = {
    /** Field relationship ID to be deleted */
    fieldRelId: number;
  };

  export class DeleteACustomFieldRelationshipToListsError extends ApiError {
    declare readonly payload: Declared<"fieldRels403ErrorModel", FieldRels403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteACustomFieldRelationshipToListsError> = [
      {
        on: 403,
        kind: "fieldRels403ErrorModel",
        decode: { kind: "json", schema: fieldRels403ErrorModelSchema },
      },
    ];
  }

  export type DeleteAFieldRequest = {
    /** ID of the field option to delete */
    id: number;
  };

  export class DeleteAFieldError extends ApiError {
    declare readonly payload: Declared<"fields404ErrorDeleteAField", Fields404ErrorDeleteAField> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAFieldError> = [
      {
        on: 404,
        kind: "fields404ErrorDeleteAField",
        decode: { kind: "json", schema: fields404ErrorDeleteAFieldSchema },
      },
    ];
  }

  export type DeleteAFieldvalue1Request = {
    /** ID of the fieldValue to delete */
    id: number;
  };

  export class DeleteAFieldvalue1Error extends ApiError {
    declare readonly payload: Declared<"fieldValues403ErrorModel", FieldValues403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAFieldvalue1Error> = [
      {
        on: 403,
        kind: "fieldValues403ErrorModel",
        decode: { kind: "json", schema: fieldValues403ErrorModelSchema },
      },
    ];
  }

  export type ListAllCustomFieldValuesRequest = {
    /** ID of the field the value belongs to. */
    filtersFieldid?: string;
    /** Value of the custom field for a specific contact */
    filtersVal?: string;
  };

  export class ListAllCustomFieldValuesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllCustomFieldValuesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveACustomFieldContactRequest = {
    /** ID of the field to retrieve */
    id: number;
  };

  export class RetrieveACustomFieldContactError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveACustomFieldContactError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAFieldvaluesRequest = {
    /** ID of the fieldValue to retrieve */
    id: string;
  };

  export class RetrieveAFieldvaluesError extends ApiError {
    declare readonly payload: Declared<"fieldValues403ErrorModel", FieldValues403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAFieldvaluesError> = [
      {
        on: 403,
        kind: "fieldValues403ErrorModel",
        decode: { kind: "json", schema: fieldValues403ErrorModelSchema },
      },
    ];
  }

  export type RetrieveFieldsRequest = {
    /** The number of fields returned per request. @default 100 */
    limit?: number;
    /** The custom field's persistant tag to filter by (Ex: CUSTOMER_GROUP) */
    filtersPerstag?: string;
  };

  export type UpdateACustomFieldValueForContactRequest = {
    /** ID of the fieldValue to update */
    id: string;
    body?: FieldValuesRequestUpdateACustomFieldValueForContact;
  };

  export class UpdateACustomFieldValueForContactError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateACustomFieldValueForContactError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateAFieldRequest = {
    /** ID of the field to update */
    id: number;
    body?: FieldsRequestUpdateAField;
  };

  export class UpdateAFieldError extends ApiError {
    declare readonly payload: Declared<"fields403ErrorModel", Fields403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAFieldError> = [
      { on: 403, kind: "fields403ErrorModel", decode: { kind: "json", schema: fields403ErrorModelSchema } },
    ];
  }
}
