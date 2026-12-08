import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { usersEmailResponseSchema, type UsersEmailResponse } from "../models/users-email-response.js";
import { usersMeResponseSchema, type UsersMeResponse } from "../models/users-me-response.js";
import {
  usersRequestUpdateUserSchema,
  type UsersRequestUpdateUser,
} from "../models/users-request-update-user.js";
import { usersRequestSchema, type UsersRequest } from "../models/users-request.js";
import { usersResponseGetUserSchema, type UsersResponseGetUser } from "../models/users-response-get-user.js";
import {
  usersResponseListAllUsersSchema,
  type UsersResponseListAllUsers,
} from "../models/users-response-list-all-users.js";
import {
  usersResponseUpdateUserSchema,
  type UsersResponseUpdateUser,
} from "../models/users-response-update-user.js";
import { usersResponseSchema, type UsersResponse } from "../models/users-response.js";
import {
  usersUsernameResponseSchema,
  type UsersUsernameResponse,
} from "../models/users-username-response.js";
import type { Servers } from "../servers.js";

export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a User
   *
   * @remarks
   * Create a new user
   *
   * @returns 201
   *
   * @throws {@link Users.CreateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUser(
    request: Users.CreateUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UsersResponse, Users.CreateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => usersRequestSchema)) },
      },
      {
        success: { kind: "json", schema: usersResponseSchema },
        errorFactory: Users.CreateUserError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a User
   *
   * @remarks
   * Delete an existing user
   *
   * @returns 200
   *
   * @throws {@link Users.DeleteUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: Users.DeleteUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/users/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.DeleteUserError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a User
   *
   * @remarks
   * Retrieve an existing user
   *
   * @returns 200
   *
   * @throws {@link Users.GetUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUser(
    request: Users.GetUserRequest,
    options?: RequestOptions,
  ): ApiPromise<UsersResponseGetUser, Users.GetUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usersResponseGetUserSchema },
        errorFactory: Users.GetUserError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a User by Email
   *
   * @remarks
   * Retrieve an existing user by looking up their email address
   *
   * @returns 200
   *
   * @throws {@link Users.GetUserEmailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserEmail(
    request: Users.GetUserEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<UsersEmailResponse, Users.GetUserEmailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/email/{email}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "email", value: request.email, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usersEmailResponseSchema },
        errorFactory: Users.GetUserEmailError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Logged-in User
   *
   * @remarks
   * Retrieve the logged-in user
   *
   * @returns 200
   *
   * @throws {@link Users.GetUserLoggedinError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserLoggedin(options?: RequestOptions): ApiPromise<UsersMeResponse, Users.GetUserLoggedinError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/me"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usersMeResponseSchema },
        errorFactory: Users.GetUserLoggedinError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a User by Username
   *
   * @remarks
   * Retrieve an existing user by looking up their username
   *
   * @returns 200
   *
   * @throws {@link Users.GetUserUsernameError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserUsername(
    request: Users.GetUserUsernameRequest,
    options?: RequestOptions,
  ): ApiPromise<UsersUsernameResponse, Users.GetUserUsernameError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/username/{username}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "username", value: request.username, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usersUsernameResponseSchema },
        errorFactory: Users.GetUserUsernameError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Users
   *
   * @remarks
   * List all existing users
   *
   * @returns 200
   *
   * @throws {@link Users.ListAllUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllUsers(options?: RequestOptions): ApiPromise<UsersResponseListAllUsers, Users.ListAllUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: usersResponseListAllUsersSchema },
        errorFactory: Users.ListAllUsersError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a User
   *
   * @remarks
   * Update an existing user
   *
   * @returns 200
   *
   * @throws {@link Users.UpdateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUser(
    request: Users.UpdateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<UsersResponseUpdateUser, Users.UpdateUserError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/users/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersRequestUpdateUserSchema)),
        },
      },
      {
        success: { kind: "json", schema: usersResponseUpdateUserSchema },
        errorFactory: Users.UpdateUserError,
      },
      options,
    );
  }
}

export namespace Users {
  export type CreateUserRequest = {
    body?: UsersRequest;
  };

  export class CreateUserError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteUserRequest = {
    /** ID of the user you wish to delete */
    id: number;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetUserRequest = {
    /** ID of the user you want to view */
    id: number;
  };

  export class GetUserError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetUserEmailRequest = {
    /** Email address of the user you want to view */
    email: string;
  };

  export class GetUserEmailError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserEmailError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class GetUserLoggedinError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserLoggedinError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetUserUsernameRequest = {
    /** Username of the user you want to view */
    username: string;
  };

  export class GetUserUsernameError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserUsernameError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllUsersError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllUsersError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateUserRequest = {
    /** ID of the user */
    id: number;
    body?: UsersRequestUpdateUser;
  };

  export class UpdateUserError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
