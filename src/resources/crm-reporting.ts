import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  pipelinesListResponseSchema,
  type PipelinesListResponse,
} from "../models/pipelines-list-response.js";
import {
  pipelinesSummaryResponseSchema,
  type PipelinesSummaryResponse,
} from "../models/pipelines-summary-response.js";
import type { Servers } from "../servers.js";

/**
 * Read-only CRM pipeline reporting and metrics.
 */
export class CrmReporting {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List sync-enabled pipelines with deal counts, conversion %, revenue, and top…
   *
   * @returns Top Deals: per-pipeline counts, conversion, revenue, and top child account.
   *
   * @throws {@link CrmReporting.GetCrmReportingListPipelinesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrmReportingListPipelines(
    request: CrmReporting.GetCrmReportingListPipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<PipelinesListResponse, CrmReporting.GetCrmReportingListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/crm-reporting/v1/pipelines",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "start_date", value: request.startDate, schema: s.dateOnly() },
          { name: "end_date", value: request.endDate, schema: s.dateOnly() },
          { name: "timezone", value: request.timezone, schema: s.defaulted(s.string(), "UTC") },
          { name: "search", value: request.search, schema: s.optionalNullable(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pipelinesListResponseSchema },
        errorFactory: CrmReporting.GetCrmReportingListPipelinesError,
      },
      options,
    );
  }

  /**
   * Aggregate summary metric cards: deal counts, revenue, conversion %, average…
   *
   * @returns Top Deals: aggregate summary rolled up across all sync-enabled pipelines.
   *
   * @throws {@link CrmReporting.GetCrmReportingPipelinesSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrmReportingPipelinesSummary(
    request: CrmReporting.GetCrmReportingPipelinesSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<PipelinesSummaryResponse, CrmReporting.GetCrmReportingPipelinesSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/crm-reporting/v1/pipelines/summary",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [
          { name: "start_date", value: request.startDate, schema: s.dateOnly() },
          { name: "end_date", value: request.endDate, schema: s.dateOnly() },
          { name: "timezone", value: request.timezone, schema: s.defaulted(s.string(), "UTC") },
          { name: "search", value: request.search, schema: s.optionalNullable(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pipelinesSummaryResponseSchema },
        errorFactory: CrmReporting.GetCrmReportingPipelinesSummaryError,
      },
      options,
    );
  }
}

export namespace CrmReporting {
  export type GetCrmReportingListPipelinesRequest = {
    startDate: string;
    endDate: string;
    /** @default "UTC" */
    timezone?: string;
    search?: string | null;
    /** @default 1 */
    page?: number;
    /** @default 10 */
    limit?: number;
  };

  export const getCrmReportingListPipelinesRequestSchema: Schema<GetCrmReportingListPipelinesRequest> =
    s.lazySchema(() =>
      s.object<GetCrmReportingListPipelinesRequest>({
        startDate: s.dateOnly(),
        endDate: s.dateOnly(),
        timezone: s.defaulted(s.string(), "UTC"),
        search: s.optionalNullable(s.string()),
        page: s.defaulted(s.int().check(s.gte(1)), 1),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      }),
    );

  export class GetCrmReportingListPipelinesError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrmReportingListPipelinesError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetCrmReportingPipelinesSummaryRequest = {
    startDate: string;
    endDate: string;
    /** @default "UTC" */
    timezone?: string;
    search?: string | null;
  };

  export class GetCrmReportingPipelinesSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrmReportingPipelinesSummaryError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
