import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { campaignRequestSchema, type CampaignRequest } from "../models/campaign-request.js";
import { campaignResponseSchema, type CampaignResponse } from "../models/campaign-response.js";
import {
  campaign400ErrorCreateCampaignSchema,
  type Campaign400ErrorCreateCampaign,
} from "../models/campaign400-error-create-campaign.js";
import {
  campaignsCopyResponseSchema,
  type CampaignsCopyResponse,
} from "../models/campaigns-copy-response.js";
import { campaignsEditRequestSchema, type CampaignsEditRequest } from "../models/campaigns-edit-request.js";
import {
  campaignsLinksResponseSchema,
  type CampaignsLinksResponse,
} from "../models/campaigns-links-response.js";
import {
  campaignsResponseRetrieveACampaignSchema,
  type CampaignsResponseRetrieveACampaign,
} from "../models/campaigns-response-retrieve-acampaign.js";
import { campaignsResponseSchema, type CampaignsResponse } from "../models/campaigns-response.js";
import type { Servers } from "../servers.js";

export class Campaigns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create Campaign
   *
   * @returns 200
   *
   * @throws {@link Campaigns.CreateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCampaign(
    request: Campaigns.CreateCampaignRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CampaignResponse, Campaigns.CreateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/campaign"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => campaignRequestSchema)) },
      },
      {
        success: { kind: "json", schema: campaignResponseSchema },
        errorFactory: Campaigns.CreateCampaignError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Duplicate Campaign
   *
   * @returns 200
   *
   * @throws {@link Campaigns.DuplicateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  duplicateCampaign(
    request: Campaigns.DuplicateCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignsCopyResponse, Campaigns.DuplicateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/campaigns/{id}/copy"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignsCopyResponseSchema },
        errorFactory: Campaigns.DuplicateCampaignError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Edit Campaign
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  editCampaign(
    request: Campaigns.EditCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/campaigns/{id}/edit"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => campaignsEditRequestSchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Campaigns
   *
   * @returns 200
   *
   * @throws {@link Campaigns.ListAllCampaignsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCampaigns(
    request: Campaigns.ListAllCampaignsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CampaignsResponse, Campaigns.ListAllCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/campaigns"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "orders[sdate]", value: request.ordersSdate, schema: s.defaulted(s.string(), "ASC") },
          { name: "orders[ldate]", value: request.ordersLdate, schema: s.optional(s.string()) },
          { name: "filters[seriesid]", value: request.filtersSeriesid, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignsResponseSchema },
        errorFactory: Campaigns.ListAllCampaignsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Campaign
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACampaign(
    request: Campaigns.RetrieveACampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignsResponseRetrieveACampaign, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/campaigns/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignsResponseRetrieveACampaignSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Links Associated to Campaign
   *
   * @returns 200
   *
   * @throws {@link Campaigns.RetrieveLinksAssociatedCampaignError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveLinksAssociatedCampaign(
    request: Campaigns.RetrieveLinksAssociatedCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignsLinksResponse, Campaigns.RetrieveLinksAssociatedCampaignError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/campaigns/{id}/links"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignsLinksResponseSchema },
        errorFactory: Campaigns.RetrieveLinksAssociatedCampaignError,
      },
      options,
    );
  }
}

export namespace Campaigns {
  export type CreateCampaignRequest = {
    body?: CampaignRequest;
  };

  export class CreateCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"campaign400ErrorCreateCampaign", Campaign400ErrorCreateCampaign>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaignError> = [
      {
        on: 400,
        kind: "campaign400ErrorCreateCampaign",
        decode: { kind: "json", schema: campaign400ErrorCreateCampaignSchema },
      },
    ];
  }

  export type DuplicateCampaignRequest = {
    /** id of the source campaign */
    id: number;
  };

  export class DuplicateCampaignError extends ApiError {
    declare readonly payload: Declared<"error400", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<DuplicateCampaignError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type EditCampaignRequest = {
    id: number;
    body?: CampaignsEditRequest;
  };

  export type ListAllCampaignsRequest = {
    /** Order campaigns by send date @default "ASC" */
    ordersSdate?: string;
    /** Order campaigns by last send date */
    ordersLdate?: string;
    /** Filter to return the campaigns from the targeted automationId/seriesIds */
    filtersSeriesid?: number;
  };

  export class ListAllCampaignsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllCampaignsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveACampaignRequest = {
    /** ID of campaign to retrieve */
    id: number;
  };

  export type RetrieveLinksAssociatedCampaignRequest = {
    /** ID of campaign to retrieve Links for */
    id: number;
  };

  export class RetrieveLinksAssociatedCampaignError extends ApiError {
    declare readonly payload: Declared<"error404", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveLinksAssociatedCampaignError> = [
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
