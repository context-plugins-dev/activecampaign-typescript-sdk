import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  webhookEventsResponseSchema,
  type WebhookEventsResponse,
} from "../models/webhook-events-response.js";
import {
  webhooksRequestUpdateWebhookSchema,
  type WebhooksRequestUpdateWebhook,
} from "../models/webhooks-request-update-webhook.js";
import { webhooksRequestSchema, type WebhooksRequest } from "../models/webhooks-request.js";
import { webhooksResponseSchema, type WebhooksResponse } from "../models/webhooks-response.js";
import type { Servers } from "../servers.js";

export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Webhook
   *
   * @remarks
   * Create a new webhook
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhook(
    request: Webhooks.CreateWebhookRequest = {},
    options?: RequestOptions,
  ): ApiPromise<WebhooksResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/webhooks"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => webhooksRequestSchema)) },
      },
      {
        success: { kind: "json", schema: webhooksResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Webhook
   *
   * @remarks
   * Delete an existing webhook
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhook(
    request: Webhooks.DeleteWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/webhooks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Webhook Events
   *
   * @remarks
   * List all available webhook events
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAListOfWebhookEvents(options?: RequestOptions): ApiPromise<WebhookEventsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhook/events"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhookEventsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Webhooks
   *
   * @remarks
   * List all existing webhooks
   *
   * @returns 200
   *
   * @throws {@link Webhooks.GetAListOfWebhooksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAListOfWebhooks(
    request: Webhooks.GetAListOfWebhooksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Webhooks.GetAListOfWebhooksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhooks"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[name]", value: request.filtersName, schema: s.optional(s.string()) },
          { name: "filters[url]", value: request.filtersUrl, schema: s.optional(s.string()) },
          { name: "filters[listid]", value: request.filtersListid, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Webhooks.GetAListOfWebhooksError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Webhook
   *
   * @remarks
   * Retrieve an existing webhook
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhook(
    request: Webhooks.GetWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhooksResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/webhooks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: webhooksResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Webhook
   *
   * @remarks
   * Update an existing webhook
   *
   * @returns 200
   *
   * @throws {@link Webhooks.UpdateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWebhook(
    request: Webhooks.UpdateWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<WebhooksResponse, Webhooks.UpdateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/webhooks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webhooksRequestUpdateWebhookSchema)),
        },
      },
      {
        success: { kind: "json", schema: webhooksResponseSchema },
        errorFactory: Webhooks.UpdateWebhookError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type CreateWebhookRequest = {
    body?: WebhooksRequest;
  };

  export type DeleteWebhookRequest = {
    /** The webhook id */
    id: number;
  };

  export type GetAListOfWebhooksRequest = {
    /** Filter by webhook name */
    filtersName?: string;
    /** Filter by webhook url */
    filtersUrl?: string;
    /** Filter by webhook's associated list */
    filtersListid?: string;
  };

  export class GetAListOfWebhooksError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetAListOfWebhooksError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetWebhookRequest = {
    id: number;
  };

  export type UpdateWebhookRequest = {
    /** The webhook id */
    id: number;
    body?: WebhooksRequestUpdateWebhook;
  };

  export class UpdateWebhookError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWebhookError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
