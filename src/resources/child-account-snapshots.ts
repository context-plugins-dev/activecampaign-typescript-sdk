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
import {
  accountCloningStatusListResponseSchema,
  type AccountCloningStatusListResponse,
} from "../models/account-cloning-status-list-response.js";
import {
  am2CreateSnapshotRequestSchema,
  type Am2CreateSnapshotRequest,
} from "../models/am2-create-snapshot-request.js";
import {
  am2GetSnapshotsResponseSchema,
  type Am2GetSnapshotsResponse,
} from "../models/am2-get-snapshots-response.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import type { Servers } from "../servers.js";

/**
 * Create and manage snapshots of reseller child accounts.
 */
export class ChildAccountSnapshots {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete snapshot by id
   *
   * @returns Snapshot was successfully deleted.
   *
   * @throws {@link ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteChildAccountSnapshotsDeleteSnapshot(
    request: ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/child-account-snapshots/v1/{snapshotId}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "snapshotId", value: request.snapshotId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError,
      },
      options,
    );
  }

  /**
   * Get a list of account cloning statuses
   *
   * @returns List of account cloning statuses
   *
   * @throws {@link ChildAccountSnapshots.GetChildAccountSnapshotsGetListError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getChildAccountSnapshotsGetList(
    request: ChildAccountSnapshots.GetChildAccountSnapshotsGetListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    AccountCloningStatusListResponse,
    ChildAccountSnapshots.GetChildAccountSnapshotsGetListError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/child-account-snapshots/v1/status",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "status", value: request.status, schema: s.optionalNullable(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "per_page", value: request.perPage, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountCloningStatusListResponseSchema },
        errorFactory: ChildAccountSnapshots.GetChildAccountSnapshotsGetListError,
      },
      options,
    );
  }

  /**
   * Get a list of snapshots
   *
   * @returns List all snapshots of reseller accounts.
   *
   * @throws {@link ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getChildAccountSnapshotsListSnapshotByReseller(
    request: ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Am2GetSnapshotsResponse,
    ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/child-account-snapshots/v1/",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "next_cursor", value: request.nextCursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "name", value: request.name, schema: s.optionalNullable(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: am2GetSnapshotsResponseSchema },
        errorFactory: ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError,
      },
      options,
    );
  }

  /**
   * Create a new snapshot
   *
   * @returns Snapshot was created successfully.
   *
   * @throws {@link ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postChildAccountSnapshotsCreateSnapshot(
    request: ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/child-account-snapshots/v1/",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: am2CreateSnapshotRequestSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError,
      },
      options,
    );
  }
}

export namespace ChildAccountSnapshots {
  export type DeleteChildAccountSnapshotsDeleteSnapshotRequest = {
    snapshotId: string;
  };

  export const deleteChildAccountSnapshotsDeleteSnapshotRequestSchema: Schema<DeleteChildAccountSnapshotsDeleteSnapshotRequest> =
    s.lazySchema(() =>
      s.object<DeleteChildAccountSnapshotsDeleteSnapshotRequest>({
        snapshotId: s.string().check(s.pattern("[1-9][0-9]{0,18}")),
      }),
    );

  export class DeleteChildAccountSnapshotsDeleteSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteChildAccountSnapshotsDeleteSnapshotError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetChildAccountSnapshotsGetListRequest = {
    /** Filter by status. Supports multiple comma-separated values (e.g., in_progress,success) */
    status?: string | null;
    /** Page number @default 1 */
    page?: number;
    /** Items per page @default 20 */
    perPage?: number;
  };

  export const getChildAccountSnapshotsGetListRequestSchema: Schema<GetChildAccountSnapshotsGetListRequest> =
    s.lazySchema(() =>
      s.object<GetChildAccountSnapshotsGetListRequest>({
        status: s.optionalNullable(s.string()),
        page: s.defaulted(s.int().check(s.gte(1), s.lte(1000000000)), 1),
        perPage: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 20),
      }),
    );

  export class GetChildAccountSnapshotsGetListError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetChildAccountSnapshotsGetListError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetChildAccountSnapshotsListSnapshotByResellerRequest = {
    /**
     * Pagination cursor token for the next page of results. Use the value from the previous
     * response's next_cursor.
     */
    nextCursor?: string;
    /** Number of snapshots per page. @default 25 */
    limit?: number;
    /** Filter snapshots by name. */
    name?: string | null;
  };

  export const getChildAccountSnapshotsListSnapshotByResellerRequestSchema: Schema<GetChildAccountSnapshotsListSnapshotByResellerRequest> =
    s.lazySchema(() =>
      s.object<GetChildAccountSnapshotsListSnapshotByResellerRequest>({
        nextCursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
        name: s.optionalNullable(s.string()),
      }),
    );

  export class GetChildAccountSnapshotsListSnapshotByResellerError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetChildAccountSnapshotsListSnapshotByResellerError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PostChildAccountSnapshotsCreateSnapshotRequest = {
    body: Am2CreateSnapshotRequest;
  };

  export class PostChildAccountSnapshotsCreateSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostChildAccountSnapshotsCreateSnapshotError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
