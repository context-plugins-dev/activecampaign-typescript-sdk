<!-- Generated file — do not edit; regenerated with the SDK. -->

# Scores — operations

Accessor: `client.scores` · Source: `src/resources/scores.ts` · 2 operations · Request and error types: namespace `Scores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAllScores

- **Signature**: `listAllScores(options?: RequestOptions): ApiPromise<ScoresResponseListAllScores, ApiError>`
- **Wire**: `GET /scores`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScoresResponseListAllScores`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScoresResponseListAllScores` | `scoresResponseListAllScoresSchema` | `src/models/scores-response-list-all-scores.ts` |

### retrieveAScore

- **Signature**: `retrieveAScore(request: Scores.RetrieveAScoreRequest, options?: RequestOptions): ApiPromise<ScoresResponse, Scores.RetrieveAScoreError>`
- **Wire**: `GET /scores/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScoresResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Scores.RetrieveAScoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scores404ErrorRetrieveAScore"` [404] `Scores404ErrorRetrieveAScore` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scores.RetrieveAScoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScoresResponse` | `scoresResponseSchema` | `src/models/scores-response.ts` |
| `Scores404ErrorRetrieveAScore` | `scores404ErrorRetrieveAScoreSchema` | `src/models/scores404-error-retrieve-ascore.ts` |

