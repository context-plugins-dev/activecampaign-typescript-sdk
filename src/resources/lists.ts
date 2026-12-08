import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { listGroupsRequestSchema, type ListGroupsRequest } from "../models/list-groups-request.js";
import { listGroupsResponseSchema, type ListGroupsResponse } from "../models/list-groups-response.js";
import {
  listGroups403ErrorCreateAListGroupPermissionSchema,
  type ListGroups403ErrorCreateAListGroupPermission,
} from "../models/list-groups403-error-create-alist-group-permission.js";
import {
  listsExclusionsRequestSchema,
  type ListsExclusionsRequest,
} from "../models/lists-exclusions-request.js";
import {
  listsExclusionsResponseExclusionsRetrieveAListSchema,
  type ListsExclusionsResponseExclusionsRetrieveAList,
} from "../models/lists-exclusions-response-exclusions-retrieve-alist.js";
import {
  listsExclusionsResponseSchema,
  type ListsExclusionsResponse,
} from "../models/lists-exclusions-response.js";
import {
  listsExclusions403ErrorUpdateAnExclusionSchema,
  type ListsExclusions403ErrorUpdateAnExclusion,
} from "../models/lists-exclusions403-error-update-an-exclusion.js";
import {
  listsExclusions404ErrorModelSchema,
  type ListsExclusions404ErrorModel,
} from "../models/lists-exclusions404-error-model.js";
import {
  listsExclusions422ErrorModelSchema,
  type ListsExclusions422ErrorModel,
} from "../models/lists-exclusions422-error-model.js";
import { listsRequestSchema, type ListsRequest } from "../models/lists-request.js";
import {
  listsResponseRetrieveAListSchema,
  type ListsResponseRetrieveAList,
} from "../models/lists-response-retrieve-alist.js";
import {
  listsResponseRetrieveAllListsSchema,
  type ListsResponseRetrieveAllLists,
} from "../models/lists-response-retrieve-all-lists.js";
import { listsResponseSchema, type ListsResponse } from "../models/lists-response.js";
import {
  lists403ErrorDeleteAListModelSchema,
  type Lists403ErrorDeleteAListModel,
} from "../models/lists403-error-delete-alist-model.js";
import { lists403ErrorModelSchema, type Lists403ErrorModel } from "../models/lists403-error-model.js";
import {
  lists404ErrorRetrieveAListSchema,
  type Lists404ErrorRetrieveAList,
} from "../models/lists404-error-retrieve-alist.js";
import { ordersListsSchema, type OrdersLists } from "../models/orders-lists.js";
import { ordersMatchPhraseSchema, type OrdersMatchPhrase } from "../models/orders-match-phrase.js";
import type { Servers } from "../servers.js";

