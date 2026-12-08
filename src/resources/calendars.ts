import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  calendarsRequestUpdateACalendarFeedSchema,
  type CalendarsRequestUpdateACalendarFeed,
} from "../models/calendars-request-update-acalendar-feed.js";
import { calendarsRequestSchema, type CalendarsRequest } from "../models/calendars-request.js";
import {
  calendarsResponseListAllCalendarFeedsSchema,
  type CalendarsResponseListAllCalendarFeeds,
} from "../models/calendars-response-list-all-calendar-feeds.js";
import {
  calendarsResponseListAllCalendarFeeds1Schema,
  type CalendarsResponseListAllCalendarFeeds1,
} from "../models/calendars-response-list-all-calendar-feeds1.js";
import { calendarsResponseSchema, type CalendarsResponse } from "../models/calendars-response.js";
import {
  calendars404ErrorListAllCalendarFeeds1Schema,
  type Calendars404ErrorListAllCalendarFeeds1,
} from "../models/calendars404-error-list-all-calendar-feeds1.js";
import type { Servers } from "../servers.js";

export class Calendars {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Calendar Feed
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createACalendarFeed(
    request: Calendars.CreateACalendarFeedRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CalendarsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/calendars"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => calendarsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: calendarsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Calendar Feeds
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCalendarFeeds(
    options?: RequestOptions,
  ): ApiPromise<CalendarsResponseListAllCalendarFeeds, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/calendars"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: calendarsResponseListAllCalendarFeedsSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Calendar Feed
   *
   * @returns 200
   *
   * @throws {@link Calendars.ListAllCalendarFeeds1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCalendarFeeds1(
    request: Calendars.ListAllCalendarFeeds1Request,
    options?: RequestOptions,
  ): ApiPromise<CalendarsResponseListAllCalendarFeeds1, Calendars.ListAllCalendarFeeds1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/calendars/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: calendarsResponseListAllCalendarFeeds1Schema },
        errorFactory: Calendars.ListAllCalendarFeeds1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Calendar Feed
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeACalendarFeed(
    request: Calendars.RemoveACalendarFeedRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/calendars/{id}"),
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
   * ActiveCampaign Update a Calendar Feed
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACalendarFeed(
    request: Calendars.UpdateACalendarFeedRequest,
    options?: RequestOptions,
  ): ApiPromise<CalendarsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/calendars/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => calendarsRequestUpdateACalendarFeedSchema)),
        },
      },
      {
        success: { kind: "json", schema: calendarsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Calendars {
  export type CreateACalendarFeedRequest = {
    body?: CalendarsRequest;
  };

  export type ListAllCalendarFeeds1Request = {
    /** ID of the calendar feed to retrieve */
    id: number;
  };

  export class ListAllCalendarFeeds1Error extends ApiError {
    declare readonly payload:
      | Declared<"calendars404ErrorListAllCalendarFeeds1", Calendars404ErrorListAllCalendarFeeds1>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAllCalendarFeeds1Error> = [
      {
        on: 404,
        kind: "calendars404ErrorListAllCalendarFeeds1",
        decode: { kind: "json", schema: calendars404ErrorListAllCalendarFeeds1Schema },
      },
    ];
  }

  export type RemoveACalendarFeedRequest = {
    /** ID of the calendar feed to delete */
    id: number;
  };

  export type UpdateACalendarFeedRequest = {
    /** ID of the calendar feed to update */
    id: number;
    body?: CalendarsRequestUpdateACalendarFeed;
  };
}
