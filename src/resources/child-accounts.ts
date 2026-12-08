import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  childAccountListResponseSchema,
  type ChildAccountListResponse,
} from "../models/child-account-list-response.js";
import {
  createAccountRequestInternalSchema,
  type CreateAccountRequest,
} from "../models/create-account-request.js";
import {
  listAccountForSnapshotResponseInternalSchema,
  type ListAccountForSnapshotResponse,
} from "../models/list-account-for-snapshot-response.js";
import { SortBy, sortBySchema } from "../models/sort-by.js";
import { SortDirection, sortDirectionSchema } from "../models/sort-direction.js";
import type { Servers } from "../servers.js";

/**
 * Manage reseller child accounts.
 */
export class ChildAccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get a list of accounts that can be used to create snapshots
   *
   * @returns Get List of Accounts for snapshots
   *
   * @throws {@link ChildAccounts.GetChildAccountsGetForSnapshotsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getChildAccountsGetForSnapshots(
    request: ChildAccounts.GetChildAccountsGetForSnapshotsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAccountForSnapshotResponse, ChildAccounts.GetChildAccountsGetForSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/child-accounts/v1/snapshots",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "sort_by", value: request.sortBy, schema: s.optional(s.string()) },
          {
            name: "sort_direction",
            value: request.sortDirection,
            schema: s.optional(s.lazy(() => sortDirectionSchema)),
          },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccountForSnapshotResponseInternalSchema },
        errorFactory: ChildAccounts.GetChildAccountsGetForSnapshotsError,
      },
      options,
    );
  }

  /**
   * Get a list of child accounts
   *
   * @returns List of child accounts
   *
   * @throws {@link ChildAccounts.GetChildAccountsGetListError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getChildAccountsGetList(
    request: ChildAccounts.GetChildAccountsGetListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ChildAccountListResponse, ChildAccounts.GetChildAccountsGetListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/child-accounts/v1/"),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "id", value: request.id, schema: s.optional(s.int()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "is_archived", value: request.isArchived, schema: s.optionalNullable(s.boolean()) },
          { name: "sort_by", value: request.sortBy, schema: s.defaulted(sortBySchema, SortBy.UpdatedAt) },
          {
            name: "sort_direction",
            value: request.sortDirection,
            schema: s.defaulted(sortDirectionSchema, SortDirection.Desc),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: childAccountListResponseSchema },
        errorFactory: ChildAccounts.GetChildAccountsGetListError,
      },
      options,
    );
  }

  /**
   * Create a new account
   *
   * @remarks
   * For getting list of products use documentation here:
   * https://www.activecampaign.com/partner/api/v2/example.php?call=/api/v1/products. More detailed
   * instructions can be found in Step 1 of this document:
   * https://www.activecampaign.com/partner/api/v2/account_add_flow.php
   *
   * @returns Account created successfully.
   *
   * @throws {@link ChildAccounts.PostChildAccountsCreateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postChildAccountsCreate(
    request: ChildAccounts.PostChildAccountsCreateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChildAccounts.PostChildAccountsCreateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/child-accounts/v1/"),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createAccountRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChildAccounts.PostChildAccountsCreateError,
      },
      options,
    );
  }
}

export namespace ChildAccounts {
  export type GetChildAccountsGetForSnapshotsRequest = {
    /** Field to sort by (e.g. date_time) */
    sortBy?: string;
    /** Sort direction: asc or desc */
    sortDirection?: SortDirection;
    /** Filter accounts by name */
    search?: string;
  };

  export class GetChildAccountsGetForSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetChildAccountsGetForSnapshotsError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 503, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetChildAccountsGetListRequest = {
    search?: string;
    id?: number;
    /** @default 1 */
    page?: number;
    /** @default 20 */
    limit?: number;
    isArchived?: boolean | null;
    /** @default SortBy.UpdatedAt */
    sortBy?: SortBy;
    /** @default SortDirection.Desc */
    sortDirection?: SortDirection;
  };

  export const getChildAccountsGetListRequestSchema: Schema<GetChildAccountsGetListRequest> = s.lazySchema(
    () =>
      s.object<GetChildAccountsGetListRequest>({
        search: s.optional(s.string()),
        id: s.optional(s.int().check(s.gte(1), s.lte(9.223372036854776e18))),
        page: s.defaulted(s.int().check(s.gte(1)), 1),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 20),
        isArchived: s.optionalNullable(s.boolean()),
        sortBy: s.defaulted(sortBySchema, SortBy.UpdatedAt),
        sortDirection: s.defaulted(sortDirectionSchema, SortDirection.Desc),
      }),
  );

  export class GetChildAccountsGetListError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetChildAccountsGetListError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PostChildAccountsCreateRequest = {
    body: CreateAccountRequest;
  };

  export class PostChildAccountsCreateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostChildAccountsCreateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
