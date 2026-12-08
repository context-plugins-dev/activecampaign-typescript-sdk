import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  broadcastMetricsResponseSchema,
  type BroadcastMetricsResponse,
} from "../models/broadcast-metrics-response.js";
import {
  smsBroadcastsExportRequestSchema,
  type SmsBroadcastsExportRequest,
} from "../models/sms-broadcasts-export-request.js";
import {
  smsBroadcastsMetricsRequestSchema,
  type SmsBroadcastsMetricsRequest,
} from "../models/sms-broadcasts-metrics-request.js";
import {
  smsBroadcastsMetricsSnapshotRequestSchema,
  type SmsBroadcastsMetricsSnapshotRequest,
} from "../models/sms-broadcasts-metrics-snapshot-request.js";
import { snapshotResponseSchema, type SnapshotResponse } from "../models/snapshot-response.js";
import type { Servers } from "../servers.js";

export class Metrics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Export Broadcast Metrics
   *
   * @remarks
   * Export broadcast performance metrics as CSV
   *
   * @returns Export generated successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportBroadcastMetrics(
    request: Metrics.ExportBroadcastMetricsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts/export"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: smsBroadcastsExportRequestSchema },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get All Broadcast Metrics
   *
   * @remarks
   * Returns metrics for specified broadcast IDs
   *
   * @returns Metrics retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcastMetrics(
    request: Metrics.GetBroadcastMetricsRequest,
    options?: RequestOptions,
  ): ApiPromise<BroadcastMetricsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts/metrics"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: smsBroadcastsMetricsRequestSchema },
      },
      {
        success: { kind: "json", schema: broadcastMetricsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Broadcast Snapshot
   *
   * @remarks
   * Returns snapshot data for all broadcasts
   *
   * @returns Snapshot retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcastSnapshot(
    request: Metrics.GetBroadcastSnapshotRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SnapshotResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts/metrics/snapshot"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: snapshotResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Broadcast Snapshot
   *
   * @remarks
   * Returns snapshot for specified broadcast IDs
   *
   * @returns Snapshot retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcastSnapshotByIds(
    request: Metrics.GetBroadcastSnapshotByIdsRequest,
    options?: RequestOptions,
  ): ApiPromise<SnapshotResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts/metrics/snapshot"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: smsBroadcastsMetricsSnapshotRequestSchema },
      },
      {
        success: { kind: "json", schema: snapshotResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Metrics {
  export type ExportBroadcastMetricsRequest = {
    body: SmsBroadcastsExportRequest;
  };

  export type GetBroadcastMetricsRequest = {
    /** Start date for metrics (YYYY-MM-DD) */
    startDate?: string;
    /** End date for metrics (YYYY-MM-DD) */
    endDate?: string;
    body: SmsBroadcastsMetricsRequest;
  };

  export type GetBroadcastSnapshotRequest = {
    /** Start date for snapshot (YYYY-MM-DD) */
    startDate?: string;
    /** End date for snapshot (YYYY-MM-DD) */
    endDate?: string;
  };

  export type GetBroadcastSnapshotByIdsRequest = {
    body: SmsBroadcastsMetricsSnapshotRequest;
  };
}
