import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorResponseRootDoSchema, type ErrorResponseRootDo } from "../models/error-response-root-do.js";
import {
  segmentCountHistoryResponseRootDoSchema,
  type SegmentCountHistoryResponseRootDo,
} from "../models/segment-count-history-response-root-do.js";
import type { Servers } from "../servers.js";

export class CountHistory {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Retrieve all result counts for the given segment that were ran without an…
   *
   * @remarks
   * Up to 50 results will be returned at once. To get the next page, request again with the last
   * result's timestamp formatted as an EPOCH seconds value
   *
   * @returns An array of segment count history results
   *
   * @throws {@link CountHistory.GetCountHistoryBySegmentIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCountHistoryBySegmentId(
    request: CountHistory.GetCountHistoryBySegmentIdRequest,
    options?: RequestOptions,
  ): ApiPromise<SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryBySegmentIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi(
          "/api/3/segmentsV2/{segmentId}/count-history",
        ),
        auth: noneAuth,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentCountHistoryResponseRootDoSchema },
        errorFactory: CountHistory.GetCountHistoryBySegmentIdError,
      },
      options,
    );
  }

  /**
   * Retrieve all result counts for the given segment that were ran without an…
   *
   * @remarks
   * Up to 50 results will be returned at once. To get the next page, request again with the last
   * result's timestamp formatted as an EPOCH seconds value
   *
   * @returns An array of segment count history results
   *
   * @throws {@link CountHistory.GetCountHistoryWithTimestampError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCountHistoryWithTimestamp(
    request: CountHistory.GetCountHistoryWithTimestampRequest,
    options?: RequestOptions,
  ): ApiPromise<SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryWithTimestampError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi(
          "/api/3/segmentsV2/{segmentId}/count-history/{timestamp}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "timestamp", value: request.timestamp, schema: s.float64() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentCountHistoryResponseRootDoSchema },
        errorFactory: CountHistory.GetCountHistoryWithTimestampError,
      },
      options,
    );
  }
}

export namespace CountHistory {
  export type GetCountHistoryBySegmentIdRequest = {
    /** A segment id */
    segmentId: string;
  };

  export class GetCountHistoryBySegmentIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCountHistoryBySegmentIdError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetCountHistoryWithTimestampRequest = {
    /** A segment id */
    segmentId: string;
    /**
     * Epoch seconds. Exclusive. Retrieves up to 50 segment count history records that occurred
     * before this point in time
     */
    timestamp: number;
  };

  export class GetCountHistoryWithTimestampError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCountHistoryWithTimestampError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
