import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  scoresResponseListAllScoresSchema,
  type ScoresResponseListAllScores,
} from "../models/scores-response-list-all-scores.js";
import { scoresResponseSchema, type ScoresResponse } from "../models/scores-response.js";
import {
  scores404ErrorRetrieveAScoreSchema,
  type Scores404ErrorRetrieveAScore,
} from "../models/scores404-error-retrieve-ascore.js";
import type { Servers } from "../servers.js";

export class Scores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign List All Scores
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllScores(options?: RequestOptions): ApiPromise<ScoresResponseListAllScores, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/scores"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scoresResponseListAllScoresSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Score
   *
   * @returns 200
   *
   * @throws {@link Scores.RetrieveAScoreError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAScore(
    request: Scores.RetrieveAScoreRequest,
    options?: RequestOptions,
  ): ApiPromise<ScoresResponse, Scores.RetrieveAScoreError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/scores/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scoresResponseSchema },
        errorFactory: Scores.RetrieveAScoreError,
      },
      options,
    );
  }
}

export namespace Scores {
  export type RetrieveAScoreRequest = {
    /** ID of the score to retrieve */
    id: number;
  };

  export class RetrieveAScoreError extends ApiError {
    declare readonly payload:
      | Declared<"scores404ErrorRetrieveAScore", Scores404ErrorRetrieveAScore>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAScoreError> = [
      {
        on: 404,
        kind: "scores404ErrorRetrieveAScore",
        decode: { kind: "json", schema: scores404ErrorRetrieveAScoreSchema },
      },
    ];
  }
}
