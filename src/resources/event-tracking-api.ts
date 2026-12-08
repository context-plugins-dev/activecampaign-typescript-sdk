import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  eventTrackingEventsRequestSchema,
  type EventTrackingEventsRequest,
} from "../models/event-tracking-events-request.js";
import {
  eventTrackingEventsResponseSchema,
  type EventTrackingEventsResponse,
} from "../models/event-tracking-events-response.js";
import { eventTrackingRequestSchema, type EventTrackingRequest } from "../models/event-tracking-request.js";
import type { Servers } from "../servers.js";

export class EventTrackingApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a New Event (name Only)
   *
   * @remarks
   * Create a new event tracking event (name only)
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewEventNameOnly(
    request: EventTrackingApi.CreateANewEventNameOnlyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EventTrackingEventsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/eventTrackingEvents"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => eventTrackingEventsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: eventTrackingEventsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Enable/disable
   *
   * @remarks
   * Enable or disable event tracking
   *
   * @returns 200
   *
   * @throws {@link EventTrackingApi.EnableDisableEventTrackingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableDisableEventTracking(
    request: EventTrackingApi.EnableDisableEventTrackingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, EventTrackingApi.EnableDisableEventTrackingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/eventTracking"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => eventTrackingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: EventTrackingApi.EnableDisableEventTrackingError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Events (names Only)
   *
   * @remarks
   * List the names of tracked events
   *
   * @returns 200
   *
   * @throws {@link EventTrackingApi.ListAllEventTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllEventTypes(options?: RequestOptions): ApiPromise<unknown, EventTrackingApi.ListAllEventTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/eventTrackingEvents"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: EventTrackingApi.ListAllEventTypesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete Event (name Only)
   *
   * @remarks
   * Remove an existing event tracking event (name only)
   *
   * @returns 200
   *
   * @throws {@link EventTrackingApi.RemoveEventNameOnlyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeEventNameOnly(
    request: EventTrackingApi.RemoveEventNameOnlyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, EventTrackingApi.RemoveEventNameOnlyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/eventTrackingEvents/{eventName}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "eventName", value: request.eventName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EventTrackingApi.RemoveEventNameOnlyError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Event Tracking Status
   *
   * @remarks
   * Get event tracking status (enabled or disabled)
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveEventTrackingStatus(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/eventTracking"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace EventTrackingApi {
  export type CreateANewEventNameOnlyRequest = {
    body?: EventTrackingEventsRequest;
  };

  export type EnableDisableEventTrackingRequest = {
    body?: EventTrackingRequest;
  };

  export class EnableDisableEventTrackingError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<EnableDisableEventTrackingError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllEventTypesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllEventTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RemoveEventNameOnlyRequest = {
    /**
     * Name of event to delete. Spaces in names are allowed, but must be encoded (for example,
     * "my%20event").
     */
    eventName: string;
  };

  export class RemoveEventNameOnlyError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveEventNameOnlyError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
