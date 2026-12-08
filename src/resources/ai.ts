import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { aiBroadcastRequestSchema, type AiBroadcastRequest } from "../models/ai-broadcast-request.js";
import { aiBroadcastResponseSchema, type AiBroadcastResponse } from "../models/ai-broadcast-response.js";
import { aiBroadcastStatusSchema, type AiBroadcastStatus } from "../models/ai-broadcast-status.js";
import {
  aiBroadcastUpdateRequestSchema,
  type AiBroadcastUpdateRequest,
} from "../models/ai-broadcast-update-request.js";
import type { Servers } from "../servers.js";

export class Ai {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create AI-generated Broadcast
   *
   * @remarks
   * Creates a broadcast using AI based on prompt and tone
   *
   * @returns AI broadcast request initiated
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAiBroadcast(
    request: Ai.CreateAiBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<AiBroadcastResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sms/broadcasts/ai"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: aiBroadcastRequestSchema },
      },
      {
        success: { kind: "json", schema: aiBroadcastResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get AI Broadcast Request Status
   *
   * @remarks
   * Returns the current status of the AI process execution
   *
   * @returns Status retrieved successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiBroadcastStatus(
    request: Ai.GetAiBroadcastStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<AiBroadcastStatus, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sms/broadcasts/ai/{Id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: aiBroadcastStatusSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update Broadcast with AI
   *
   * @remarks
   * Updates an existing broadcast using AI
   *
   * @returns AI broadcast update request initiated
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAiBroadcast(
    request: Ai.UpdateAiBroadcastRequest,
    options?: RequestOptions,
  ): ApiPromise<AiBroadcastResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sms/broadcasts/ai"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: aiBroadcastUpdateRequestSchema },
      },
      {
        success: { kind: "json", schema: aiBroadcastResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Ai {
  export type CreateAiBroadcastRequest = {
    body: AiBroadcastRequest;
  };

  export type GetAiBroadcastStatusRequest = {
    /** Request ID from AI broadcast creation */
    id: string;
  };

  export type UpdateAiBroadcastRequest = {
    body: AiBroadcastUpdateRequest;
  };
}
