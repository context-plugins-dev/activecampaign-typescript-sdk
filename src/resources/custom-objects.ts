import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  customObjectsRecordsExternal400ErrorDeleteARecordByExternalIdSchema,
  type CustomObjectsRecordsExternal400ErrorDeleteARecordByExternalId,
} from "../models/custom-objects-records-external400-error-delete-arecord-by-external-id.js";
import {
  customObjectsRecordsRequestSchema,
  type CustomObjectsRecordsRequest,
} from "../models/custom-objects-records-request.js";
import {
  customObjectsRecordsResponseCreateOrUpdateRecordSchema,
  type CustomObjectsRecordsResponseCreateOrUpdateRecord,
} from "../models/custom-objects-records-response-create-or-update-record.js";
import {
  customObjectsRecordsResponseGetASingleRecordSchema,
  type CustomObjectsRecordsResponseGetASingleRecord,
} from "../models/custom-objects-records-response-get-asingle-record.js";
import {
  customObjectsRecordsResponseSchema,
  type CustomObjectsRecordsResponse,
} from "../models/custom-objects-records-response.js";
import {
  customObjectsRecords400ErrorModelSchema,
  type CustomObjectsRecords400ErrorModel,
} from "../models/custom-objects-records400-error-model.js";
import {
  customObjectsRecords404ErrorListRecordsCreatedFromASchemaSchema,
  type CustomObjectsRecords404ErrorListRecordsCreatedFromASchema,
} from "../models/custom-objects-records404-error-list-records-created-from-aschema.js";
import {
  customObjectsRecords422ErrorCreateOrUpdateRecordSchema,
  type CustomObjectsRecords422ErrorCreateOrUpdateRecord,
} from "../models/custom-objects-records422-error-create-or-update-record.js";
import {
  customObjectsSchemasChildResponseSchema,
  type CustomObjectsSchemasChildResponse,
} from "../models/custom-objects-schemas-child-response.js";
import {
  customObjectsSchemasPublicRequestSchema,
  type CustomObjectsSchemasPublicRequest,
} from "../models/custom-objects-schemas-public-request.js";
import {
  customObjectsSchemasPublicResponseSchema,
  type CustomObjectsSchemasPublicResponse,
} from "../models/custom-objects-schemas-public-response.js";
import {
  customObjectsSchemasRequestUpdateASchemaSchema,
  type CustomObjectsSchemasRequestUpdateASchema,
} from "../models/custom-objects-schemas-request-update-aschema.js";
import {
  customObjectsSchemasRequestSchema,
  type CustomObjectsSchemasRequest,
} from "../models/custom-objects-schemas-request.js";
import {
  customObjectsSchemasResponseUpdateASchemaSchema,
  type CustomObjectsSchemasResponseUpdateASchema,
} from "../models/custom-objects-schemas-response-update-aschema.js";
import {
  customObjectsSchemasResponseWithSchemaSchema,
  type CustomObjectsSchemasResponseWithSchema,
} from "../models/custom-objects-schemas-response-with-schema.js";
import {
  customObjectsSchemasResponseSchema,
  type CustomObjectsSchemasResponse,
} from "../models/custom-objects-schemas-response.js";
import {
  customObjectsSchemas404ErrorModelSchema,
  type CustomObjectsSchemas404ErrorModel,
} from "../models/custom-objects-schemas404-error-model.js";
import {
  customObjectsSchemas422ErrorUpdateASchemaSchema,
  type CustomObjectsSchemas422ErrorUpdateASchema,
} from "../models/custom-objects-schemas422-error-update-aschema.js";
import {
  customObjectsSchemasFieldsResponseDeleteAField1Schema,
  type CustomObjectsSchemasFieldsResponseDeleteAField1,
} from "../models/unions/custom-objects-schemas-fields-response-delete-afield1.js";
import {
  customObjectsSchemasResponseCreateASchemaSchema,
  type CustomObjectsSchemasResponseCreateASchema,
} from "../models/unions/custom-objects-schemas-response-create-aschema.js";
import type { Servers } from "../servers.js";

