import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { filtersDeliverabilitySchema, type FiltersDeliverability } from "../models/filters-deliverability.js";
import { filtersEngagementSchema, type FiltersEngagement } from "../models/filters-engagement.js";
import { orderFieldSchema, type OrderField } from "../models/order-field.js";
import { recipientsResponseSchema, type RecipientsResponse } from "../models/recipients-response.js";
import {
  smsBroadcastsRecipientsExportRequestSchema,
  type SmsBroadcastsRecipientsExportRequest,
} from "../models/sms-broadcasts-recipients-export-request.js";
import type { Servers } from "../servers.js";

export class Recipients {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Export Broadcast Recipients
   *
   * @remarks
   * Export recipient data as CSV including full contact records
   *
   * @returns Export generated successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportBroadcastRecipients(
    request: Recipients.ExportBroadcastRecipientsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts/{broadcastId}/recipients/export"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "broadcastId", value: request.broadcastId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: smsBroadcastsRecipientsExportRequestSchema },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Broadcast Recipients
   *
   * @remarks
   * Fetch all contacts who were sent a specific broadcast
   *
   * @returns Recipients retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcastRecipients(
    request: Recipients.GetBroadcastRecipientsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecipientsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts/{broadcastId}/recipients"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "broadcastId", value: request.broadcastId, schema: s.int() }],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
          {
            name: "filters[deliverability][]",
            value: request.filtersDeliverability,
            schema: s.optional(s.array(s.lazy(() => filtersDeliverabilitySchema))),
          },
          {
            name: "filters[engagement][]",
            value: request.filtersEngagement,
            schema: s.optional(s.array(s.lazy(() => filtersEngagementSchema))),
          },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          {
            name: "order[field]",
            value: request.orderField,
            schema: s.optional(s.lazy(() => orderFieldSchema)),
          },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recipientsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Recipients {
  export type ExportBroadcastRecipientsRequest = {
    /** Broadcast ID */
    broadcastId: number;
    body: SmsBroadcastsRecipientsExportRequest;
  };

  export type GetBroadcastRecipientsRequest = {
    /** Broadcast ID */
    broadcastId: number;
    /** Start date (YYYY-MM-DD) */
    startDate?: string;
    /** End date (YYYY-MM-DD) */
    endDate?: string;
    /** Filter by deliverability status */
    filtersDeliverability?: FiltersDeliverability[];
    /** Filter by engagement type */
    filtersEngagement?: FiltersEngagement[];
    /** Search contacts by name or phone */
    search?: string;
    /** Order by field */
    orderField?: OrderField;
    /** Offset for pagination @default 0 */
    offset?: number;
    /** Number of items to return @default 20 */
    limit?: number;
  };
}
