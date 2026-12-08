import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { rootErrorDoSchema, type RootErrorDo } from "../models/root-error-do.js";
import { rootSuccessDoInternalSchema, type RootSuccessDo } from "../models/root-success-do.js";
import type { Servers } from "../servers.js";

/**
 * Segment JSON structure is extremely flexible. Only segments that are supported by the
 * segment-builder are guaranteed to work as expected. Specific Conditions types only support a
 * subset of FieldDO and AggregateDO options. Please refer to your account's
 * /app/segments/segment-builder page to verify what Segment JSON configurations are possible.
 */
export class Segments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a Segment
   *
   * @remarks
   * The Segment JSON structure is extremely flexible; Only segments that are supported by the
   * segment-builder are guaranteed to work as expected. Specific Condition types only support a
   * subset of FieldDO and AggregateDO options. Please refer to your account's
   * /app/segments/segment-builder page to verify what Segment JSON configurations are possible.
   *
   * @returns Successfully saved the segment
   *
   * @throws {@link Segments.CreateSegmentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSegment(
    request: Segments.CreateSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.CreateSegmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/segmentsV2"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: rootSuccessDoInternalSchema },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.CreateSegmentError,
      },
      options,
    );
  }

  /**
   * Delete a Segment by SegmentId including its historic versions
   *
   * @returns Deleted the Segment. Response body is what the segment looked like prior to deletion
   *
   * @throws {@link Segments.DeleteSegmentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSegment(
    request: Segments.DeleteSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.DeleteSegmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/segmentsV2/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.DeleteSegmentError,
      },
      options,
    );
  }

  /**
   * Retrieve a Segment's Historic Definition
   *
   * @remarks
   * Retrieve a Segment as it existed at the given point in time. Only segments with non-numeric
   * SegmentIds are supported
   *
   * @returns Retrieved Segment as it existed at the given point in time
   *
   * @throws {@link Segments.GetSegmentHistoricError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentHistoric(
    request: Segments.GetSegmentHistoricRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.GetSegmentHistoricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/segmentsV2/{segmentId}/createdDate/{timestamp}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "timestamp", value: request.timestamp, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.GetSegmentHistoricError,
      },
      options,
    );
  }

  /**
   * Retrieve a Segment
   *
   * @returns Retrieved most recent version of the requested segment
   *
   * @throws {@link Segments.RetrieveSegmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveSegment(
    request: Segments.RetrieveSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.RetrieveSegmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/segmentsV2/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.RetrieveSegmentError,
      },
      options,
    );
  }

  /**
   * Revert a Segment to a Historic Definition
   *
   * @remarks
   * Revert a segment to how it looked at a specific point in time. Only segments with non-numeric
   * SegmentIds are supported
   *
   * @returns Segment successfully reverted
   *
   * @throws {@link Segments.SegmentRevertToHistoryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  segmentRevertToHistory(
    request: Segments.SegmentRevertToHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.SegmentRevertToHistoryError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/segmentsV2/{segmentId}/createdDate/{timestamp}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "timestamp", value: request.timestamp, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.SegmentRevertToHistoryError,
      },
      options,
    );
  }

  /**
   * Update a Segment
   *
   * @returns Successfully updated the Segment
   *
   * @throws {@link Segments.UpdateSegmentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSegment(
    request: Segments.UpdateSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<RootSuccessDo, Segments.UpdateSegmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/segmentsV2/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: rootSuccessDoInternalSchema },
      },
      {
        success: { kind: "json", schema: rootSuccessDoInternalSchema },
        errorFactory: Segments.UpdateSegmentError,
      },
      options,
    );
  }
}

export namespace Segments {
  export type CreateSegmentRequest = {
    /** Segment Request Document Object */
    body: RootSuccessDo;
  };

  export class CreateSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"rootErrorDo", RootErrorDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSegmentError> = [
      { on: 400, kind: "rootErrorDo", decode: { kind: "json", schema: rootErrorDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSegmentRequest = {
    /** SegmentId */
    segmentId: string;
  };

  export class DeleteSegmentError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSegmentError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetSegmentHistoricRequest = {
    /** SegmentId */
    segmentId: string;
    /** UTC milliseconds from the epoch */
    timestamp: number;
  };

  export class GetSegmentHistoricError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentHistoricError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveSegmentRequest = {
    /** SegmentId */
    segmentId: string;
  };

  export class RetrieveSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveSegmentError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SegmentRevertToHistoryRequest = {
    /** SegmentId */
    segmentId: string;
    /** UTC milliseconds from the epoch */
    timestamp: number;
  };

  export class SegmentRevertToHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SegmentRevertToHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSegmentRequest = {
    /** SegmentId */
    segmentId: string;
    /** Segment Request Document Object */
    body: RootSuccessDo;
  };

  export class UpdateSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
