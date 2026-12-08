import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import {
  templateShareResponseSchema,
  type TemplateShareResponse,
} from "../models/unions/template-share-response.js";
import type { Servers } from "../servers.js";

export class TemplateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create Shareable Campaign Template Link
   *
   * @remarks
   * Create a shareable link to a campaign template
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createShareableCampaignTemplateLink(
    request: TemplateApi.CreateShareableCampaignTemplateLinkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TemplateShareResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultV2TemplateApi("/template/share"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "api_key", value: request.apiKey, schema: s.optional(s.string()) },
          { name: "id", value: request.id, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: templateShareResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace TemplateApi {
  export type CreateShareableCampaignTemplateLinkRequest = {
    /** ActiveCampaign Account API Key */
    apiKey?: string;
    /** The id of the campaign template to be shared */
    id?: number;
  };
}
