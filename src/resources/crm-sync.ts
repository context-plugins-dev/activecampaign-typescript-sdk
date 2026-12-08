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
import { pipelineListResponseSchema, type PipelineListResponse } from "../models/pipeline-list-response.js";
import {
  pipelineSyncConfigResponseSchema,
  type PipelineSyncConfigResponse,
} from "../models/pipeline-sync-config-response.js";
import {
  SortByPartnersCrmSyncApi,
  sortByPartnersCrmSyncApiSchema,
} from "../models/sort-by-partners-crm-sync-api.js";
import { SortDirection, sortDirectionSchema } from "../models/sort-direction.js";
import {
  upsertPipelineSyncRequestSchema,
  type UpsertPipelineSyncRequest,
} from "../models/upsert-pipeline-sync-request.js";
import type { Servers } from "../servers.js";

/**
 * Configure CRM synchronization for HQ pipelines.
 */
export class CrmSync {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get pipeline CRM sync configuration
   *
   * @returns Saved CRM sync configuration for the pipeline
   *
   * @throws {@link CrmSync.GetCrmSyncGetPipelineSyncConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrmSyncGetPipelineSyncConfig(
    request: CrmSync.GetCrmSyncGetPipelineSyncConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<PipelineSyncConfigResponse, CrmSync.GetCrmSyncGetPipelineSyncConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/crm-sync/v1/pipelines/{pipeline_id}/sync",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "pipeline_id", value: request.pipelineId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pipelineSyncConfigResponseSchema },
        errorFactory: CrmSync.GetCrmSyncGetPipelineSyncConfigError,
      },
      options,
    );
  }

  /**
   * Get a list of HQ pipelines with CRM sync status
   *
   * @returns List of HQ pipelines with CRM sync state
   *
   * @throws {@link CrmSync.GetCrmSyncListPipelinesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrmSyncListPipelines(
    request: CrmSync.GetCrmSyncListPipelinesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PipelineListResponse, CrmSync.GetCrmSyncListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/crm-sync/v1/pipelines"),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "search", value: request.search, schema: s.optionalNullable(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(sortByPartnersCrmSyncApiSchema, SortByPartnersCrmSyncApi.PipelineName),
          },
          {
            name: "sort_direction",
            value: request.sortDirection,
            schema: s.defaulted(sortDirectionSchema, SortDirection.Asc),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pipelineListResponseSchema },
        errorFactory: CrmSync.GetCrmSyncListPipelinesError,
      },
      options,
    );
  }

  /**
   * Upsert pipeline CRM sync configuration (enable/disable and targets)
   *
   * @returns Configuration saved
   *
   * @throws {@link CrmSync.PutCrmSyncPutPipelineSyncConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCrmSyncPutPipelineSyncConfig(
    request: CrmSync.PutCrmSyncPutPipelineSyncConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CrmSync.PutCrmSyncPutPipelineSyncConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/crm-sync/v1/pipelines/{pipeline_id}/sync",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "pipeline_id", value: request.pipelineId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: upsertPipelineSyncRequestSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: CrmSync.PutCrmSyncPutPipelineSyncConfigError,
      },
      options,
    );
  }
}

export namespace CrmSync {
  export type GetCrmSyncGetPipelineSyncConfigRequest = {
    pipelineId: number;
  };

  export const getCrmSyncGetPipelineSyncConfigRequestSchema: Schema<GetCrmSyncGetPipelineSyncConfigRequest> =
    s.lazySchema(() =>
      s.object<GetCrmSyncGetPipelineSyncConfigRequest>({
        pipelineId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetCrmSyncGetPipelineSyncConfigError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrmSyncGetPipelineSyncConfigError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCrmSyncListPipelinesRequest = {
    search?: string | null;
    /** @default 1 */
    page?: number;
    /** @default 10 */
    limit?: number;
    /** @default SortByPartnersCrmSyncApi.PipelineName */
    sortBy?: SortByPartnersCrmSyncApi;
    /** @default SortDirection.Asc */
    sortDirection?: SortDirection;
  };

  export const getCrmSyncListPipelinesRequestSchema: Schema<GetCrmSyncListPipelinesRequest> = s.lazySchema(
    () =>
      s.object<GetCrmSyncListPipelinesRequest>({
        search: s.optionalNullable(s.string()),
        page: s.defaulted(s.int().check(s.gte(1)), 1),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 10),
        sortBy: s.defaulted(sortByPartnersCrmSyncApiSchema, SortByPartnersCrmSyncApi.PipelineName),
        sortDirection: s.defaulted(sortDirectionSchema, SortDirection.Asc),
      }),
  );

  export class GetCrmSyncListPipelinesError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrmSyncListPipelinesError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PutCrmSyncPutPipelineSyncConfigRequest = {
    pipelineId: number;
    body: UpsertPipelineSyncRequest;
  };

  export const putCrmSyncPutPipelineSyncConfigRequestSchema: Schema<PutCrmSyncPutPipelineSyncConfigRequest> =
    s.lazySchema(() =>
      s.object<PutCrmSyncPutPipelineSyncConfigRequest>({
        pipelineId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: upsertPipelineSyncRequestSchema,
      }),
    );

  export class PutCrmSyncPutPipelineSyncConfigError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCrmSyncPutPipelineSyncConfigError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
