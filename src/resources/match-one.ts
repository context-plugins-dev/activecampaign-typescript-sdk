import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  errorResponseRootDoSegmentsMatchOneApiSchema,
  type ErrorResponseRootDoSegmentsMatchOneApi,
} from "../models/error-response-root-do-segments-match-one-api.js";
import {
  errorResponse400RootDoSchema,
  type ErrorResponse400RootDo,
} from "../models/error-response400-root-do.js";
import {
  errorResponse404RootDoSchema,
  type ErrorResponse404RootDo,
} from "../models/error-response404-root-do.js";
import { matchResponseRootDoSchema, type MatchResponseRootDo } from "../models/match-response-root-do.js";
import type { Servers } from "../servers.js";

/**
 * Evaluate Contact Id against the provided SegmentId. Returns `true` if Contact matches the given
 * Segment
 */
export class MatchOne {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a Match One Request
   *
   * @returns Segment and Contact evaluation completed
   *
   * @throws {@link MatchOne.CreateMatchOneRequestError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMatchOneRequest(
    request: MatchOne.CreateMatchOneRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchResponseRootDo, MatchOne.CreateMatchOneRequestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/segmentMatch/{segmentId}/{contactId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: matchResponseRootDoSchema },
        errorFactory: MatchOne.CreateMatchOneRequestError,
      },
      options,
    );
  }

  /**
   * Check to see if a Contact matches a Segment using the given externalId
   *
   * @returns Segment, Contact & ExternalId evaluation completed
   *
   * @throws {@link MatchOne.SegmentMatchCheckByExternalIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  segmentMatchCheckByExternalId(
    request: MatchOne.SegmentMatchCheckByExternalIdRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchResponseRootDo, MatchOne.SegmentMatchCheckByExternalIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/segmentMatch/{segmentId}/{contactId}/{externalId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.float64() },
          { name: "externalId", value: request.externalId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: matchResponseRootDoSchema },
        errorFactory: MatchOne.SegmentMatchCheckByExternalIdError,
      },
      options,
    );
  }
}

export namespace MatchOne {
  export type CreateMatchOneRequestRequest = {
    /** SegmentId */
    segmentId: string;
    /** ContactId */
    contactId: string;
  };

  export class CreateMatchOneRequestError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse400RootDo", ErrorResponse400RootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponse404RootDo", ErrorResponse404RootDo>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchOneRequestError> = [
      {
        on: 400,
        kind: "errorResponse400RootDo",
        decode: { kind: "json", schema: errorResponse400RootDoSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      {
        on: 404,
        kind: "errorResponse404RootDo",
        decode: { kind: "json", schema: errorResponse404RootDoSchema },
      },
    ];
  }

  export type SegmentMatchCheckByExternalIdRequest = {
    /** SegmentId */
    segmentId: string;
    /** ContactId */
    contactId: number;
    /** externalId */
    externalId: string;
  };

  export class SegmentMatchCheckByExternalIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDoSegmentsMatchOneApi", ErrorResponseRootDoSegmentsMatchOneApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponseRootDoSegmentsMatchOneApi2", ErrorResponseRootDoSegmentsMatchOneApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<SegmentMatchCheckByExternalIdError> = [
      {
        on: 400,
        kind: "errorResponseRootDoSegmentsMatchOneApi",
        decode: { kind: "json", schema: errorResponseRootDoSegmentsMatchOneApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      {
        on: 404,
        kind: "errorResponseRootDoSegmentsMatchOneApi2",
        decode: { kind: "json", schema: errorResponseRootDoSegmentsMatchOneApiSchema },
      },
    ];
  }
}
