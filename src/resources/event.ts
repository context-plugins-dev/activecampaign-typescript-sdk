import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { eventRequestSchema, type EventRequest } from "../models/event-request.js";
import { eventResponseSchema, type EventResponse } from "../models/event-response.js";
import type { Servers } from "../servers.js";

export class Event {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Track event
   *
   * @remarks
   * Track an event using event tracking. Event Tracking must be toggled on in your ActiveCampaign
   * account on "Website" -> "Site Tracking" (scroll down to Event tracking) in order for this call
   * to work.
   *
   * @returns 200
   *
   * @throws {@link Event.TrackEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  trackEvent(
    request: Event.TrackEventRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EventResponse, Event.TrackEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultTrackcmpEventApi("/event"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => eventRequestSchema)) },
      },
      {
        success: { kind: "json", schema: eventResponseSchema },
        errorFactory: Event.TrackEventError,
      },
      options,
    );
  }
}

export namespace Event {
  export type TrackEventRequest = {
    body?: EventRequest;
  };

  export class TrackEventError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<TrackEventError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
