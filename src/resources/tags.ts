import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { ordersSearchSchema, type OrdersSearch } from "../models/orders-search.js";
import {
  tagsRequestUpdateATagSchema,
  type TagsRequestUpdateATag,
} from "../models/tags-request-update-atag.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import {
  tagsResponseRetrieveAllTagsSchema,
  type TagsResponseRetrieveAllTags,
} from "../models/tags-response-retrieve-all-tags.js";
import {
  tagsResponseRetrieveATagSchema,
  type TagsResponseRetrieveATag,
} from "../models/tags-response-retrieve-atag.js";
import { tagsResponseSchema, type TagsResponse } from "../models/tags-response.js";
import { tags404ErrorModelSchema, type Tags404ErrorModel } from "../models/tags404-error-model.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Tag
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewTag(
    request: Tags.CreateANewTagRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TagsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tags"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: tagsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Tag
   *
   * @returns 200
   *
   * @throws {@link Tags.DeleteATagError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteATag(
    request: Tags.DeleteATagRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.DeleteATagError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tags/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.DeleteATagError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Tag
   *
   * @returns 200
   *
   * @throws {@link Tags.RetrieveATagError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveATag(
    request: Tags.RetrieveATagRequest,
    options?: RequestOptions,
  ): ApiPromise<TagsResponseRetrieveATag, Tags.RetrieveATagError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tagsResponseRetrieveATagSchema },
        errorFactory: Tags.RetrieveATagError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Tags
   *
   * @returns 200
   *
   * @throws {@link Tags.RetrieveAllTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAllTags(
    request: Tags.RetrieveAllTagsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TagsResponseRetrieveAllTags, Tags.RetrieveAllTagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tags"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          {
            name: "filters[search][<operator>]",
            value: request.filtersSearchOperator,
            schema: s.optional(s.string()),
          },
          {
            name: "orders[search]",
            value: request.ordersSearch,
            schema: s.optional(s.lazy(() => ordersSearchSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tagsResponseRetrieveAllTagsSchema },
        errorFactory: Tags.RetrieveAllTagsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Tag
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateATag(request: Tags.UpdateATagRequest, options?: RequestOptions): ApiPromise<TagsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/tags/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagsRequestUpdateATagSchema)),
        },
      },
      {
        success: { kind: "json", schema: tagsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type CreateANewTagRequest = {
    body?: TagsRequest;
  };

  export type DeleteATagRequest = {
    /** ID of the tag to remove */
    id: number;
  };

  export class DeleteATagError extends ApiError {
    declare readonly payload: Declared<"tags404ErrorModel", Tags404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteATagError> = [
      { on: 404, kind: "tags404ErrorModel", decode: { kind: "json", schema: tags404ErrorModelSchema } },
    ];
  }

  export type RetrieveATagRequest = {
    /** ID of the tag to retrieve */
    id: number;
  };

  export class RetrieveATagError extends ApiError {
    declare readonly payload: Declared<"tags404ErrorModel", Tags404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveATagError> = [
      { on: 404, kind: "tags404ErrorModel", decode: { kind: "json", schema: tags404ErrorModelSchema } },
    ];
  }

  export type RetrieveAllTagsRequest = {
    /** Filter by name of tag(s); "contains" operator is assumed. */
    search?: string;
    /**
     * Filters tags by tag name according to the operator specified. Operators currently supported:
     * `eq`, `neq`, `lt`, `lte`, `gt`, `gte`, `contains`, `starts_with`
     */
    filtersSearchOperator?: string;
    /**
     * Orders filtered results by weight, ascending order, or descending order. If `weight` is used,
     * exact matches are returned first, followed by matches starting with what was filtered by,
     * followed by the rest of the results.
     */
    ordersSearch?: OrdersSearch;
  };

  export class RetrieveAllTagsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAllTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateATagRequest = {
    /** ID of the tag to update */
    id: number;
    body?: TagsRequestUpdateATag;
  };
}
