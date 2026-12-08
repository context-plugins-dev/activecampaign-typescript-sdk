import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { filtersSentimentSchema, type FiltersSentiment } from "../models/filters-sentiment.js";
import {
  taskNotificationsRequestSchema,
  type TaskNotificationsRequest,
} from "../models/task-notifications-request.js";
import { taskOutccomesRequestSchema, type TaskOutccomesRequest } from "../models/task-outccomes-request.js";
import {
  taskOutccomesResponseSchema,
  type TaskOutccomesResponse,
} from "../models/task-outccomes-response.js";
import {
  taskOutccomes404ErrorDeleteATaskOutcomeSchema,
  type TaskOutccomes404ErrorDeleteATaskOutcome,
} from "../models/task-outccomes404-error-delete-atask-outcome.js";
import {
  taskOutccomes422ErrorUpdateATaskOutcomeSchema,
  type TaskOutccomes422ErrorUpdateATaskOutcome,
} from "../models/task-outccomes422-error-update-atask-outcome.js";
import { taskOutcomesRequestSchema, type TaskOutcomesRequest } from "../models/task-outcomes-request.js";
import {
  taskOutcomesResponseListAllTaskOutcomesSchema,
  type TaskOutcomesResponseListAllTaskOutcomes,
} from "../models/task-outcomes-response-list-all-task-outcomes.js";
import {
  taskOutcomesResponseRetrieveATaskOutcomeSchema,
  type TaskOutcomesResponseRetrieveATaskOutcome,
} from "../models/task-outcomes-response-retrieve-atask-outcome.js";
import { taskOutcomesResponseSchema, type TaskOutcomesResponse } from "../models/task-outcomes-response.js";
import {
  taskOutcomes404ErrorRetrieveATaskOutcomeSchema,
  type TaskOutcomes404ErrorRetrieveATaskOutcome,
} from "../models/task-outcomes404-error-retrieve-atask-outcome.js";
import {
  taskOutcomes422ErrorCreateATaskOutcomeSchema,
  type TaskOutcomes422ErrorCreateATaskOutcome,
} from "../models/task-outcomes422-error-create-atask-outcome.js";
import {
  tasktypeOutcomeRelsRequestUpdateATaskOutcome1Schema,
  type TasktypeOutcomeRelsRequestUpdateATaskOutcome1,
} from "../models/tasktype-outcome-rels-request-update-atask-outcome1.js";
import {
  tasktypeOutcomeRelsRequestSchema,
  type TasktypeOutcomeRelsRequest,
} from "../models/tasktype-outcome-rels-request.js";
import {
  tasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelationsSchema,
  type TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations,
} from "../models/tasktype-outcome-rels-response-list-all-task-type-outcome-relations.js";
import {
  tasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelationSchema,
  type TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation,
} from "../models/tasktype-outcome-rels-response-retrieve-atask-type-outcome-relation.js";
import {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1Schema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1,
} from "../models/tasktype-outcome-rels-response-update-atask-outcome1.js";
import {
  tasktypeOutcomeRelsResponseSchema,
  type TasktypeOutcomeRelsResponse,
} from "../models/tasktype-outcome-rels-response.js";
import {
  tasktypeOutcomeRels404ErrorModelSchema,
  type TasktypeOutcomeRels404ErrorModel,
} from "../models/tasktype-outcome-rels404-error-model.js";
import {
  tasktypeOutcomeRels422ErrorCreateATaskOutcome1Schema,
  type TasktypeOutcomeRels422ErrorCreateATaskOutcome1,
} from "../models/tasktype-outcome-rels422-error-create-atask-outcome1.js";
import {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOfSchema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf,
} from "../models/unions/tasktype-outcome-rels-response-update-atask-outcome1-one-of.js";
import type { Servers } from "../servers.js";

