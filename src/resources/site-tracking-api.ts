import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { siteTrackingRequestSchema, type SiteTrackingRequest } from "../models/site-tracking-request.js";
import { siteTrackingResponseSchema, type SiteTrackingResponse } from "../models/site-tracking-response.js";
import type { Servers } from "../servers.js";

export class SiteTrackingApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Enable/disable
   *
   * @remarks
   * Enable or disable site tracking
   *
   * @returns 200
   *
   * @throws {@link SiteTrackingApi.EnableDisableSiteTrackingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableDisableSiteTracking(
    request: SiteTrackingApi.EnableDisableSiteTrackingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SiteTrackingResponse, SiteTrackingApi.EnableDisableSiteTrackingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/siteTracking"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => siteTrackingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: siteTrackingResponseSchema },
        errorFactory: SiteTrackingApi.EnableDisableSiteTrackingError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Site Tracking Code
   *
   * @remarks
   * Get site tracking code
   *
   * @returns 200
   *
   * @throws {@link SiteTrackingApi.RetrieveSiteTrackingCodeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveSiteTrackingCode(
    options?: RequestOptions,
  ): ApiPromise<unknown, SiteTrackingApi.RetrieveSiteTrackingCodeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/siteTracking/code"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: SiteTrackingApi.RetrieveSiteTrackingCodeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Status
   *
   * @remarks
   * Get site tracking status (enabled or disabled)
   *
   * @returns 200
   *
   * @throws {@link SiteTrackingApi.RetrieveSiteTrackingStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveSiteTrackingStatus(
    options?: RequestOptions,
  ): ApiPromise<SiteTrackingResponse, SiteTrackingApi.RetrieveSiteTrackingStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/siteTracking"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: siteTrackingResponseSchema },
        errorFactory: SiteTrackingApi.RetrieveSiteTrackingStatusError,
      },
      options,
    );
  }
}

export namespace SiteTrackingApi {
  export type EnableDisableSiteTrackingRequest = {
    body?: SiteTrackingRequest;
  };

  export class EnableDisableSiteTrackingError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<EnableDisableSiteTrackingError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class RetrieveSiteTrackingCodeError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveSiteTrackingCodeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class RetrieveSiteTrackingStatusError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveSiteTrackingStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