export class Lists {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a List Group Permission
   *
   * @returns 201
   *
   * @throws {@link Lists.CreateAListGroupPermissionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAListGroupPermission(
    request: Lists.CreateAListGroupPermissionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroupsResponse, Lists.CreateAListGroupPermissionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/listGroups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGroupsResponseSchema },
        errorFactory: Lists.CreateAListGroupPermissionError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a List
   *
   * @returns 200
   *
   * @throws {@link Lists.CreateNewListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNewList(
    request: Lists.CreateNewListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListsResponse, Lists.CreateNewListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/lists"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listsResponseSchema },
        errorFactory: Lists.CreateNewListError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a List
   *
   * @returns 200
   *
   * @throws {@link Lists.DeleteAListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAList(
    request: Lists.DeleteAListRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Lists.DeleteAListError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/lists/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Lists.DeleteAListError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Exclusions List
   *
   * @returns 200
   *
   * @throws {@link Lists.ExclusionsRetrieveAListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exclusionsRetrieveAList(
    request: Lists.ExclusionsRetrieveAListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListsExclusionsResponseExclusionsRetrieveAList, Lists.ExclusionsRetrieveAListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/lists/exclusions"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[matchPhrase]", value: request.filtersMatchPhrase, schema: s.optional(s.string()) },
          { name: "filters[lists]", value: request.filtersLists, schema: s.optional(s.array(s.int())) },
          {
            name: "orders[matchPhrase]",
            value: request.ordersMatchPhrase,
            schema: s.optional(s.lazy(() => ordersMatchPhraseSchema)),
          },
          {
            name: "orders[lists]",
            value: request.ordersLists,
            schema: s.optional(s.lazy(() => ordersListsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listsExclusionsResponseExclusionsRetrieveAListSchema },
        errorFactory: Lists.ExclusionsRetrieveAListError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Exclusion
   *
   * @returns 200
   *
   * @throws {@link Lists.ExclusionsRetrieveAnExclusionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exclusionsRetrieveAnExclusion(
    request: Lists.ExclusionsRetrieveAnExclusionRequest,
    options?: RequestOptions,
  ): ApiPromise<ListsExclusionsResponse, Lists.ExclusionsRetrieveAnExclusionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/lists/exclusions/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listsExclusionsResponseSchema },
        errorFactory: Lists.ExclusionsRetrieveAnExclusionError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a List
   *
   * @returns 200
   *
   * @throws {@link Lists.RetrieveAListError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAList(
    request: Lists.RetrieveAListRequest,
    options?: RequestOptions,
  ): ApiPromise<ListsResponseRetrieveAList, Lists.RetrieveAListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/lists/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listsResponseRetrieveAListSchema },
        errorFactory: Lists.RetrieveAListError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve All Lists
   *
   * @returns 200
   *
   * @throws {@link Lists.RetrieveAllListsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAllLists(
    request: Lists.RetrieveAllListsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListsResponseRetrieveAllLists, Lists.RetrieveAllListsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/lists"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[name]", value: request.filtersName, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          {
            name: "filters[name][<operator>]",
            value: request.filtersNameOperator,
            schema: s.optional(s.string()),
          },
          { name: "orders[name]", value: request.ordersName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listsResponseRetrieveAllListsSchema },
        errorFactory: Lists.RetrieveAllListsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Exclusion
   *
   * @returns 200
   *
   * @throws {@link Lists.UpdateAnExclusionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnExclusion(
    request: Lists.UpdateAnExclusionRequest,
    options?: RequestOptions,
  ): ApiPromise<ListsExclusionsResponse, Lists.UpdateAnExclusionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/lists/exclusions/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listsExclusionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listsExclusionsResponseSchema },
        errorFactory: Lists.UpdateAnExclusionError,
      },
      options,
    );
  }
}

export namespace Lists {
  export type CreateAListGroupPermissionRequest = {
    body?: ListGroupsRequest;
  };

  export class CreateAListGroupPermissionError extends ApiError {
    declare readonly payload:
      | Declared<"listGroups403ErrorCreateAListGroupPermission", ListGroups403ErrorCreateAListGroupPermission>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAListGroupPermissionError> = [
      {
        on: 403,
        kind: "listGroups403ErrorCreateAListGroupPermission",
        decode: { kind: "json", schema: listGroups403ErrorCreateAListGroupPermissionSchema },
      },
    ];
  }

  export type CreateNewListRequest = {
    body?: ListsRequest;
  };

  export class CreateNewListError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"lists403ErrorModel", Lists403ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNewListError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 403, kind: "lists403ErrorModel", decode: { kind: "json", schema: lists403ErrorModelSchema } },
    ];
  }

  export type DeleteAListRequest = {
    /** ID of the list to delete */
    id: number;
  };

  export class DeleteAListError extends ApiError {
    declare readonly payload:
      | Declared<"lists403ErrorDeleteAListModel", Lists403ErrorDeleteAListModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAListError> = [
      {
        on: 403,
        kind: "lists403ErrorDeleteAListModel",
        decode: { kind: "json", schema: lists403ErrorDeleteAListModelSchema },
      },
    ];
  }

  export type ExclusionsRetrieveAListRequest = {
    /** Filters by the match phrase, for example `filters[matchPhrase]=.com` */
    filtersMatchPhrase?: string;
    /** Filters by the list ID, for example `filters[lists][]=1`. You can filter by many list IDs */
    filtersLists?: number[];
    /** Sort by the matchPhrase */
    ordersMatchPhrase?: OrdersMatchPhrase;
    /** Sort by lists IDs */
    ordersLists?: OrdersLists;
  };

  export class ExclusionsRetrieveAListError extends ApiError {
    declare readonly payload:
      | Declared<"listsExclusions422ErrorModel", ListsExclusions422ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExclusionsRetrieveAListError> = [
      {
        on: 422,
        kind: "listsExclusions422ErrorModel",
        decode: { kind: "json", schema: listsExclusions422ErrorModelSchema },
      },
    ];
  }

  export type ExclusionsRetrieveAnExclusionRequest = {
    /** ID of the exclusion to retrieve */
    id: string;
  };

  export class ExclusionsRetrieveAnExclusionError extends ApiError {
    declare readonly payload:
      | Declared<"listsExclusions404ErrorModel", ListsExclusions404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExclusionsRetrieveAnExclusionError> = [
      {
        on: 404,
        kind: "listsExclusions404ErrorModel",
        decode: { kind: "json", schema: listsExclusions404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveAListRequest = {
    /** ID of the lists to retrieve */
    id: string;
  };

  export class RetrieveAListError extends ApiError {
    declare readonly payload:
      | Declared<"lists403ErrorModel", Lists403ErrorModel>
      | Declared<"lists404ErrorRetrieveAList", Lists404ErrorRetrieveAList>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAListError> = [
      { on: 403, kind: "lists403ErrorModel", decode: { kind: "json", schema: lists403ErrorModelSchema } },
      {
        on: 404,
        kind: "lists404ErrorRetrieveAList",
        decode: { kind: "json", schema: lists404ErrorRetrieveAListSchema },
      },
    ];
  }

  export type RetrieveAllListsRequest = {
    /** Filter by the name of the list */
    filtersName?: string;
    /** Limit the number of returned results */
    limit?: number;
    /**
     * Filters lists by list name according to the operator specified. (See supported operators
     * below)
     */
    filtersNameOperator?: string;
    /**
     * Orders filtered results by weight, ascending order, or descending order. If weight is used,
     * exact matches are returned first, followed by matches starting with what was filtered by,
     * followed by the rest of the results.
     */
    ordersName?: string;
  };

  export class RetrieveAllListsError extends ApiError {
    declare readonly payload: Declared<"lists403ErrorModel", Lists403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAllListsError> = [
      { on: 403, kind: "lists403ErrorModel", decode: { kind: "json", schema: lists403ErrorModelSchema } },
    ];
  }

  export type UpdateAnExclusionRequest = {
    /** The Exclusion's ID */
    id: number;
    body?: ListsExclusionsRequest;
  };

  export class UpdateAnExclusionError extends ApiError {
    declare readonly payload:
      | Declared<"listsExclusions403ErrorUpdateAnExclusion", ListsExclusions403ErrorUpdateAnExclusion>
      | Declared<"listsExclusions404ErrorModel", ListsExclusions404ErrorModel>
      | Declared<"listsExclusions422ErrorModel", ListsExclusions422ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnExclusionError> = [
      {
        on: 403,
        kind: "listsExclusions403ErrorUpdateAnExclusion",
        decode: { kind: "json", schema: listsExclusions403ErrorUpdateAnExclusionSchema },
      },
      {
        on: 404,
        kind: "listsExclusions404ErrorModel",
        decode: { kind: "json", schema: listsExclusions404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "listsExclusions422ErrorModel",
        decode: { kind: "json", schema: listsExclusions422ErrorModelSchema },
      },
    ];
  }
}
