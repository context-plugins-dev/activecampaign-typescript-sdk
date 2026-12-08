import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  notesRequestUpdateANoteSchema,
  type NotesRequestUpdateANote,
} from "../models/notes-request-update-anote.js";
import { notesRequestSchema, type NotesRequest } from "../models/notes-request.js";
import {
  notesResponseCreateANoteSchema,
  type NotesResponseCreateANote,
} from "../models/notes-response-create-anote.js";
import {
  notesResponseRetrieveANoteSchema,
  type NotesResponseRetrieveANote,
} from "../models/notes-response-retrieve-anote.js";
import {
  notesResponseUpdateANoteSchema,
  type NotesResponseUpdateANote,
} from "../models/notes-response-update-anote.js";
import { notesResponseSchema, type NotesResponse } from "../models/notes-response.js";
import { notes403ErrorModelSchema, type Notes403ErrorModel } from "../models/notes403-error-model.js";
import type { Servers } from "../servers.js";

export class Notes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Note
   *
   * @returns 201
   *
   * @throws {@link Notes.CreateANoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANote(
    request: Notes.CreateANoteRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NotesResponseCreateANote, Notes.CreateANoteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/notes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => notesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: notesResponseCreateANoteSchema },
        errorFactory: Notes.CreateANoteError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Note
   *
   * @returns 200
   *
   * @throws {@link Notes.DeleteNoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNote(
    request: Notes.DeleteNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notes.DeleteNoteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/notes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notes.DeleteNoteError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Note
   *
   * @returns 200
   *
   * @throws {@link Notes.RetrieveANoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveANote(
    request: Notes.RetrieveANoteRequest,
    options?: RequestOptions,
  ): ApiPromise<NotesResponseRetrieveANote, Notes.RetrieveANoteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/notes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: notesResponseRetrieveANoteSchema },
        errorFactory: Notes.RetrieveANoteError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve List of All Notes
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveListOfAllNotes(options?: RequestOptions): ApiPromise<NotesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/notes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: notesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Note
   *
   * @returns 200
   *
   * @throws {@link Notes.UpdateANoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateANote(
    request: Notes.UpdateANoteRequest,
    options?: RequestOptions,
  ): ApiPromise<NotesResponseUpdateANote, Notes.UpdateANoteError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/notes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => notesRequestUpdateANoteSchema)),
        },
      },
      {
        success: { kind: "json", schema: notesResponseUpdateANoteSchema },
        errorFactory: Notes.UpdateANoteError,
      },
      options,
    );
  }
}

export namespace Notes {
  export type CreateANoteRequest = {
    body?: NotesRequest;
  };

  export class CreateANoteError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateANoteError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteNoteRequest = {
    /** ID of the note to delete */
    id: string;
  };

  export class DeleteNoteError extends ApiError {
    declare readonly payload: Declared<"notes403ErrorModel", Notes403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNoteError> = [
      { on: 403, kind: "notes403ErrorModel", decode: { kind: "json", schema: notes403ErrorModelSchema } },
    ];
  }

  export type RetrieveANoteRequest = {
    /** ID of the note to retrieve */
    id: string;
  };

  export class RetrieveANoteError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveANoteError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateANoteRequest = {
    /** ID of the note to update */
    id: string;
    body?: NotesRequestUpdateANote;
  };

  export class UpdateANoteError extends ApiError {
    declare readonly payload: Declared<"notes403ErrorModel", Notes403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateANoteError> = [
      { on: 403, kind: "notes403ErrorModel", decode: { kind: "json", schema: notes403ErrorModelSchema } },
    ];
  }
}
