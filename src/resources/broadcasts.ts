import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  broadcastCreateRequestInternalSchema,
  type BroadcastCreateRequest,
} from "../models/broadcast-create-request.js";
import {
  broadcastListResponseInternalSchema,
  type BroadcastListResponse,
} from "../models/broadcast-list-response.js";
import {
  broadcastListsResponseSchema,
  type BroadcastListsResponse,
} from "../models/broadcast-lists-response.js";
import { broadcastMessageInternalSchema, type BroadcastMessage } from "../models/broadcast-message.js";
import {
  broadcastUpdateRequestInternalSchema,
  type BroadcastUpdateRequest,
} from "../models/broadcast-update-request.js";
import { filtersStatusSchema, type FiltersStatus } from "../models/filters-status.js";
import { ordersFieldSchema, type OrdersField } from "../models/orders-field.js";
import type { Servers } from "../servers.js";

export class Broadcasts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a New Broadcast Message
   *
   * @remarks
   * Creates a new SMS broadcast message
   *
   * @returns Broadcast created successfully
   *
   * @throws {@link Broadcasts.CreateBroadcastError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBroadcast(
    request: Broadcasts.CreateBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<BroadcastMessage, Broadcasts.CreateBroadcastError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: broadcastCreateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: broadcastMessageInternalSchema },
        errorFactory: Broadcasts.CreateBroadcastError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete Broadcast Message
   *
   * @remarks
   * Performs a soft-delete on the requested message
   *
   * @returns Broadcast deleted successfully
   *
   * @throws {@link Broadcasts.DeleteBroadcastError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBroadcast(
    request: Broadcasts.DeleteBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<BroadcastMessage, Broadcasts.DeleteBroadcastError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sms/broadcasts/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: broadcastMessageInternalSchema },
        errorFactory: Broadcasts.DeleteBroadcastError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Broadcast Message
   *
   * @remarks
   * Retrieves the full details for one broadcast message
   *
   * @returns Successful response
   *
   * @throws {@link Broadcasts.GetBroadcastError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcast(
    request: Broadcasts.GetBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<BroadcastMessage, Broadcasts.GetBroadcastError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: broadcastMessageInternalSchema },
        errorFactory: Broadcasts.GetBroadcastError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get All Broadcast Lists
   *
   * @remarks
   * Gets a paged list of all broadcast lists (SMS channel)
   *
   * @returns Successful response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBroadcastLists(
    request: Broadcasts.ListBroadcastListsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BroadcastListsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/lists"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "filters[name]", value: request.filtersName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: broadcastListsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get All Broadcast Messages
   *
   * @remarks
   * Gets a paged list of all of a customer's broadcast messages with optional filtering
   *
   * @returns Successful response
   *
   * @throws {@link Broadcasts.ListBroadcastsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBroadcasts(
    request: Broadcasts.ListBroadcastsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BroadcastListResponse, Broadcasts.ListBroadcastsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "filters[name]", value: request.filtersName, schema: s.optional(s.string()) },
          {
            name: "filters[status]",
            value: request.filtersStatus,
            schema: s.optional(s.lazy(() => filtersStatusSchema)),
          },
          { name: "filters[type]", value: request.filtersType, schema: s.optional(s.string()) },
          {
            name: "orders[field]",
            value: request.ordersField,
            schema: s.optional(s.lazy(() => ordersFieldSchema)),
          },
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: broadcastListResponseInternalSchema },
        errorFactory: Broadcasts.ListBroadcastsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update Broadcast Message
   *
   * @remarks
   * Updates an existing broadcast message
   *
   * @returns Broadcast updated successfully
   *
   * @throws {@link Broadcasts.UpdateBroadcastError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBroadcast(
    request: Broadcasts.UpdateBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<BroadcastMessage, Broadcasts.UpdateBroadcastError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sms/broadcasts/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: broadcastUpdateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: broadcastMessageInternalSchema },
        errorFactory: Broadcasts.UpdateBroadcastError,
      },
      options,
    );
  }
}

export namespace Broadcasts {
  export type CreateBroadcastRequest = {
    body: BroadcastCreateRequest;
  };

  export class CreateBroadcastError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateBroadcastError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBroadcastRequest = {
    /** Broadcast ID */
    id: number;
  };

  export class DeleteBroadcastError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBroadcastError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetBroadcastRequest = {
    /** Broadcast ID */
    id: number;
  };

  export class GetBroadcastError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetBroadcastError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListBroadcastListsRequest = {
    /** Offset for pagination @default 0 */
    offset?: number;
    /** Number of items to return @default 20 */
    limit?: number;
    /** Filter by list name */
    filtersName?: string;
  };

  export type ListBroadcastsRequest = {
    /** Offset for pagination @default 0 */
    offset?: number;
    /** Number of items to return @default 20 */
    limit?: number;
    /** Filter by broadcast name */
    filtersName?: string;
    /** Filter by broadcast status */
    filtersStatus?: FiltersStatus;
    /** Filter by broadcast type (future feature) */
    filtersType?: string;
    /** Order results by field (ASC or DESC) */
    ordersField?: OrdersField;
    /** Filter by start date (YYYY-MM-DD) */
    startDate?: string;
    /** Filter by end date (YYYY-MM-DD) */
    endDate?: string;
  };

  export class ListBroadcastsError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBroadcastsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBroadcastRequest = {
    /** Broadcast ID */
    id: number;
    body: BroadcastUpdateRequest;
  };

  export class UpdateBroadcastError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBroadcastError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