export class CustomObjects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Child Schema
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.CreateAChildSchemaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAChildSchema(
    request: CustomObjects.CreateAChildSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasChildResponse, CustomObjects.CreateAChildSchemaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/customObjects/schemas/{id}/child"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasChildResponseSchema },
        errorFactory: CustomObjects.CreateAChildSchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Public Schema
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.CreateAPublicSchemaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAPublicSchema(
    request: CustomObjects.CreateAPublicSchemaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasPublicResponse, CustomObjects.CreateAPublicSchemaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/customObjects/schemas/public"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customObjectsSchemasPublicRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasPublicResponseSchema },
        errorFactory: CustomObjects.CreateAPublicSchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Schema
   *
   * @returns 201
   *
   * @throws {@link CustomObjects.CreateASchemaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createASchema(
    request: CustomObjects.CreateASchemaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasResponseWithSchema, CustomObjects.CreateASchemaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/customObjects/schemas"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customObjectsSchemasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasResponseWithSchemaSchema },
        errorFactory: CustomObjects.CreateASchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create or Update Record
   *
   * @returns 201
   *
   * @throws {@link CustomObjects.CreateOrUpdateRecordError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOrUpdateRecord(
    request: CustomObjects.CreateOrUpdateRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsRecordsResponseCreateOrUpdateRecord, CustomObjects.CreateOrUpdateRecordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/customObjects/records/{schemaId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "schemaId", value: request.schemaId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customObjectsRecordsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: customObjectsRecordsResponseCreateOrUpdateRecordSchema },
        errorFactory: CustomObjects.CreateOrUpdateRecordError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Field
   *
   * @remarks
   * Deleting a schema field is an irreversible process.
   *
   * Assuming a valid `202 Accepted` response is received, any associated field data on associated
   * records will immediately be unavailable to the user. There may be a small delay if record
   * requests are in the midst of processing when the field delete request is issued.
   *
   * The deleted field id will *not* be immediately recycled for reuse. Users are encouraged to
   * leverage the `?showFields=all` query parameter when programmatically creating new schema
   * fields, to ensure field id uniqueness. Fields that have been deleted will contain a `status:
   * marked_for_deletion` attribute.
   *
   * The field delete operation is only permitted for admin users. Field deletion is not permitted
   * on public or child schemas (private schemas only).
   *
   * @returns 202
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAField1(
    request: CustomObjects.DeleteAField1Request,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasFieldsResponseDeleteAField1, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/customObjects/schemas/{schemaId}/fields/{fieldId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "schemaId", value: request.schemaId, schema: s.string() },
          { name: "fieldId", value: request.fieldId, schema: s.string() },
        ],
        query: [{ name: "showFields", value: request.showFields, schema: s.defaulted(s.string(), "all") }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasFieldsResponseDeleteAField1Schema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Record by Id
   *
   * @returns 202
   *
   * @throws {@link CustomObjects.DeleteARecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteARecord(
    request: CustomObjects.DeleteARecordRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, CustomObjects.DeleteARecordError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/customObjects/records/{schemaId}/{recordId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "schemaId", value: request.schemaId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: CustomObjects.DeleteARecordError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Record by External ID
   *
   * @returns 202
   *
   * @throws {@link CustomObjects.DeleteARecordByExternalIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteARecordByExternalId(
    request: CustomObjects.DeleteARecordByExternalIdRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, CustomObjects.DeleteARecordByExternalIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/customObjects/records/{schemaId}/external/{externalId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "schemaId", value: request.schemaId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: CustomObjects.DeleteARecordByExternalIdError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Schema
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.DeleteASchemaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteASchema(
    request: CustomObjects.DeleteASchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, CustomObjects.DeleteASchemaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/customObjects/schemas/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: CustomObjects.DeleteASchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get a Record by Id
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.GetASingleRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getASingleRecord(
    request: CustomObjects.GetASingleRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsRecordsResponseGetASingleRecord, CustomObjects.GetASingleRecordError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customObjects/records/{schemaId}/{recordId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "schemaId", value: request.schemaId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsRecordsResponseGetASingleRecordSchema },
        errorFactory: CustomObjects.GetASingleRecordError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Schemas
   *
   * @remarks
   * Retrieve all schemas available within an account.
   *
   * Users are encouraged to leverage the `?showFields=all` query parameter when programmatically
   * creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will
   * contain a `status: marked_for_deletion` attribute.
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.ListAllSchemasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllSchemas(
    request: CustomObjects.ListAllSchemasRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasResponse, CustomObjects.ListAllSchemasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customObjects/schemas"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "orders", value: request.orders, schema: s.optional(s.array(s.string())) },
          { name: "filters", value: request.filters, schema: s.optional(s.string()) },
          { name: "showFields", value: request.showFields, schema: s.defaulted(s.string(), "all") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasResponseSchema },
        errorFactory: CustomObjects.ListAllSchemasError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List Records by Schema
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.ListRecordsCreatedFromASchemaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecordsCreatedFromASchema(
    request: CustomObjects.ListRecordsCreatedFromASchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsRecordsResponse, CustomObjects.ListRecordsCreatedFromASchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customObjects/records/{schemaId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "schemaId", value: request.schemaId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "filters", value: request.filters, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsRecordsResponseSchema },
        errorFactory: CustomObjects.ListRecordsCreatedFromASchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Schema
   *
   * @remarks
   * Retrieve a specific schema by id.
   *
   * Users are encouraged to leverage the `?showFields=all` query parameter when programmatically
   * creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will
   * contain a `status: marked_for_deletion` attribute.
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.RetrieveASchemaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveASchema(
    request: CustomObjects.RetrieveASchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasResponseWithSchema, CustomObjects.RetrieveASchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customObjects/schemas/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "showFields", value: request.showFields, schema: s.defaulted(s.string(), "all") }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasResponseWithSchemaSchema },
        errorFactory: CustomObjects.RetrieveASchemaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Schema
   *
   * @remarks
   * Make an update to a given schema.
   *
   * To delete a schema field, reference the field delete endpoint:
   * https://developers.activecampaign.com/reference/delete-a-field-1
   *
   * Users are encouraged to leverage the `?showFields=all` query parameter when programmatically
   * creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will
   * contain a `status: marked_for_deletion` attribute.
   *
   * @returns 200
   *
   * @throws {@link CustomObjects.UpdateASchemaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateASchema(
    request: CustomObjects.UpdateASchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomObjectsSchemasResponseUpdateASchema, CustomObjects.UpdateASchemaError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/customObjects/schemas/{schemaId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "schemaId", value: request.schemaId, schema: s.string() }],
        query: [{ name: "showFields", value: request.showFields, schema: s.defaulted(s.string(), "all") }],
        headers: [
          { name: "validateOnly", value: request.validateOnly, schema: s.defaulted(s.boolean(), false) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customObjectsSchemasRequestUpdateASchemaSchema)),
        },
      },
      {
        success: { kind: "json", schema: customObjectsSchemasResponseUpdateASchemaSchema },
        errorFactory: CustomObjects.UpdateASchemaError,
      },
      options,
    );
  }
}

export namespace CustomObjects {
  export type CreateAChildSchemaRequest = {
    /** Id of the parent schema the new child schema will extend */
    id: string;
  };

  export class CreateAChildSchemaError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAChildSchemaError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateAPublicSchemaRequest = {
    body?: CustomObjectsSchemasPublicRequest;
  };

  export class CreateAPublicSchemaError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAPublicSchemaError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateASchemaRequest = {
    body?: CustomObjectsSchemasRequest;
  };

  export class CreateASchemaError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsSchemasResponseCreateASchema", CustomObjectsSchemasResponseCreateASchema>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateASchemaError> = [
      {
        on: 422,
        kind: "customObjectsSchemasResponseCreateASchema",
        decode: { kind: "json", schema: customObjectsSchemasResponseCreateASchemaSchema },
      },
    ];
  }

  export type CreateOrUpdateRecordRequest = {
    /** ID of schema */
    schemaId: string;
    body?: CustomObjectsRecordsRequest;
  };

  export class CreateOrUpdateRecordError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsRecords400ErrorModel", CustomObjectsRecords400ErrorModel>
      | Declared<
          "customObjectsRecords422ErrorCreateOrUpdateRecord",
          CustomObjectsRecords422ErrorCreateOrUpdateRecord
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOrUpdateRecordError> = [
      {
        on: 400,
        kind: "customObjectsRecords400ErrorModel",
        decode: { kind: "json", schema: customObjectsRecords400ErrorModelSchema },
      },
      {
        on: 422,
        kind: "customObjectsRecords422ErrorCreateOrUpdateRecord",
        decode: { kind: "json", schema: customObjectsRecords422ErrorCreateOrUpdateRecordSchema },
      },
    ];
  }

  export type DeleteAField1Request = {
    /** Schema ID of the field to be deleted */
    schemaId: string;
    /** Field ID of the field to be deleted */
    fieldId: string;
    /**
     * Toggle which fields are shown in the response body of a schema (if there hidden due to e.g.
     * recently being deleted). Omit this parameter entirely to hide fields by default.
     *
     * @default "all"
     */
    showFields?: string;
  };

  export type DeleteARecordRequest = {
    /** ID of schema */
    schemaId: string;
    /** ID of record */
    recordId: string;
  };

  export class DeleteARecordError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsRecords400ErrorModel", CustomObjectsRecords400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteARecordError> = [
      {
        on: 400,
        kind: "customObjectsRecords400ErrorModel",
        decode: { kind: "json", schema: customObjectsRecords400ErrorModelSchema },
      },
    ];
  }

  export type DeleteARecordByExternalIdRequest = {
    /** ID of schema */
    schemaId: string;
    /** External ID of record */
    externalId: string;
  };

  export class DeleteARecordByExternalIdError extends ApiError {
    declare readonly payload:
      | Declared<
          "customObjectsRecordsExternal400ErrorDeleteARecordByExternalId",
          CustomObjectsRecordsExternal400ErrorDeleteARecordByExternalId
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteARecordByExternalIdError> = [
      {
        on: 400,
        kind: "customObjectsRecordsExternal400ErrorDeleteARecordByExternalId",
        decode: { kind: "json", schema: customObjectsRecordsExternal400ErrorDeleteARecordByExternalIdSchema },
      },
    ];
  }

  export type DeleteASchemaRequest = {
    /** Id of schema to delete */
    id: string;
  };

  export class DeleteASchemaError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsSchemas404ErrorModel", CustomObjectsSchemas404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteASchemaError> = [
      {
        on: 404,
        kind: "customObjectsSchemas404ErrorModel",
        decode: { kind: "json", schema: customObjectsSchemas404ErrorModelSchema },
      },
    ];
  }

  export type GetASingleRecordRequest = {
    /** ID of schema */
    schemaId: string;
    /** ID of record */
    recordId: string;
  };

  export class GetASingleRecordError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsRecords400ErrorModel", CustomObjectsRecords400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetASingleRecordError> = [
      {
        on: 400,
        kind: "customObjectsRecords400ErrorModel",
        decode: { kind: "json", schema: customObjectsRecords400ErrorModelSchema },
      },
    ];
  }

  export type ListAllSchemasRequest = {
    /** The number of schemas to retrieve for each API call. Maximum value is 100. @default 20 */
    limit?: number;
    /** Offset index of items to return @default 0 */
    offset?: number;
    /** Array of sorting criteria to fetch items */
    orders?: string[];
    /** Filters schemas by different criteria */
    filters?: string;
    /**
     * Toggle which fields are shown in the response body of a schema (if there hidden due to e.g.
     * recently being deleted). Omit this parameter entirely to hide fields by default.
     *
     * @default "all"
     */
    showFields?: string;
  };

  export class ListAllSchemasError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllSchemasError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListRecordsCreatedFromASchemaRequest = {
    /** ID of schema */
    schemaId: string;
    /** The number of records to return for each call. Maximum value is 100. @default 20 */
    limit?: number;
    /** Offset index of records to return @default 0 */
    offset?: number;
    /**
     * Use ?filters[relationships.{your-contact-relationship}][eq]={contactId} to filter records to
     * a specific contact.
     */
    filters?: string[];
  };

  export class ListRecordsCreatedFromASchemaError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsRecords400ErrorModel", CustomObjectsRecords400ErrorModel>
      | Declared<
          "customObjectsRecords404ErrorListRecordsCreatedFromASchema",
          CustomObjectsRecords404ErrorListRecordsCreatedFromASchema
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecordsCreatedFromASchemaError> = [
      {
        on: 400,
        kind: "customObjectsRecords400ErrorModel",
        decode: { kind: "json", schema: customObjectsRecords400ErrorModelSchema },
      },
      {
        on: 404,
        kind: "customObjectsRecords404ErrorListRecordsCreatedFromASchema",
        decode: { kind: "json", schema: customObjectsRecords404ErrorListRecordsCreatedFromASchemaSchema },
      },
    ];
  }

  export type RetrieveASchemaRequest = {
    /** Id of the Schema */
    id: string;
    /**
     * Toggle which fields are shown in the response body of a schema (if there hidden due to e.g.
     * recently being deleted). Omit this parameter entirely to hide fields by default.
     *
     * @default "all"
     */
    showFields?: string;
  };

  export class RetrieveASchemaError extends ApiError {
    declare readonly payload:
      | Declared<"customObjectsSchemas404ErrorModel", CustomObjectsSchemas404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveASchemaError> = [
      {
        on: 404,
        kind: "customObjectsSchemas404ErrorModel",
        decode: { kind: "json", schema: customObjectsSchemas404ErrorModelSchema },
      },
    ];
  }

  export type UpdateASchemaRequest = {
    /** Id of Schema being updated */
    schemaId: string;
    /**
     * Toggle which fields are shown in the response body of a schema (if there hidden due to e.g.
     * recently being deleted). Omit this parameter entirely to hide fields by default.
     *
     * @default "all"
     */
    showFields?: string;
    /**
     * When set to `true` the API will validate the schema update without saving changes
     *
     * @default false
     */
    validateOnly?: boolean;
    body?: CustomObjectsSchemasRequestUpdateASchema;
  };

  export class UpdateASchemaError extends ApiError {
    declare readonly payload:
      | Declared<"error404", unknown>
      | Declared<"customObjectsSchemas422ErrorUpdateASchema", CustomObjectsSchemas422ErrorUpdateASchema>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateASchemaError> = [
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      {
        on: 422,
        kind: "customObjectsSchemas422ErrorUpdateASchema",
        decode: { kind: "json", schema: customObjectsSchemas422ErrorUpdateASchemaSchema },
      },
    ];
  }
}
