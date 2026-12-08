import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import {
  documentDownloadUrlResponseInternalSchema,
  type DocumentDownloadUrlResponse,
} from "../models/document-download-url-response.js";
import {
  profileDocumentListResponseSchema,
  type ProfileDocumentListResponse,
} from "../models/profile-document-list-response.js";
import {
  profileDocumentResponseSchema,
  type ProfileDocumentResponse,
} from "../models/profile-document-response.js";
import { tagSchema, type Tag } from "../models/tag.js";
import {
  updateDocumentRequestInternalSchema,
  updateDocumentRequestSchema,
  type UpdateDocumentRequest,
} from "../models/update-document-request.js";
import type { Servers } from "../servers.js";

/**
 * Manage documents attached to AI customization profiles.
 */
export class AiCustomizationDocuments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete document by id
   *
   * @returns Document was successfully deleted (204 No Content).
   *
   * @throws {@link AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAiCustomizationsDocumentsDelete(
    request: AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "document_id", value: request.documentId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError,
      },
      options,
    );
  }

  /**
   * Get a presigned download URL for a document
   *
   * @returns Presigned S3 URL for downloading the document file
   *
   * @throws {@link AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsDocumentsDownload(
    request: AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DocumentDownloadUrlResponse,
    AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}/download",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "document_id", value: request.documentId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: documentDownloadUrlResponseInternalSchema },
        errorFactory: AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError,
      },
      options,
    );
  }

  /**
   * Get document by id
   *
   * @returns Document details
   *
   * @throws {@link AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsDocumentsGet(
    request: AiCustomizationDocuments.GetAiCustomizationsDocumentsGetRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "document_id", value: request.documentId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDocumentResponseSchema },
        errorFactory: AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError,
      },
      options,
    );
  }

  /**
   * Get a list of documents for a profile
   *
   * @returns Paginated list of documents for the profile
   *
   * @throws {@link AiCustomizationDocuments.GetAiCustomizationsDocumentsListError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAiCustomizationsDocumentsList(
    request: AiCustomizationDocuments.GetAiCustomizationsDocumentsListRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDocumentListResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "profile_id", value: request.profileId, schema: s.int() }],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDocumentListResponseSchema },
        errorFactory: AiCustomizationDocuments.GetAiCustomizationsDocumentsListError,
      },
      options,
    );
  }

  /**
   * Update document by id
   *
   * @returns Updated document details
   *
   * @throws {@link AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchAiCustomizationsDocumentsUpdate(
    request: AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [
          { name: "profile_id", value: request.profileId, schema: s.int() },
          { name: "document_id", value: request.documentId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateDocumentRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: profileDocumentResponseSchema },
        errorFactory: AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError,
      },
      options,
    );
  }

  /**
   * Upload a document to a profile
   *
   * @returns Document uploaded and revision created with extraction pending
   *
   * @throws {@link AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postAiCustomizationsDocumentsUpload(
    request: AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/ai-customizations/v1/profiles/{profile_id}/documents",
        ),
        auth: anyAuth(this.#auth.partnerApiKey, this.#auth.partnerJwtBearerAuth),
        pathParams: [{ name: "profile_id", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "file", name: "file", value: request.file },
            { kind: "text", name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              kind: "text",
              name: "tags",
              value: request.tags,
              schema: s.optional(s.array(s.lazy(() => tagSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: profileDocumentResponseSchema },
        errorFactory: AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError,
      },
      options,
    );
  }
}

export namespace AiCustomizationDocuments {
  export type DeleteAiCustomizationsDocumentsDeleteRequest = {
    profileId: number;
    documentId: number;
  };

  export const deleteAiCustomizationsDocumentsDeleteRequestSchema: Schema<DeleteAiCustomizationsDocumentsDeleteRequest> =
    s.lazySchema(() =>
      s.object<DeleteAiCustomizationsDocumentsDeleteRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        documentId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class DeleteAiCustomizationsDocumentsDeleteError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAiCustomizationsDocumentsDeleteError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAiCustomizationsDocumentsDownloadRequest = {
    profileId: number;
    documentId: number;
  };

  export const getAiCustomizationsDocumentsDownloadRequestSchema: Schema<GetAiCustomizationsDocumentsDownloadRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsDocumentsDownloadRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        documentId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsDocumentsDownloadError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsDocumentsDownloadError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAiCustomizationsDocumentsGetRequest = {
    profileId: number;
    documentId: number;
  };

  export const getAiCustomizationsDocumentsGetRequestSchema: Schema<GetAiCustomizationsDocumentsGetRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsDocumentsGetRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        documentId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
      }),
    );

  export class GetAiCustomizationsDocumentsGetError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsDocumentsGetError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAiCustomizationsDocumentsListRequest = {
    profileId: number;
    /** @default 1 */
    page?: number;
    /** @default 20 */
    limit?: number;
  };

  export const getAiCustomizationsDocumentsListRequestSchema: Schema<GetAiCustomizationsDocumentsListRequest> =
    s.lazySchema(() =>
      s.object<GetAiCustomizationsDocumentsListRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        page: s.defaulted(s.int().check(s.gte(1)), 1),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      }),
    );

  export class GetAiCustomizationsDocumentsListError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAiCustomizationsDocumentsListError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PatchAiCustomizationsDocumentsUpdateRequest = {
    profileId: number;
    documentId: number;
    body: UpdateDocumentRequest;
  };

  export const patchAiCustomizationsDocumentsUpdateRequestSchema: Schema<PatchAiCustomizationsDocumentsUpdateRequest> =
    s.lazySchema(() =>
      s.object<PatchAiCustomizationsDocumentsUpdateRequest>({
        profileId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        documentId: s.int().check(s.gte(1), s.lte(9.223372036854776e18)),
        body: updateDocumentRequestSchema,
      }),
    );

  export class PatchAiCustomizationsDocumentsUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchAiCustomizationsDocumentsUpdateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type PostAiCustomizationsDocumentsUploadRequest = {
    profileId: string;
    file: FileInput;
    description?: string;
    tags?: Tag[];
  };

  export class PostAiCustomizationsDocumentsUploadError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAiCustomizationsDocumentsUploadError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
