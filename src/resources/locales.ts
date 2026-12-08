import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  localeCatalogsResponseSchema,
  type LocaleCatalogsResponse,
} from "../models/locale-catalogs-response.js";
import type { Servers } from "../servers.js";

/**
 * Supported language and timezone catalogs.
 */
export class Locales {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get supported language and timezone catalogs
   *
   * @remarks
   * Returns the same catalogs ARC uses to validate the language and timezone fields on the
   * child-account PUT endpoint, so dropdowns and write-side validation stay in sync.
   *
   * @returns Supported language and timezone catalogs for the account-edit dropdowns.
   *
   * @throws {@link Locales.GetLocalesGetCatalogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLocalesGetCatalogs(
    options?: RequestOptions,
  ): ApiPromise<LocaleCatalogsResponse, Locales.GetLocalesGetCatalogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/locales/v1/catalogs"),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: localeCatalogsResponseSchema },
        errorFactory: Locales.GetLocalesGetCatalogsError,
      },
      options,
    );
  }
}

export namespace Locales {
  export class GetLocalesGetCatalogsError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLocalesGetCatalogsError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 503, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
