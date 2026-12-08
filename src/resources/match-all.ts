import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  additionalCriteriaRootDoInternalSchema,
  additionalCriteriaRootDoSchema,
  type AdditionalCriteriaRootDo,
} from "../models/additional-criteria-root-do.js";
import { errorResponseRootDoSchema, type ErrorResponseRootDo } from "../models/error-response-root-do.js";
import { instantSchema, type Instant } from "../models/instant.js";
import {
  matchAllResponseRootDoInternalSchema,
  type MatchAllResponseRootDo,
} from "../models/match-all-response-root-do.js";
import { rootDoInternalSchema, rootDoSchema, type RootDo } from "../models/root-do.js";
import { Sort, sortSchema } from "../models/sort.js";
import type { Servers } from "../servers.js";

/**
 * Return all Contact id's that match the given Segment and provided Additional Criteria
 */
export class MatchAll {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create a Match All Request for a new Segment
   *
   * @remarks
   * Find all Contact Id's that match the given Segment. The provided segment will be saved with a
   * 24 hour TTL. A new match-all request will be initiated. If results are not ready within 4
   * seconds, a response that lacks a result-set will be returned. Use the returned segmentId and
   * runId to poll and check back later to see if the result-set is ready.
   *
   * @returns Segment match all request started and/or completed
   *
   * @throws {@link MatchAll.CreateMatchAllRequestError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMatchAllRequest(
    request: MatchAll.CreateMatchAllRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi("/api/3/segmentMatchAll"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Id) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
          { name: "instant", value: request.instant, schema: s.optional(s.lazy(() => instantSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: rootDoInternalSchema },
      },
      {
        success: { kind: "json", schema: matchAllResponseRootDoInternalSchema },
        errorFactory: MatchAll.CreateMatchAllRequestError,
      },
      options,
    );
  }

  /**
   * Create a Match All Request
   *
   * @remarks
   * A new match-all request will be initiated. If results are not ready within 4 seconds, a
   * response that lacks a result-set will be returned and the response's `is_ready` attribute will
   * be equal to `false`. Use the returned segmentId and runId to poll and check back later to see
   * if the result-set is ready
   *
   * @returns Segment match all request started and/or completed
   *
   * @throws {@link MatchAll.CreateMatchAllRequestWithSegmentIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMatchAllRequestWithSegmentId(
    request: MatchAll.CreateMatchAllRequestWithSegmentIdRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestWithSegmentIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi("/api/3/segmentMatchAll/{segmentId}"),
        auth: noneAuth,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Id) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
          { name: "instant", value: request.instant, schema: s.optional(s.lazy(() => instantSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: matchAllResponseRootDoInternalSchema },
        errorFactory: MatchAll.CreateMatchAllRequestWithSegmentIdError,
      },
      options,
    );
  }

  /**
   * Create a Match Some Request
   *
   * @returns Segment and contact evaluation completed
   *
   * @throws {@link MatchAll.FindContactIdByAcPlayloadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  findContactIdByAcPlayload(
    request: MatchAll.FindContactIdByAcPlayloadRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchAllResponseRootDo, MatchAll.FindContactIdByAcPlayloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi("/api/3/segmentMatchSome/{segmentId}"),
        auth: noneAuth,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Id) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
          { name: "instant", value: request.instant, schema: s.optional(s.lazy(() => instantSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: additionalCriteriaRootDoInternalSchema },
      },
      {
        success: { kind: "json", schema: matchAllResponseRootDoInternalSchema },
        errorFactory: MatchAll.FindContactIdByAcPlayloadError,
      },
      options,
    );
  }

  /**
   * Return Match All result-set
   *
   * @remarks
   * If the result-set is not ready yet, the response's `is_ready` attribute will be equal to
   * `false`. The match-all request has errored out if the `is_ready` attribute is false and the
   * `run_id_end` attribute contains a valid timestamp`; when this occurs please try your request
   * again or alert the support team. If either the RunId or the SegmentId have expired or otherwise
   * do not exist, a 404 with error details will be returned.
   *
   * result-sets are cached and returned in the same `sort` order that's requested. If the `sort`
   * param is not provided it defaults to `id`. You can specify a different `sort` order than the
   * original request, however this will break the result's cache for this `runId` and re-kick-off a
   * new search for results using the same `runId`
   *
   * @returns Segment match all request started and/or completed
   *
   * @throws {@link MatchAll.GetResultSetByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResultSetById(
    request: MatchAll.GetResultSetByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchAllResponseRootDo, MatchAll.GetResultSetByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi(
          "/api/3/segmentMatchAll/{segmentId}/{runId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "runId", value: request.runId, schema: s.string() },
        ],
        query: [
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Id) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: matchAllResponseRootDoInternalSchema },
        errorFactory: MatchAll.GetResultSetByIdError,
      },
      options,
    );
  }

  /**
   * Return a Match Some result-set
   *
   * @remarks
   * If the result-set is not ready yet, the response's `is_ready` attribute will be equal to
   * `false`. The match-all request has errored out if the `is_ready` attribute is false and the
   * `run_id_end` attribute contains a valid timestamp`; when this occurs please try your request
   * again or alert the support team. If either the RunId or the SegmentId have expired or otherwise
   * do not exist, a 404 with error details will be returned.
   *
   * Sorting is not supported for this endpoint. This endpoint can be used to pull results from a
   * Match All or a Match Some request. The original sort value will be preserved and there is no
   * risk kicking off a new request
   *
   * @returns Segment match all request started and/or completed
   *
   * @throws {@link MatchAll.GetResultSetByRunIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResultSetByRunId(
    request: MatchAll.GetResultSetByRunIdRequest,
    options?: RequestOptions,
  ): ApiPromise<MatchAllResponseRootDo, MatchAll.GetResultSetByRunIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSegmentsCountHistoryApi(
          "/api/3/segmentMatchSome/{segmentId}/{runId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "segmentId", value: request.segmentId, schema: s.string() },
          { name: "runId", value: request.runId, schema: s.string() },
        ],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: matchAllResponseRootDoInternalSchema },
        errorFactory: MatchAll.GetResultSetByRunIdError,
      },
      options,
    );
  }
}

export namespace MatchAll {
  export type CreateMatchAllRequestRequest = {
    /**
     * Comma delimited list of fields for which to sort the results. Optionally prepended with a
     * dash sign to indicate descending order. Allowed fields: id, email, phone, first_name,
     * last_name, full_name, cdate, udate, account_name, score, score<score-id>,
     * field<custom-field-id>. The score<score-id> option will sort off of the value of a particular
     * score. The field<custom-field-id> option will sort off of the value of a particular custom
     * field.
     *
     * @default Sort.Id
     */
    sort?: Sort;
    /** Page Number @default 1 */
    page?: number;
    /** Page Size. Maximum: 10,000 @default 20 */
    pageSize?: number;
    /**
     * If present, API will return instantly with a runId without waiting for up to 4 seconds for
     * the results to be ready. Useful if you want to kick off a match-all request but don't need
     * the results immediately
     */
    instant?: Instant;
    body: RootDo;
  };

