import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  automationsResponseGetAutomationsByIdSchema,
  type AutomationsResponseGetAutomationsById,
} from "../models/automations-response-get-automations-by-id.js";
import { automationsResponseSchema, type AutomationsResponse } from "../models/automations-response.js";
import type { Servers } from "../servers.js";

export class Automations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Copy of List All Automations
   *
   * @returns 200
   *
   * @throws {@link Automations.GetAutomationsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomationsById(
    request: Automations.GetAutomationsByIdRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AutomationsResponseGetAutomationsById, Automations.GetAutomationsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/automations/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          {
            name: "id",
            value: request.id,
            schema: s.defaulted(s.string(), "ID of the automation to be retrieved"),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: automationsResponseGetAutomationsByIdSchema },
        errorFactory: Automations.GetAutomationsByIdError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Copy of List All Automations
   *
   * @returns 200
   *
   * @throws {@link Automations.GetAutomations1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomations1(
    request: Automations.GetAutomations1Request = {},
    options?: RequestOptions,
  ): ApiPromise<AutomationsResponse, Automations.GetAutomations1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/automations/{automationId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          {
            name: "automationId",
            value: request.automationId,
            schema: s.defaulted(s.string(), "Id of the automation to be retrieved"),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: automationsResponseSchema },
        errorFactory: Automations.GetAutomations1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Automations
   *
   * @returns 200
   *
   * @throws {@link Automations.ListAllAutomationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllAutomations(
    options?: RequestOptions,
  ): ApiPromise<AutomationsResponse, Automations.ListAllAutomationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/automations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: automationsResponseSchema },
        errorFactory: Automations.ListAllAutomationsError,
      },
      options,
    );
  }
}

export namespace Automations {
  export type GetAutomationsByIdRequest = {
    /** @default "ID of the automation to be retrieved" */
    id?: string;
  };

  export class GetAutomationsByIdError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomationsByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetAutomations1Request = {
    /** @default "Id of the automation to be retrieved" */
    automationId?: string;
  };

  export class GetAutomations1Error extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomations1Error> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllAutomationsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllAutomationsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
