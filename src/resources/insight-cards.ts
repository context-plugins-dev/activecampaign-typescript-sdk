import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorResponseSchema, type ApiErrorResponse } from "../models/api-error-response.js";
import { insightCardResponseSchema, type InsightCardResponse } from "../models/insight-card-response.js";
import {
  updateStateInsightCardRequestSchema,
  type UpdateStateInsightCardRequest,
} from "../models/update-state-insight-card-request.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve and update partner insight cards.
 */
export class InsightCards {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get a list of the latest insight cards
   *
   * @returns Insight Cards list for the partner
   *
   * @throws {@link InsightCards.GetInsightCardsGetListLatestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInsightCardsGetListLatest(
    options?: RequestOptions,
  ): ApiPromise<InsightCardResponse[], InsightCards.GetInsightCardsGetListLatestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/insight-cards/v1/insights",
        ),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => insightCardResponseSchema)) },
        errorFactory: InsightCards.GetInsightCardsGetListLatestError,
      },
      options,
    );
  }

  /**
   * Update insight card state
   *
   * @returns Insight Card state update successfully
   *
   * @throws {@link InsightCards.PatchInsightCardsUpdateStateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchInsightCardsUpdateState(
    request: InsightCards.PatchInsightCardsUpdateStateRequest,
    options?: RequestOptions,
  ): ApiPromise<InsightCardResponse, InsightCards.PatchInsightCardsUpdateStateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultPartnersAiCustomizationDocumentsApi(
          "/api/insight-cards/v1/insights/{id}",
        ),
        auth: this.#auth.partnerJwtBearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateStateInsightCardRequestSchema },
      },
      {
        success: { kind: "json", schema: insightCardResponseSchema },
        errorFactory: InsightCards.PatchInsightCardsUpdateStateError,
      },
      options,
    );
  }
}

export namespace InsightCards {
  export class GetInsightCardsGetListLatestError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInsightCardsGetListLatestError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }

  export type PatchInsightCardsUpdateStateRequest = {
    id: string;
    body: UpdateStateInsightCardRequest;
  };

  export const patchInsightCardsUpdateStateRequestSchema: Schema<PatchInsightCardsUpdateStateRequest> =
    s.lazySchema(() =>
      s.object<PatchInsightCardsUpdateStateRequest>({
        id: s
          .string()
          .check(s.pattern("[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}")),
        body: updateStateInsightCardRequestSchema,
      }),
    );

  export class PatchInsightCardsUpdateStateError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorResponse", ApiErrorResponse>
      | Declared<"error401", unknown>
      | Declared<"apiErrorResponse2", ApiErrorResponse>
      | Declared<"apiErrorResponse3", ApiErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchInsightCardsUpdateStateError> = [
      { on: 400, kind: "apiErrorResponse", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "apiErrorResponse2", decode: { kind: "json", schema: apiErrorResponseSchema } },
      { on: 422, kind: "apiErrorResponse3", decode: { kind: "json", schema: apiErrorResponseSchema } },
    ];
  }
}
