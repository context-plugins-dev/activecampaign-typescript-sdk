import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { brandingsRequestSchema, type BrandingsRequest } from "../models/brandings-request.js";
import {
  brandingsResponseBrandingsSchema,
  type BrandingsResponseBrandings,
} from "../models/brandings-response-brandings.js";
import { brandingsResponseSchema, type BrandingsResponse } from "../models/brandings-response.js";
import type { Servers } from "../servers.js";

export class BrandingApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign List All Brandings
   *
   * @remarks
   * List all existing branding resources
   *
   * @returns 200
   *
   * @throws {@link BrandingApi.BrandingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  brandings(
    request: BrandingApi.BrandingsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BrandingsResponseBrandings, BrandingApi.BrandingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/brandings"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "api_key", value: request.apiKey, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: brandingsResponseBrandingsSchema },
        errorFactory: BrandingApi.BrandingsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Branding
   *
   * @remarks
   * Retrieve an existing branding resource
   *
   * @returns 200
   *
   * @throws {@link BrandingApi.GetBrandingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBranding(
    request: BrandingApi.GetBrandingRequest,
    options?: RequestOptions,
  ): ApiPromise<BrandingsResponse, BrandingApi.GetBrandingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/brandings/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: brandingsResponseSchema },
        errorFactory: BrandingApi.GetBrandingError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Branding
   *
   * @remarks
   * Update an existing branding resource
   *
   * @returns 200
   *
   * @throws {@link BrandingApi.UpdateBrandingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBranding(
    request: BrandingApi.UpdateBrandingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BrandingsResponse, BrandingApi.UpdateBrandingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/brandings/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.defaulted(s.int(), 1) }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => brandingsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: brandingsResponseSchema },
        errorFactory: BrandingApi.UpdateBrandingError,
      },
      options,
    );
  }
}

export namespace BrandingApi {
  export type BrandingsRequestParams = {
    /** ActiveCampaign API key */
    apiKey?: string;
  };

  export class BrandingsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<BrandingsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetBrandingRequest = {
    id: number;
  };

  export class GetBrandingError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetBrandingError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateBrandingRequest = {
    /** Branding ID @default 1 */
    id?: number;
    body?: BrandingsRequest;
  };

  export class UpdateBrandingError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBrandingError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
