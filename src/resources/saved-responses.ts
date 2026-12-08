import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  savedResponsesRequestUpdateASavedResponseSchema,
  type SavedResponsesRequestUpdateASavedResponse,
} from "../models/saved-responses-request-update-asaved-response.js";
import {
  savedResponsesRequestSchema,
  type SavedResponsesRequest,
} from "../models/saved-responses-request.js";
import {
  savedResponsesResponseGetASavedresponseSchema,
  type SavedResponsesResponseGetASavedresponse,
} from "../models/saved-responses-response-get-asavedresponse.js";
import {
  savedResponsesResponseListAllSavedResponsesSchema,
  type SavedResponsesResponseListAllSavedResponses,
} from "../models/saved-responses-response-list-all-saved-responses.js";
import {
  savedResponsesResponseUpdateASavedResponseSchema,
  type SavedResponsesResponseUpdateASavedResponse,
} from "../models/saved-responses-response-update-asaved-response.js";
import {
  savedResponsesResponseSchema,
  type SavedResponsesResponse,
} from "../models/saved-responses-response.js";
import {
  savedResponses404ErrorRetrieveASavedresponseSchema,
  type SavedResponses404ErrorRetrieveASavedresponse,
} from "../models/saved-responses404-error-retrieve-asavedresponse.js";
import {
  savedResponses422ErrorSavedResponsesSchema,
  type SavedResponses422ErrorSavedResponses,
} from "../models/saved-responses422-error-saved-responses.js";
import {
  savedResponses422ErrorUpdateASavedResponseModelSchema,
  type SavedResponses422ErrorUpdateASavedResponseModel,
} from "../models/saved-responses422-error-update-asaved-response-model.js";
import type { Servers } from "../servers.js";

export class SavedResponses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Retrieve a Saved Response
   *
   * @returns 200
   *
   * @throws {@link SavedResponses.GetASavedresponseError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getASavedresponse(
    request: SavedResponses.GetASavedresponseRequest,
    options?: RequestOptions,
  ): ApiPromise<SavedResponsesResponseGetASavedresponse, SavedResponses.GetASavedresponseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/savedResponses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: savedResponsesResponseGetASavedresponseSchema },
        errorFactory: SavedResponses.GetASavedresponseError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Saved Responses
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllSavedResponses(
    options?: RequestOptions,
  ): ApiPromise<SavedResponsesResponseListAllSavedResponses, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/savedResponses"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: savedResponsesResponseListAllSavedResponsesSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Saved Response
   *
   * @returns 200
   *
   * @throws {@link SavedResponses.RetrieveASavedresponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveASavedresponse(
    request: SavedResponses.RetrieveASavedresponseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SavedResponses.RetrieveASavedresponseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/savedResponses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SavedResponses.RetrieveASavedresponseError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Saved Response
   *
   * @returns 201
   *
   * @throws {@link SavedResponses.SavedResponsesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  savedResponses(
    request: SavedResponses.SavedResponsesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SavedResponsesResponse, SavedResponses.SavedResponsesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/savedResponses"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => savedResponsesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: savedResponsesResponseSchema },
        errorFactory: SavedResponses.SavedResponsesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Saved Response
   *
   * @returns 200
   *
   * @throws {@link SavedResponses.UpdateASavedResponseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateASavedResponse(
    request: SavedResponses.UpdateASavedResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<SavedResponsesResponseUpdateASavedResponse, SavedResponses.UpdateASavedResponseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/savedResponses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => savedResponsesRequestUpdateASavedResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: savedResponsesResponseUpdateASavedResponseSchema },
        errorFactory: SavedResponses.UpdateASavedResponseError,
      },
      options,
    );
  }
}

export namespace SavedResponses {
  export type GetASavedresponseRequest = {
    /** ID of the saved Response to recieve */
    id: number;
  };

  export class GetASavedresponseError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetASavedresponseError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveASavedresponseRequest = {
    /** ID of the saved response to remove */
    id: number;
  };

  export class RetrieveASavedresponseError extends ApiError {
    declare readonly payload:
      | Declared<"savedResponses404ErrorRetrieveASavedresponse", SavedResponses404ErrorRetrieveASavedresponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveASavedresponseError> = [
      {
        on: 404,
        kind: "savedResponses404ErrorRetrieveASavedresponse",
        decode: { kind: "json", schema: savedResponses404ErrorRetrieveASavedresponseSchema },
      },
    ];
  }

  export type SavedResponsesRequestParams = {
    body?: SavedResponsesRequest;
  };

  export class SavedResponsesError extends ApiError {
    declare readonly payload:
      | Declared<"savedResponses422ErrorSavedResponses", SavedResponses422ErrorSavedResponses>
      | Undeclared;

    static readonly errors: ErrorDecoders<SavedResponsesError> = [
      {
        on: 422,
        kind: "savedResponses422ErrorSavedResponses",
        decode: { kind: "json", schema: savedResponses422ErrorSavedResponsesSchema },
      },
    ];
  }

  export type UpdateASavedResponseRequest = {
    /** ID of the saved response to update */
    id: number;
    body?: SavedResponsesRequestUpdateASavedResponse;
  };

  export class UpdateASavedResponseError extends ApiError {
    declare readonly payload:
      | Declared<
          "savedResponses422ErrorUpdateASavedResponseModel",
          SavedResponses422ErrorUpdateASavedResponseModel
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateASavedResponseError> = [
      {
        on: 422,
        kind: "savedResponses422ErrorUpdateASavedResponseModel",
        decode: { kind: "json", schema: savedResponses422ErrorUpdateASavedResponseModelSchema },
      },
    ];
  }
}
