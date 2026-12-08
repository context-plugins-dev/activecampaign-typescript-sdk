import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  messagesRequestUpdateAMessageSchema,
  type MessagesRequestUpdateAMessage,
} from "../models/messages-request-update-amessage.js";
import { messagesRequestSchema, type MessagesRequest } from "../models/messages-request.js";
import {
  messagesResponseListAllMessagesSchema,
  type MessagesResponseListAllMessages,
} from "../models/messages-response-list-all-messages.js";
import {
  messagesResponseRetrieveAMessageSchema,
  type MessagesResponseRetrieveAMessage,
} from "../models/messages-response-retrieve-amessage.js";
import {
  messagesResponseUpdateAMessageSchema,
  type MessagesResponseUpdateAMessage,
} from "../models/messages-response-update-amessage.js";
import { messagesResponseSchema, type MessagesResponse } from "../models/messages-response.js";
import {
  messages404ErrorModelSchema,
  type Messages404ErrorModel,
} from "../models/messages404-error-model.js";
import type { Servers } from "../servers.js";

export class Messages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Message
   *
   * @returns 201
   *
   * @throws {@link Messages.CreateANewMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewMessage(
    request: Messages.CreateANewMessageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<MessagesResponse, Messages.CreateANewMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/messages"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => messagesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: messagesResponseSchema },
        errorFactory: Messages.CreateANewMessageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Message
   *
   * @returns 200
   *
   * @throws {@link Messages.DeleteAMessageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAMessage(
    request: Messages.DeleteAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Messages.DeleteAMessageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/messages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Messages.DeleteAMessageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Messages
   *
   * @returns 200
   *
   * @throws {@link Messages.ListAllMessagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllMessages(
    options?: RequestOptions,
  ): ApiPromise<MessagesResponseListAllMessages, Messages.ListAllMessagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/messages"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: messagesResponseListAllMessagesSchema },
        errorFactory: Messages.ListAllMessagesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Message
   *
   * @returns 200
   *
   * @throws {@link Messages.RetrieveAMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAMessage(
    request: Messages.RetrieveAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<MessagesResponseRetrieveAMessage, Messages.RetrieveAMessageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/messages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: messagesResponseRetrieveAMessageSchema },
        errorFactory: Messages.RetrieveAMessageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Message
   *
   * @returns 200
   *
   * @throws {@link Messages.UpdateAMessageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAMessage(
    request: Messages.UpdateAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<MessagesResponseUpdateAMessage, Messages.UpdateAMessageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/messages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => messagesRequestUpdateAMessageSchema)),
        },
      },
      {
        success: { kind: "json", schema: messagesResponseUpdateAMessageSchema },
        errorFactory: Messages.UpdateAMessageError,
      },
      options,
    );
  }
}

export namespace Messages {
  export type CreateANewMessageRequest = {
    body?: MessagesRequest;
  };

  export class CreateANewMessageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateANewMessageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteAMessageRequest = {
    /** ID of the message to delete */
    id: string;
  };

  export class DeleteAMessageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAMessageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllMessagesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllMessagesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAMessageRequest = {
    /** ID of the message to retrieve */
    id: string;
  };

  export class RetrieveAMessageError extends ApiError {
    declare readonly payload: Declared<"messages404ErrorModel", Messages404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAMessageError> = [
      {
        on: 404,
        kind: "messages404ErrorModel",
        decode: { kind: "json", schema: messages404ErrorModelSchema },
      },
    ];
  }

  export type UpdateAMessageRequest = {
    /** ID of the message to update */
    id: string;
    body?: MessagesRequestUpdateAMessage;
  };

  export class UpdateAMessageError extends ApiError {
    declare readonly payload: Declared<"messages404ErrorModel", Messages404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAMessageError> = [
      {
        on: 404,
        kind: "messages404ErrorModel",
        decode: { kind: "json", schema: messages404ErrorModelSchema },
      },
    ];
  }
}
