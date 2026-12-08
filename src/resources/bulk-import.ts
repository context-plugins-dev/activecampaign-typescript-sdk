import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  importBulkImportRequestSchema,
  type ImportBulkImportRequest,
} from "../models/import-bulk-import-request.js";
import {
  importBulkImportResponseSchema,
  type ImportBulkImportResponse,
} from "../models/import-bulk-import-response.js";
import { importInfoResponseSchema, type ImportInfoResponse } from "../models/import-info-response.js";
import {
  importInfo400ErrorBulkImportStatusInfoSchema,
  type ImportInfo400ErrorBulkImportStatusInfo,
} from "../models/import-info400-error-bulk-import-status-info.js";
import {
  importBulkImportResponseBulkImportContactsSchema,
  type ImportBulkImportResponseBulkImportContacts,
} from "../models/unions/import-bulk-import-response-bulk-import-contacts.js";
import type { Servers } from "../servers.js";

export class BulkImport {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Bulk Import Contacts
   *
   * @returns 200
   *
   * @throws {@link BulkImport.BulkImportContactsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkImportContacts(
    request: BulkImport.BulkImportContactsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ImportBulkImportResponse, BulkImport.BulkImportContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/import/bulk_import"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "Api-Token", value: request.apiToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importBulkImportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importBulkImportResponseSchema },
        errorFactory: BulkImport.BulkImportContactsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Import Status Info
   *
   * @returns 200
   *
   * @throws {@link BulkImport.BulkImportStatusInfoError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkImportStatusInfo(
    request: BulkImport.BulkImportStatusInfoRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ImportInfoResponse, BulkImport.BulkImportStatusInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/import/info"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "batchId", value: request.batchId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: importInfoResponseSchema },
        errorFactory: BulkImport.BulkImportStatusInfoError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Import Status List
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkImportStatusList(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/import/bulk_import"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace BulkImport {
  export type BulkImportContactsRequest = {
    apiToken?: string;
    body?: ImportBulkImportRequest;
  };

  export class BulkImportContactsError extends ApiError {
    declare readonly payload:
      | Declared<"importBulkImportResponseBulkImportContacts", ImportBulkImportResponseBulkImportContacts>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkImportContactsError> = [
      {
        on: 400,
        kind: "importBulkImportResponseBulkImportContacts",
        decode: { kind: "json", schema: importBulkImportResponseBulkImportContactsSchema },
      },
    ];
  }

  export type BulkImportStatusInfoRequest = {
    batchId?: string;
  };

  export class BulkImportStatusInfoError extends ApiError {
    declare readonly payload:
      | Declared<"importInfo400ErrorBulkImportStatusInfo", ImportInfo400ErrorBulkImportStatusInfo>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkImportStatusInfoError> = [
      {
        on: 400,
        kind: "importInfo400ErrorBulkImportStatusInfo",
        decode: { kind: "json", schema: importInfo400ErrorBulkImportStatusInfoSchema },
      },
    ];
  }
}
