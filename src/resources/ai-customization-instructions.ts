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
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  createCustomInstructionRequestInternalSchema,
  createCustomInstructionRequestSchema,
  type CreateCustomInstructionRequest,
} from "../models/create-custom-instruction-request.js";
import {
  createCustomInstructionResponseSchema,
  type CreateCustomInstructionResponse,
} from "../models/create-custom-instruction-response.js";
import {
  customInstructionListResponseSchema,
  type CustomInstructionListResponse,
} from "../models/custom-instruction-list-response.js";
import {
  customInstructionResponseSchema,
  type CustomInstructionResponse,
} from "../models/custom-instruction-response.js";
import {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfInternalSchema,
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf,
} from "../models/unions/update-custom-instruction-request-patch-ai-customizations-instructions-update-one-of.js";
import type { Servers } from "../servers.js";

/**
 * Manage custom instructions for AI customization profiles.
 */
export class AiCustomizationInstructions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete custom instruction by id
   *
   * @returns Custom Instruction was successfully deleted (204 No Content).
   *
   * @throws {@link AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAiCustomizationsInstructionsDelete(
    request: AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "instruction_id", value: request.instructionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError,
      },
      options,
    );
  }

  /**
   * Get custom instruction by id
   *
   * @returns Custom instruction details
   *
   * @throws {@link AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsInstructionsGet(
    request: AiCustomizationInstructions.GetAiCustomizationsInstructionsGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CustomInstructionResponse,
    AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "instruction_id", value: request.instructionId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customInstructionResponseSchema },
        errorFactory: AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError,
      },
      options,
    );
  }

  /**
   * Get a list of custom instructions for a profile
   *
   * @returns List of custom instructions for the profile
   *
   * @throws {@link AiCustomizationInstructions.GetAiCustomizationsInstructionsListError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsInstructionsList(
    request: AiCustomizationInstructions.GetAiCustomizationsInstructionsListRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CustomInstructionListResponse,
    AiCustomizationInstructions.GetAiCustomizationsInstructionsListError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/instructions",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "profile_id", value: request.profileId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: customInstructionListResponseSchema },
        errorFactory: AiCustomizationInstructions.GetAiCustomizationsInstructionsListError,
      },
      options,
    );
  }

  /**
   * Update custom instruction by id
   *
   * @returns Profile details
   *
   * @throws {@link AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAiCustomizationsInstructionsUpdate(
    request: AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CustomInstructionResponse,
    AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "instruction_id", value: request.instructionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: customInstructionResponseSchema },
        errorFactory: AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError,
      },
      options,
    );
  }

  /**
   * Create a new custom instruction
   *
   * @returns Custom instruction created successfully
   *
   * @throws {@link AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAiCustomizationsInstructionsCreate(
    request: AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateCustomInstructionResponse,
    AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/instructions",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "profile_id", value: request.profileId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createCustomInstructionRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createCustomInstructionResponseSchema },
        errorFactory: AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError,
      },
      options,
    );
  }
}

export namespace AiCustomizationInstructions {
  export type DeleteAiCustomizationsInstructionsDeleteRequest = {
    profileId: number;
    instructionId: number;
  };

  export const deleteAiCustomizationsInstructionsDeleteRequestSchema: Schema<DeleteAiCustomizationsInstructionsDeleteRequest> =
    s.lazySchema(() =>
      s.object<DeleteAiCustomizationsInstructionsDeleteRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        instructionId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class DeleteAiCustomizationsInstructionsDeleteError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAiCustomizationsInstructionsDeleteError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetAiCustomizationsInstructionsGetRequest = {
    profileId: number;
    instructionId: number;
  };

  export const getAiCustomizationsInstructionsGetRequestSchema: Schema<GetAiCustomizationsInstructionsGetRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsInstructionsGetRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        instructionId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsInstructionsGetError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsInstructionsGetError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type GetAiCustomizationsInstructionsListRequest = {
    profileId: number;
  };

  export const getAiCustomizationsInstructionsListRequestSchema: Schema<GetAiCustomizationsInstructionsListRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsInstructionsListRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsInstructionsListError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsInstructionsListError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PatchAiCustomizationsInstructionsUpdateRequest = {
    profileId: number;
    instructionId: number;
    body: UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf;
  };

  export const patchAiCustomizationsInstructionsUpdateRequestSchema: Schema<PatchAiCustomizationsInstructionsUpdateRequest> =
    s.lazySchema(() =>
      s.object<PatchAiCustomizationsInstructionsUpdateRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        instructionId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfSchema,
      }),
    );

  export class PatchAiCustomizationsInstructionsUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAiCustomizationsInstructionsUpdateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PostAiCustomizationsInstructionsCreateRequest = {
    profileId: number;
    body: CreateCustomInstructionRequest;
  };

  export const postAiCustomizationsInstructionsCreateRequestSchema: Schema<PostAiCustomizationsInstructionsCreateRequest> =
    s.lazySchema(() =>
      s.object<PostAiCustomizationsInstructionsCreateRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: createCustomInstructionRequestSchema,
      }),
    );

  export class PostAiCustomizationsInstructionsCreateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAiCustomizationsInstructionsCreateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