export class Tasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Task Outcome
   *
   * @remarks
   * Create a new task outcome
   *
   * @returns 200
   *
   * @throws {@link Tasks.CreateATaskOutcomeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createATaskOutcome(
    request: Tasks.CreateATaskOutcomeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TaskOutcomesResponse, Tasks.CreateATaskOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/taskOutcomes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => taskOutcomesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: taskOutcomesResponseSchema },
        errorFactory: Tasks.CreateATaskOutcomeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign WIP Create a Task Type - Outcome Relation
   *
   * @remarks
   * Create a new task type
   *
   * @returns 200
   *
   * @throws {@link Tasks.CreateATaskOutcome1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createATaskOutcome1(
    request: Tasks.CreateATaskOutcome1Request = {},
    options?: RequestOptions,
  ): ApiPromise<TasktypeOutcomeRelsResponse, Tasks.CreateATaskOutcome1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tasktypeOutcomeRels"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tasktypeOutcomeRelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: tasktypeOutcomeRelsResponseSchema },
        errorFactory: Tasks.CreateATaskOutcome1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Task Reminder
   *
   * @remarks
   * Create a new task reminder
   *
   * @returns 200
   *
   * @throws {@link Tasks.CreateATaskReminderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createATaskReminder(
    request: Tasks.CreateATaskReminderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Tasks.CreateATaskReminderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/taskNotifications"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => taskNotificationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Tasks.CreateATaskReminderError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Task Outcome
   *
   * @remarks
   * Delete an existing task outcome
   *
   * @returns 200
   *
   * @throws {@link Tasks.DeleteATaskOutcomeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteATaskOutcome(
    request: Tasks.DeleteATaskOutcomeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.DeleteATaskOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/taskOutccomes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.DeleteATaskOutcomeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Task Type - Outcome Relation
   *
   * @remarks
   * Delete an existing task type - outcome relation
   *
   * @returns 200
   *
   * @throws {@link Tasks.DeleteATaskTypeOutcomeRelationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteATaskTypeOutcomeRelation(
    request: Tasks.DeleteATaskTypeOutcomeRelationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.DeleteATaskTypeOutcomeRelationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tasktypeOutcomeRels/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.DeleteATaskTypeOutcomeRelationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Task Outcomes
   *
   * @remarks
   * Retrieve all existing task outcomes
   *
   * @returns 200
   *
   * @throws {@link Tasks.ListAllTaskOutcomesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllTaskOutcomes(
    request: Tasks.ListAllTaskOutcomesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TaskOutcomesResponseListAllTaskOutcomes, Tasks.ListAllTaskOutcomesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/taskOutcomes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          {
            name: "filters[sentiment]",
            value: request.filtersSentiment,
            schema: s.optional(s.lazy(() => filtersSentimentSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taskOutcomesResponseListAllTaskOutcomesSchema },
        errorFactory: Tasks.ListAllTaskOutcomesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Task Type - Outcome Relations
   *
   * @remarks
   * Retrieve all existing task type - outcome relations
   *
   * @returns 200
   *
   * @throws {@link Tasks.ListAllTaskTypeOutcomeRelationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllTaskTypeOutcomeRelations(
    options?: RequestOptions,
  ): ApiPromise<
    TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations,
    Tasks.ListAllTaskTypeOutcomeRelationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasktypeOutcomeRels"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelationsSchema },
        errorFactory: Tasks.ListAllTaskTypeOutcomeRelationsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Task Outcome
   *
   * @remarks
   * Retrieve an existing task outcome
   *
   * @returns 200
   *
   * @throws {@link Tasks.RetrieveATaskOutcomeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveATaskOutcome(
    request: Tasks.RetrieveATaskOutcomeRequest,
    options?: RequestOptions,
  ): ApiPromise<TaskOutcomesResponseRetrieveATaskOutcome, Tasks.RetrieveATaskOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/taskOutcomes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taskOutcomesResponseRetrieveATaskOutcomeSchema },
        errorFactory: Tasks.RetrieveATaskOutcomeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Task Type - Outcome Relation
   *
   * @remarks
   * Retrieve an existing task type - outcome relation
   *
   * @returns 200
   *
   * @throws {@link Tasks.RetrieveATaskTypeOutcomeRelationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveATaskTypeOutcomeRelation(
    request: Tasks.RetrieveATaskTypeOutcomeRelationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation,
    Tasks.RetrieveATaskTypeOutcomeRelationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasktypeOutcomeRels/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelationSchema },
        errorFactory: Tasks.RetrieveATaskTypeOutcomeRelationError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Task Outcome
   *
   * @remarks
   * Update an existing task outcome
   *
   * @returns 200
   *
   * @throws {@link Tasks.UpdateATaskOutcomeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateATaskOutcome(
    request: Tasks.UpdateATaskOutcomeRequest,
    options?: RequestOptions,
  ): ApiPromise<TaskOutccomesResponse, Tasks.UpdateATaskOutcomeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/taskOutccomes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => taskOutccomesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: taskOutccomesResponseSchema },
        errorFactory: Tasks.UpdateATaskOutcomeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign WIP Update a Task Type - Outcome Relation
   *
   * @remarks
   * Update an existing task type
   *
   * @returns 200
   *
   * @throws {@link Tasks.UpdateATaskOutcome1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateATaskOutcome1(
    request: Tasks.UpdateATaskOutcome1Request,
    options?: RequestOptions,
  ): ApiPromise<TasktypeOutcomeRelsResponseUpdateATaskOutcome1, Tasks.UpdateATaskOutcome1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/tasktypeOutcomeRels/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tasktypeOutcomeRelsRequestUpdateATaskOutcome1Schema)),
        },
      },
      {
        success: { kind: "json", schema: tasktypeOutcomeRelsResponseUpdateATaskOutcome1Schema },
        errorFactory: Tasks.UpdateATaskOutcome1Error,
      },
      options,
    );
  }
}

export namespace Tasks {
  export type CreateATaskOutcomeRequest = {
    body?: TaskOutcomesRequest;
  };

  export class CreateATaskOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"taskOutcomes422ErrorCreateATaskOutcome", TaskOutcomes422ErrorCreateATaskOutcome>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateATaskOutcomeError> = [
      {
        on: 422,
        kind: "taskOutcomes422ErrorCreateATaskOutcome",
        decode: { kind: "json", schema: taskOutcomes422ErrorCreateATaskOutcomeSchema },
      },
    ];
  }

  export type CreateATaskOutcome1Request = {
    body?: TasktypeOutcomeRelsRequest;
  };

  export class CreateATaskOutcome1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<
          "tasktypeOutcomeRels422ErrorCreateATaskOutcome1",
          TasktypeOutcomeRels422ErrorCreateATaskOutcome1
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateATaskOutcome1Error> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      {
        on: 422,
        kind: "tasktypeOutcomeRels422ErrorCreateATaskOutcome1",
        decode: { kind: "json", schema: tasktypeOutcomeRels422ErrorCreateATaskOutcome1Schema },
      },
    ];
  }

  export type CreateATaskReminderRequest = {
    body?: TaskNotificationsRequest;
  };

  export class CreateATaskReminderError extends ApiError {
    declare readonly payload: Declared<"error422", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<CreateATaskReminderError> = [
      { on: 422, kind: "error422", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteATaskOutcomeRequest = {
    /** Task outcome's id */
    id: string;
  };

  export class DeleteATaskOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"taskOutccomes404ErrorDeleteATaskOutcome", TaskOutccomes404ErrorDeleteATaskOutcome>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteATaskOutcomeError> = [
      {
        on: 404,
        kind: "taskOutccomes404ErrorDeleteATaskOutcome",
        decode: { kind: "json", schema: taskOutccomes404ErrorDeleteATaskOutcomeSchema },
      },
    ];
  }

  export type DeleteATaskTypeOutcomeRelationRequest = {
    /** Task type - outcome relation's id */
    id: number;
  };

  export class DeleteATaskTypeOutcomeRelationError extends ApiError {
    declare readonly payload:
      | Declared<"tasktypeOutcomeRels404ErrorModel", TasktypeOutcomeRels404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteATaskTypeOutcomeRelationError> = [
      {
        on: 404,
        kind: "tasktypeOutcomeRels404ErrorModel",
        decode: { kind: "json", schema: tasktypeOutcomeRels404ErrorModelSchema },
      },
    ];
  }

  export type ListAllTaskOutcomesRequest = {
    /** 1 is for Negative, 2 is for Neutral and 3 is for Positive */
    filtersSentiment?: FiltersSentiment;
  };

  export class ListAllTaskOutcomesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllTaskOutcomesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllTaskTypeOutcomeRelationsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllTaskTypeOutcomeRelationsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveATaskOutcomeRequest = {
    /** Task outcome's id */
    id: number;
  };

  export class RetrieveATaskOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"taskOutcomes404ErrorRetrieveATaskOutcome", TaskOutcomes404ErrorRetrieveATaskOutcome>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveATaskOutcomeError> = [
      {
        on: 404,
        kind: "taskOutcomes404ErrorRetrieveATaskOutcome",
        decode: { kind: "json", schema: taskOutcomes404ErrorRetrieveATaskOutcomeSchema },
      },
    ];
  }

  export type RetrieveATaskTypeOutcomeRelationRequest = {
    /** Task type - outcome relation's id */
    id: number;
  };

  export class RetrieveATaskTypeOutcomeRelationError extends ApiError {
    declare readonly payload:
      | Declared<"tasktypeOutcomeRels404ErrorModel", TasktypeOutcomeRels404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveATaskTypeOutcomeRelationError> = [
      {
        on: 404,
        kind: "tasktypeOutcomeRels404ErrorModel",
        decode: { kind: "json", schema: tasktypeOutcomeRels404ErrorModelSchema },
      },
    ];
  }

  export type UpdateATaskOutcomeRequest = {
    /** Task outcome's id */
    id: number;
    body?: TaskOutccomesRequest;
  };

  export class UpdateATaskOutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"taskOutccomes422ErrorUpdateATaskOutcome", TaskOutccomes422ErrorUpdateATaskOutcome>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateATaskOutcomeError> = [
      {
        on: 422,
        kind: "taskOutccomes422ErrorUpdateATaskOutcome",
        decode: { kind: "json", schema: taskOutccomes422ErrorUpdateATaskOutcomeSchema },
      },
    ];
  }

  export type UpdateATaskOutcome1Request = {
    /** Task type - outcome relation's id */
    id: number;
    body?: TasktypeOutcomeRelsRequestUpdateATaskOutcome1;
  };

  export class UpdateATaskOutcome1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<
          "tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf",
          TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateATaskOutcome1Error> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      {
        on: 422,
        kind: "tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf",
        decode: { kind: "json", schema: tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOfSchema },
      },
    ];
  }
}