  export const createMatchAllRequestRequestSchema: Schema<CreateMatchAllRequestRequest> = s.lazySchema(() =>
    s.object<CreateMatchAllRequestRequest>({
      sort: s.defaulted(sortSchema, Sort.Id),
      page: s.defaulted(s.int(), 1),
      pageSize: s.defaulted(s.int().check(s.lte(10000)), 20),
      instant: s.optional(s.lazy(() => instantSchema)),
      body: rootDoSchema,
    }),
  );

  export class CreateMatchAllRequestError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchAllRequestError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CreateMatchAllRequestWithSegmentIdRequest = {
    /** A segment id */
    segmentId: string;
    /**
     * Comma delimited list of fields for which to sort the results. Optionally prepended with a
     * dash sign to indicate descending order. Allowed fields: id, email, phone, first_name,
     * last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id>
     * option will sort off of the value of a particular score.
     *
     * Examples: "email", "-phone", "score2", "last_name,-first_name"
     *
     * @default Sort.Id
     */
    sort?: Sort;
    /** Page Number @default 1 */
    page?: number;
    /** Page Size. Maximum: 10,000 @default 20 */
    pageSize?: number;
    /**
     * If present, API will return instantly with a runId without waiting for up to 4 seconds for
     * the results to be ready. Useful if you want to kick off a match-all request but don't need
     * the results immediately
     */
    instant?: Instant;
  };

  export const createMatchAllRequestWithSegmentIdRequestSchema: Schema<CreateMatchAllRequestWithSegmentIdRequest> =
    s.lazySchema(() =>
      s.object<CreateMatchAllRequestWithSegmentIdRequest>({
        segmentId: s.string(),
        sort: s.defaulted(sortSchema, Sort.Id),
        page: s.defaulted(s.int(), 1),
        pageSize: s.defaulted(s.int().check(s.lte(10000)), 20),
        instant: s.optional(s.lazy(() => instantSchema)),
      }),
    );

  export class CreateMatchAllRequestWithSegmentIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponseRootDo2", ErrorResponseRootDo>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchAllRequestWithSegmentIdError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "errorResponseRootDo2", decode: { kind: "json", schema: errorResponseRootDoSchema } },
    ];
  }

  export type FindContactIdByAcPlayloadRequest = {
    /** segmentId */
    segmentId: string;
    /**
     * Comma delimited list of fields for which to sort the results. Optionally prepended with a
     * dash sign to indicate descending order. Allowed fields: id, email, phone, first_name,
     * last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id>
     * option will sort off of the value of a particular score.
     *
     * Examples: "email", "-phone", "score2", "last_name,-first_name"
     *
     * @default Sort.Id
     */
    sort?: Sort;
    /** Page Number @default 1 */
    page?: number;
    /** Page Size. Maximum: 10,000 @default 20 */
    pageSize?: number;
    /** If present, response will return instantly without waiting for the results to be ready */
    instant?: Instant;
    body: AdditionalCriteriaRootDo;
  };

  export const findContactIdByAcPlayloadRequestSchema: Schema<FindContactIdByAcPlayloadRequest> =
    s.lazySchema(() =>
      s.object<FindContactIdByAcPlayloadRequest>({
        segmentId: s.string(),
        sort: s.defaulted(sortSchema, Sort.Id),
        page: s.defaulted(s.int(), 1),
        pageSize: s.defaulted(s.int().check(s.lte(10000)), 20),
        instant: s.optional(s.lazy(() => instantSchema)),
        body: additionalCriteriaRootDoSchema,
      }),
    );

  export class FindContactIdByAcPlayloadError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponseRootDo2", ErrorResponseRootDo>
      | Undeclared;

    static readonly errors: ErrorDecoders<FindContactIdByAcPlayloadError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "errorResponseRootDo2", decode: { kind: "json", schema: errorResponseRootDoSchema } },
    ];
  }

  export type GetResultSetByIdRequest = {
    /** segmentId */
    segmentId: string;
    /** A run id */
    runId: string;
    /**
     * Comma delimited list of fields for which to sort the results. Optionally prepended with a
     * dash sign to indicate descending order. Allowed fields: id, email, phone, first_name,
     * last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id>
     * option will sort off of the value of a particular score.
     *
     * Examples: "email", "-phone", "score2", "last_name,-first_name"
     *
     * @default Sort.Id
     */
    sort?: Sort;
    /** Page Number @default 1 */
    page?: number;
    /** Page Size. Maximum: 10,000 @default 20 */
    pageSize?: number;
  };

  export const getResultSetByIdRequestSchema: Schema<GetResultSetByIdRequest> = s.lazySchema(() =>
    s.object<GetResultSetByIdRequest>({
      segmentId: s.string(),
      runId: s.string(),
      sort: s.defaulted(sortSchema, Sort.Id),
      page: s.defaulted(s.int(), 1),
      pageSize: s.defaulted(s.int().check(s.lte(10000)), 20),
    }),
  );

  export class GetResultSetByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponseRootDo2", ErrorResponseRootDo>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResultSetByIdError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "errorResponseRootDo2", decode: { kind: "json", schema: errorResponseRootDoSchema } },
    ];
  }

  export type GetResultSetByRunIdRequest = {
    /** segmentId */
    segmentId: string;
    /** A run id */
    runId: string;
    /** Page Number @default 1 */
    page?: number;
    /** Page Size. Maximum: 10,000 @default 20 */
    pageSize?: number;
  };

  export const getResultSetByRunIdRequestSchema: Schema<GetResultSetByRunIdRequest> = s.lazySchema(() =>
    s.object<GetResultSetByRunIdRequest>({
      segmentId: s.string(),
      runId: s.string(),
      page: s.defaulted(s.int(), 1),
      pageSize: s.defaulted(s.int().check(s.lte(10000)), 20),
    }),
  );

  export class GetResultSetByRunIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponseRootDo", ErrorResponseRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"errorResponseRootDo2", ErrorResponseRootDo>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResultSetByRunIdError> = [
      { on: 400, kind: "errorResponseRootDo", decode: { kind: "json", schema: errorResponseRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "errorResponseRootDo2", decode: { kind: "json", schema: errorResponseRootDoSchema } },
    ];
  }
}
