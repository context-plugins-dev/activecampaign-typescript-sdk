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

export class MostRecentCountHistory {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Retrieve the most recent result count for the given segments that were ran…
   *
   * @remarks
   * One result per segment will be returned. Pagination not supported. Maximum 100 segmentIds per
   * request. SegmentIds in the request that doesn't exist, will simply be ignored
   *
   * @returns An array of segment count history results
   *
   * @throws {@link MostRecentCountHistory.GetRecentCountHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecentCountHistory(
    request: MostRecentCountHistory.GetRecentCountHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<SegmentCountHistoryResponseRootDo, MostRecentCountHistory.GetRecentCountHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi("/api/3/segmentsV2/count-history"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "segmentIds", value: request.segmentIds, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentCountHistoryResponseRootDoSchema },
        errorFactory: MostRecentCountHistory.GetRecentCountHistoryError,
      },
      options,
    );
  }
}

export namespace MostRecentCountHistory {
  export type GetRecentCountHistoryRequest = {
    /** A comma separated list of segmentId's. Example: id1,id2,id24,uuid-string,id5454 */
    segmentIds: string;
  };

  export class GetRecentCountHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecentCountHistoryError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
