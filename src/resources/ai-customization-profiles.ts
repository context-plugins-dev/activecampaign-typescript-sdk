import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiAiCustomizationsV1ProfilesChildAccountsResponseSchema,
  type ApiAiCustomizationsV1ProfilesChildAccountsResponse,
} from "../models/api-ai-customizations-v1-profiles-child-accounts-response.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  createProfileRequestInternalSchema,
  type CreateProfileRequest,
} from "../models/create-profile-request.js";
import {
  createProfileResponseSchema,
  type CreateProfileResponse,
} from "../models/create-profile-response.js";
import { profileListResponseSchema, type ProfileListResponse } from "../models/profile-list-response.js";
import { profileResponseSchema, type ProfileResponse } from "../models/profile-response.js";
import {
  assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfInternalSchema,
  assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfSchema,
  type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf,
} from "../models/unions/assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts-one-of.js";
import {
  updateProfileRequestInternalSchema,
  updateProfileRequestSchema,
  type UpdateProfileRequest,
} from "../models/update-profile-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage AI customization profiles.
 */
export class AiCustomizationProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete profile by id
   *
   * @returns Profile was successfully deleted (204 No Content).
   *
   * @throws {@link AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAiCustomizationsProfilesDelete(
    request: AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError,
      },
      options,
    );
  }

  /**
   * Get profile by id
   *
   * @returns Profile details
   *
   * @throws {@link AiCustomizationProfiles.GetAiCustomizationsProfilesGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsProfilesGet(
    request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileResponseSchema },
        errorFactory: AiCustomizationProfiles.GetAiCustomizationsProfilesGetError,
      },
      options,
    );
  }

  /**
   * Get the AI customization profile assigned to a child account
   *
   * @returns AI customization profile assigned to the child account, or null when none is assigned
   * (or the account does not belong to the reseller).
   *
   * @throws {@link AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsProfilesGetByChildAccount(
    request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiAiCustomizationsV1ProfilesChildAccountsResponse,
    AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/child-accounts/{childAccountId}",
        ),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [{ name: "childAccountId", value: request.childAccountId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiAiCustomizationsV1ProfilesChildAccountsResponseSchema },
        errorFactory: AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError,
      },
      options,
    );
  }

  /**
   * Get a list of AI customization profiles
   *
   * @returns Profile details
   *
   * @throws {@link AiCustomizationProfiles.GetAiCustomizationsProfilesListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsProfilesList(
    options?: RequestOptions,
  ): ApiPromise<ProfileListResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileListResponseSchema },
        errorFactory: AiCustomizationProfiles.GetAiCustomizationsProfilesListError,
      },
      options,
    );
  }

  /**
   * Assign child accounts to a profile
   *
   * @returns Accounts successfully assigned to profile
   *
   * @throws {@link AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAiCustomizationsProfilesAssignAccounts(
    request: AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{id}/accounts",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema:
            assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfInternalSchema,
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError,
      },
      options,
    );
  }

  /**
   * Update profile by id
   *
   * @returns Profile updated successfully
   *
   * @throws {@link AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAiCustomizationsProfilesUpdate(
    request: AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileResponse, AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateProfileRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: profileResponseSchema },
        errorFactory: AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError,
      },
      options,
    );
  }

  /**
   * Create a new AI customization profile
   *
   * @returns Profile details
   *
   * @throws {@link AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAiCustomizationsProfilesCreate(
    request: AiCustomizationProfiles.PostAiCustomizationsProfilesCreateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProfileResponse, AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createProfileRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createProfileResponseSchema },
        errorFactory: AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError,
      },
      options,
    );
  }
}

export namespace AiCustomizationProfiles {
  export type DeleteAiCustomizationsProfilesDeleteRequest = {
    id: number;
  };

  export const deleteAiCustomizationsProfilesDeleteRequestSchema: Schema<DeleteAiCustomizationsProfilesDeleteRequest> =
    s.lazySchema(() =>
      s.object<DeleteAiCustomizationsProfilesDeleteRequest>({
        id: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class DeleteAiCustomizationsProfilesDeleteError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAiCustomizationsProfilesDeleteError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetAiCustomizationsProfilesGetRequest = {
    id: number;
  };

  export const getAiCustomizationsProfilesGetRequestSchema: Schema<GetAiCustomizationsProfilesGetRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsProfilesGetRequest>({
        id: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsProfilesGetError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsProfilesGetError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetAiCustomizationsProfilesGetByChildAccountRequest = {
    childAccountId: number;
  };

  export const getAiCustomizationsProfilesGetByChildAccountRequestSchema: Schema<GetAiCustomizationsProfilesGetByChildAccountRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsProfilesGetByChildAccountRequest>({
        childAccountId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsProfilesGetByChildAccountError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsProfilesGetByChildAccountError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export class GetAiCustomizationsProfilesListError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsProfilesListError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PatchAiCustomizationsProfilesAssignAccountsRequest = {
    id: number;
    body: AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf;
  };

  export const patchAiCustomizationsProfilesAssignAccountsRequestSchema: Schema<PatchAiCustomizationsProfilesAssignAccountsRequest> =
    s.lazySchema(() =>
      s.object<PatchAiCustomizationsProfilesAssignAccountsRequest>({
        id: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfSchema,
      }),
    );

  export class PatchAiCustomizationsProfilesAssignAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Declared<"apiErrorResponse4", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAiCustomizationsProfilesAssignAccountsError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 403, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 404, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse4", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PatchAiCustomizationsProfilesUpdateRequest = {
    id: number;
    body: UpdateProfileRequest;
  };

  export const patchAiCustomizationsProfilesUpdateRequestSchema: Schema<PatchAiCustomizationsProfilesUpdateRequest> =
    s.lazySchema(() =>
      s.object<PatchAiCustomizationsProfilesUpdateRequest>({
        id: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: updateProfileRequestSchema,
      }),
    );

  export class PatchAiCustomizationsProfilesUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Declared<"apiErrorResponse4", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAiCustomizationsProfilesUpdateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 409, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse4", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PostAiCustomizationsProfilesCreateRequest = {
    body: CreateProfileRequest;
  };

  export class PostAiCustomizationsProfilesCreateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Declared<"apiErrorResponse4", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAiCustomizationsProfilesCreateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 409, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse4", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
