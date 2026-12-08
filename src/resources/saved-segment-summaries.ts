import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  segmentSummaryRootDoWithDataSchema,
  type SegmentSummaryRootDoWithData,
} from "../models/segment-summary-root-do-with-data.js";
import { segmentSummaryRootDoSchema, type SegmentSummaryRootDo } from "../models/segment-summary-root-do.js";
import {
  SortSegmentsSavedSegmentSummariesApi,
  sortSegmentsSavedSegmentSummariesApiSchema,
} from "../models/sort-segments-saved-segment-summaries-api.js";
import type { Servers } from "../servers.js";

/**
 * Saved Segments have a name and are visible on the app/segments page. Saved Segments have
 * Summaries
 */
export class SavedSegmentSummaries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Summaries for Saved Segments
   *
   * @returns Retrieved Saved Segment Summaries
   *
   * @throws {@link SavedSegmentSummaries.GetSavedSegmentSummariesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSavedSegmentSummaries(
    request: SavedSegmentSummaries.GetSavedSegmentSummariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audiences"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 20) },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(
              sortSegmentsSavedSegmentSummariesApiSchema,
              SortSegmentsSavedSegmentSummariesApi.UpdatedDate2,
            ),
          },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentSummaryRootDoWithDataSchema },
        errorFactory: SavedSegmentSummaries.GetSavedSegmentSummariesError,
      },
      options,
    );
  }

  /**
   * Retrieve a Saved Segment's Summary
   *
   * @returns Retrieve a Saved Segment's Summary
   *
   * @throws {@link SavedSegmentSummaries.GetSavedSegmentSummariesByIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSavedSegmentSummariesById(
    request: SavedSegmentSummaries.GetSavedSegmentSummariesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audiences/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "segmentId", value: request.segmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentSummaryRootDoWithDataSchema },
        errorFactory: SavedSegmentSummaries.GetSavedSegmentSummariesByIdError,
      },
      options,
    );
  }
}

export namespace SavedSegmentSummaries {
  export type GetSavedSegmentSummariesRequest = {
    /** Page Number */
    page?: number;
    /** Page Size @default 20 */
    pageSize?: number;
    /**
     * Single sort value. Dash sign indicates descending order
     *
     * @default SortSegmentsSavedSegmentSummariesApi.UpdatedDate2
     */
    sort?: SortSegmentsSavedSegmentSummariesApi;
    /** Search for Saved Segments by name. Not case sensitive */
    search?: string;
  };

  export const getSavedSegmentSummariesRequestSchema: Schema<GetSavedSegmentSummariesRequest> = s.lazySchema(
    () =>
      s.object<GetSavedSegmentSummariesRequest>({
        page: s.optional(s.int().check(s.gte(1))),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(10000)), 20),
        sort: s.defaulted(
          sortSegmentsSavedSegmentSummariesApiSchema,
          SortSegmentsSavedSegmentSummariesApi.UpdatedDate2,
        ),
        search: s.optional(s.string()),
      }),
  );

  export class GetSavedSegmentSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"segmentSummaryRootDo", SegmentSummaryRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSavedSegmentSummariesError> = [
      { on: 400, kind: "segmentSummaryRootDo", decode: { kind: "json", schema: segmentSummaryRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetSavedSegmentSummariesByIdRequest = {
    /** SegmentId */
    segmentId: string;
  };

  export class GetSavedSegmentSummariesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"segmentSummaryRootDo", SegmentSummaryRootDo>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSavedSegmentSummariesByIdError> = [
      { on: 400, kind: "segmentSummaryRootDo", decode: { kind: "json", schema: segmentSummaryRootDoSchema } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
