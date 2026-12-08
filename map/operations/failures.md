<!-- Generated file — do not edit; regenerated with the SDK. -->

# Failures — operations

Accessor: `client.failures` · Source: `src/resources/failures.ts` · 1 operation · Request types: namespace `Failures`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBroadcastFailures

- **Signature**: `getBroadcastFailures(request: Failures.GetBroadcastFailuresRequest, options?: RequestOptions): ApiPromise<FailureDetailsResponse, ApiError>`
- **Wire**: `GET /sms/broadcasts/metrics/{broadcastId}/failures`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FailureDetailsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Failures.GetBroadcastFailuresRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `broadcastId` | `path` | — | `number` | yes |
| `startDate` | `query` | `start_date` | `string` (date) | no |
| `endDate` | `query` | `end_date` | `string` (date) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FailureDetailsResponse` | `failureDetailsResponseSchema` | `src/models/failure-details-response.ts` |

