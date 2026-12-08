import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addressGroups404ErrorDeleteAnAddressgroupSchema,
  type AddressGroups404ErrorDeleteAnAddressgroup,
} from "../models/address-groups404-error-delete-an-addressgroup.js";
import {
  addressLists404ErrorDeleteAnAddresslistSchema,
  type AddressLists404ErrorDeleteAnAddresslist,
} from "../models/address-lists404-error-delete-an-addresslist.js";
import { addressesRequestSchema, type AddressesRequest } from "../models/addresses-request.js";
import {
  addressesResponseListAllAddressesSchema,
  type AddressesResponseListAllAddresses,
} from "../models/addresses-response-list-all-addresses.js";
import {
  addressesResponseRetrieveAnAddressSchema,
  type AddressesResponseRetrieveAnAddress,
} from "../models/addresses-response-retrieve-an-address.js";
import {
  addressesResponseUpdateAnAddressSchema,
  type AddressesResponseUpdateAnAddress,
} from "../models/addresses-response-update-an-address.js";
import { addressesResponseSchema, type AddressesResponse } from "../models/addresses-response.js";
import {
  addresses404ErrorModelSchema,
  type Addresses404ErrorModel,
} from "../models/addresses404-error-model.js";
import type { Servers } from "../servers.js";

export class Addresses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create an Address
   *
   * @returns 200
   *
   * @throws {@link Addresses.CreateAnAddressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAnAddress(
    request: Addresses.CreateAnAddressRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AddressesResponse, Addresses.CreateAnAddressError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/addresses"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => addressesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: addressesResponseSchema },
        errorFactory: Addresses.CreateAnAddressError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete an Address
   *
   * @returns 200
   *
   * @throws {@link Addresses.DeleteAnAddressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnAddress(
    request: Addresses.DeleteAnAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddressError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/addresses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Addresses.DeleteAnAddressError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete Address Associated with a Specific User Group
   *
   * @returns 200
   *
   * @throws {@link Addresses.DeleteAnAddressgroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnAddressgroup(
    request: Addresses.DeleteAnAddressgroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddressgroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/addressGroups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Addresses.DeleteAnAddressgroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete Address Associated with a Specific List
   *
   * @returns 200
   *
   * @throws {@link Addresses.DeleteAnAddresslistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnAddresslist(
    request: Addresses.DeleteAnAddresslistRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Addresses.DeleteAnAddresslistError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/addressLists/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Addresses.DeleteAnAddresslistError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Addresses
   *
   * @returns 200
   *
   * @throws {@link Addresses.ListAllAddressesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllAddresses(
    options?: RequestOptions,
  ): ApiPromise<AddressesResponseListAllAddresses, Addresses.ListAllAddressesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/addresses"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: addressesResponseListAllAddressesSchema },
        errorFactory: Addresses.ListAllAddressesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Address
   *
   * @returns 200
   *
   * @throws {@link Addresses.RetrieveAnAddressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAnAddress(
    request: Addresses.RetrieveAnAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<AddressesResponseRetrieveAnAddress, Addresses.RetrieveAnAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/addresses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: addressesResponseRetrieveAnAddressSchema },
        errorFactory: Addresses.RetrieveAnAddressError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Address
   *
   * @returns 200
   *
   * @throws {@link Addresses.UpdateAnAddressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnAddress(
    request: Addresses.UpdateAnAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<AddressesResponseUpdateAnAddress, Addresses.UpdateAnAddressError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/addresses/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => addressesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: addressesResponseUpdateAnAddressSchema },
        errorFactory: Addresses.UpdateAnAddressError,
      },
      options,
    );
  }
}

export namespace Addresses {
  export type CreateAnAddressRequest = {
    body?: AddressesRequest;
  };

  export class CreateAnAddressError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteAnAddressRequest = {
    /** ID of the Address to delete */
    id: number;
  };

  export class DeleteAnAddressError extends ApiError {
    declare readonly payload: Declared<"addresses404ErrorModel", Addresses404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnAddressError> = [
      {
        on: 404,
        kind: "addresses404ErrorModel",
        decode: { kind: "json", schema: addresses404ErrorModelSchema },
      },
    ];
  }

  export type DeleteAnAddressgroupRequest = {
    /** ID of the AddressGroup to delete */
    id: number;
  };

  export class DeleteAnAddressgroupError extends ApiError {
    declare readonly payload:
      | Declared<"addressGroups404ErrorDeleteAnAddressgroup", AddressGroups404ErrorDeleteAnAddressgroup>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnAddressgroupError> = [
      {
        on: 404,
        kind: "addressGroups404ErrorDeleteAnAddressgroup",
        decode: { kind: "json", schema: addressGroups404ErrorDeleteAnAddressgroupSchema },
      },
    ];
  }

  export type DeleteAnAddresslistRequest = {
    /** ID of the AddressList to delete */
    id: number;
  };

  export class DeleteAnAddresslistError extends ApiError {
    declare readonly payload:
      | Declared<"addressLists404ErrorDeleteAnAddresslist", AddressLists404ErrorDeleteAnAddresslist>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnAddresslistError> = [
      {
        on: 404,
        kind: "addressLists404ErrorDeleteAnAddresslist",
        decode: { kind: "json", schema: addressLists404ErrorDeleteAnAddresslistSchema },
      },
    ];
  }

  export class ListAllAddressesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllAddressesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAnAddressRequest = {
    /** ID of the Address to retrieve */
    id: number;
  };

  export class RetrieveAnAddressError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAnAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateAnAddressRequest = {
    /** ID of the Address being changed */
    id: number;
    body?: AddressesRequest;
  };

  export class UpdateAnAddressError extends ApiError {
    declare readonly payload: Declared<"addresses404ErrorModel", Addresses404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnAddressError> = [
      {
        on: 404,
        kind: "addresses404ErrorModel",
        decode: { kind: "json", schema: addresses404ErrorModelSchema },
      },
    ];
  }
}
