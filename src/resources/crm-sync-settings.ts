import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import { settingsResponseSchema, type SettingsResponse } from "../models/settings-response.js";
import {
  updateSettingsRequestSchema,
  type UpdateSettingsRequest,
} from "../models/update-settings-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage CRM synchronization settings.
 */
export class CrmSyncSettings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get CRM sync settings
   *
   * @returns Current sync settings
   *
   * @throws {@link CrmSyncSettings.GetCrmSyncSettingsGetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrmSyncSettingsGet(
    options?: RequestOptions,
  ): ApiPromise<SettingsResponse, CrmSyncSettings.GetCrmSyncSettingsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/crm-sync/v1/settings"),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: settingsResponseSchema },
        errorFactory: CrmSyncSettings.GetCrmSyncSettingsGetError,
      },
      options,
    );
  }

  /**
   * Update CRM sync settings
   *
   * @returns Settings updated successfully
   *
   * @throws {@link CrmSyncSettings.PutCrmSyncSettingsUpdateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCrmSyncSettingsUpdate(
    request: CrmSyncSettings.PutCrmSyncSettingsUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<SettingsResponse, CrmSyncSettings.PutCrmSyncSettingsUpdateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi("/api/crm-sync/v1/settings"),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateSettingsRequestSchema },
      },
      {
        success: { kind: "json", schema: settingsResponseSchema },
        errorFactory: CrmSyncSettings.PutCrmSyncSettingsUpdateError,
      },
      options,
    );
  }
}

export namespace CrmSyncSettings {
  export class GetCrmSyncSettingsGetError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrmSyncSettingsGetError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PutCrmSyncSettingsUpdateRequest = {
    body: UpdateSettingsRequest;
  };

  export class PutCrmSyncSettingsUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCrmSyncSettingsUpdateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
