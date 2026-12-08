import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  personalizationsLockResponseSchema,
  type PersonalizationsLockResponse,
} from "../models/personalizations-lock-response.js";
import {
  personalizationsRequestSchema,
  type PersonalizationsRequest,
} from "../models/personalizations-request.js";
import {
  personalizationsResponseCreateVariableSchema,
  type PersonalizationsResponseCreateVariable,
} from "../models/personalizations-response-create-variable.js";
import {
  personalizationsResponseEditVariableSchema,
  type PersonalizationsResponseEditVariable,
} from "../models/personalizations-response-edit-variable.js";
import {
  personalizationsResponseRetrieveVariableSchema,
  type PersonalizationsResponseRetrieveVariable,
} from "../models/personalizations-response-retrieve-variable.js";
import {
  personalizationsResponseSchema,
  type PersonalizationsResponse,
} from "../models/personalizations-response.js";
import {
  personalizationsUnlockResponseSchema,
  type PersonalizationsUnlockResponse,
} from "../models/personalizations-unlock-response.js";
import {
  personalizations400ErrorDeleteVariableSchema,
  type Personalizations400ErrorDeleteVariable,
} from "../models/personalizations400-error-delete-variable.js";
import {
  personalizations404ErrorModelSchema,
  type Personalizations404ErrorModel,
} from "../models/personalizations404-error-model.js";
import type { Servers } from "../servers.js";

export class Personalizations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Bulk Delete Variables
   *
   * @remarks
   * Bulk delete personalization variables
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkDeleteVariables(
    request: Personalizations.BulkDeleteVariablesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/personalizations/bulkdelete"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "ids", value: request.ids, schema: s.optional(s.string()) }],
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
   * ActiveCampaign Create a Variable
   *
   * @remarks
   * Create a personalization variable
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVariable(
    request: Personalizations.CreateVariableRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsResponseCreateVariable, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/personalizations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => personalizationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: personalizationsResponseCreateVariableSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Variable
   *
   * @remarks
   * Delete a personalization variable
   *
   * @returns 200
   *
   * @throws {@link Personalizations.DeleteVariableError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVariable(
    request: Personalizations.DeleteVariableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Personalizations.DeleteVariableError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/personalizations/{variableID}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "variableID", value: request.variableId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Personalizations.DeleteVariableError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Edit a Variable
   *
   * @remarks
   * Edit a personalization variable
   *
   * @returns 200
   *
   * @throws {@link Personalizations.EditVariableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  editVariable(
    request: Personalizations.EditVariableRequest,
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsResponseEditVariable, Personalizations.EditVariableError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/personalizations/{variableID}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "variableID", value: request.variableId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => personalizationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: personalizationsResponseEditVariableSchema },
        errorFactory: Personalizations.EditVariableError,
      },
      options,
    );
  }

  /**
   * Get {personalization id}lock
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPersonalizationIdLock(
    request: Personalizations.GetPersonalizationIdLockRequest,
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsLockResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/personalizations/{variableID}/lock"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "variableID", value: request.variableId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: personalizationsLockResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List Variables
   *
   * @remarks
   * Retrieve a list of personalization variables
   *
   * @returns 200
   *
   * @throws {@link Personalizations.ListVariablesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVariables(
    request: Personalizations.ListVariablesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsResponse, Personalizations.ListVariablesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/personalizations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "orders[format]", value: request.ordersFormat, schema: s.optional(s.string()) },
          { name: "orders[tag]", value: request.ordersTag, schema: s.optional(s.string()) },
          { name: "orders[name]", value: request.ordersName, schema: s.optional(s.string()) },
          { name: "orders[content]", value: request.ordersContent, schema: s.optional(s.string()) },
          { name: "filter[name]", value: request.filterName, schema: s.optional(s.string()) },
          { name: "filter[tag]", value: request.filterTag, schema: s.optional(s.string()) },
          { name: "filter[listName]", value: request.filterListName, schema: s.optional(s.string()) },
          { name: "filter[content]", value: request.filterContent, schema: s.optional(s.string()) },
          { name: "filter[format]", value: request.filterFormat, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: personalizationsResponseSchema },
        errorFactory: Personalizations.ListVariablesError,
      },
      options,
    );
  }

  /**
   * Patch new endpoint
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchNewEndpoint(
    request: Personalizations.PatchNewEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsUnlockResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/personalizations/{variableID}/unlock"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "variableID", value: request.variableId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: personalizationsUnlockResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Variable
   *
   * @remarks
   * Retrieve an individual personalization variable
   *
   * @returns 200
   *
   * @throws {@link Personalizations.RetrieveVariableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveVariable(
    request: Personalizations.RetrieveVariableRequest,
    options?: RequestOptions,
  ): ApiPromise<PersonalizationsResponseRetrieveVariable, Personalizations.RetrieveVariableError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/personalizations/{variableID}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "variableID", value: request.variableId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: personalizationsResponseRetrieveVariableSchema },
        errorFactory: Personalizations.RetrieveVariableError,
      },
      options,
    );
  }
}

export namespace Personalizations {
  export type BulkDeleteVariablesRequest = {
    /** List of variables to be deleted, ie: 1,2,3 */
    ids?: string;
  };

  export type CreateVariableRequest = {
    body?: PersonalizationsRequest;
  };

  export type DeleteVariableRequest = {
    /** ID (int) of personalization/variable */
    variableId: number;
  };

  export class DeleteVariableError extends ApiError {
    declare readonly payload:
      | Declared<"personalizations400ErrorDeleteVariable", Personalizations400ErrorDeleteVariable>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVariableError> = [
      {
        on: 400,
        kind: "personalizations400ErrorDeleteVariable",
        decode: { kind: "json", schema: personalizations400ErrorDeleteVariableSchema },
      },
    ];
  }

  export type EditVariableRequest = {
    /** ID (int) of personalization/variable */
    variableId: number;
    body?: PersonalizationsRequest;
  };

  export class EditVariableError extends ApiError {
    declare readonly payload:
      | Declared<"personalizations404ErrorModel", Personalizations404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<EditVariableError> = [
      {
        on: 404,
        kind: "personalizations404ErrorModel",
        decode: { kind: "json", schema: personalizations404ErrorModelSchema },
      },
    ];
  }

  export type GetPersonalizationIdLockRequest = {
    variableId: string;
  };

  export type ListVariablesRequest = {
    /** Order variables by format (ASC/DESC) */
    ordersFormat?: string;
    /** Order variables by tag (ASC/DESC) */
    ordersTag?: string;
    /** Order variables by name (ASC/DESC) */
    ordersName?: string;
    /** Order variables by content (ASC/DESC) */
    ordersContent?: string;
    /** Filter by variable name */
    filterName?: string;
    /** Filter by variable tag */
    filterTag?: string;
    /** Filter by name of list */
    filterListName?: string;
    /** Contents of variable */
    filterContent?: string;
    /** Filter by tag format (html, text) */
    filterFormat?: string;
    /** Result limit (Default: 20) @default 20 */
    limit?: number;
  };

  export class ListVariablesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListVariablesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type PatchNewEndpointRequest = {
    variableId: string;
  };

  export type RetrieveVariableRequest = {
    /** ID (int) of variable */
    variableId: number;
  };

  export class RetrieveVariableError extends ApiError {
    declare readonly payload:
      | Declared<"personalizations404ErrorModel", Personalizations404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveVariableError> = [
      {
        on: 404,
        kind: "personalizations404ErrorModel",
        decode: { kind: "json", schema: personalizations404ErrorModelSchema },
      },
    ];
  }
}
