import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import {
  failureDetailsResponseSchema,
  type FailureDetailsResponse,
} from "../models/failure-details-response.js";
import type { Servers } from "../servers.js";

export class Failures {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Get Broadcast Failure Details
   *
   * @remarks
   * Returns grouping and counts of failures for the broadcast
   *
   * @returns Failure details retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBroadcastFailures(
    request: Failures.GetBroadcastFailuresRequest,
    options?: RequestOptions,
  ): ApiPromise<FailureDetailsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts/metrics/{broadcastId}/failures"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "broadcastId", value: request.broadcastId, schema: s.int() }],
        query: [
          { name: "start_date", value: request.startDate, schema: s.optional(s.dateOnly()) },
          { name: "end_date", value: request.endDate, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: failureDetailsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Failures {
  export type GetBroadcastFailuresRequest = {
    /** Broadcast ID */
    broadcastId: number;
    /** Start date (YYYY-MM-DD) */
    startDate?: string;
    /** End date (YYYY-MM-DD) */
    endDate?: string;
  };
}
