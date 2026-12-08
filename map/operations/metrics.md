<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metrics — operations

Accessor: `client.metrics` · Source: `src/resources/metrics.ts` · 4 operations · Request types: namespace `Metrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### exportBroadcastMetrics

- **Signature**: `exportBroadcastMetrics(request: Metrics.ExportBroadcastMetricsRequest, options?: RequestOptions): ApiPromise<string, ApiError>`
- **Wire**: `POST /sms/broadcasts/export`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Metrics.ExportBroadcastMetricsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SmsBroadcastsExportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsBroadcastsExportRequest` | `smsBroadcastsExportRequestSchema` | `src/models/sms-broadcasts-export-request.ts` |

### getBroadcastMetrics

- **Signature**: `getBroadcastMetrics(request: Metrics.GetBroadcastMetricsRequest, options?: RequestOptions): ApiPromise<BroadcastMetricsResponse, ApiError>`
- **Wire**: `POST /sms/broadcasts/metrics`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BroadcastMetricsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Metrics.GetBroadcastMetricsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startDate` | `query` | `start_date` | `string` (date) | no |
| `endDate` | `query` | `end_date` | `string` (date) | no |
| `body` | `body` | — | `SmsBroadcastsMetricsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsBroadcastsMetricsRequest` | `smsBroadcastsMetricsRequestSchema` | `src/models/sms-broadcasts-metrics-request.ts` |
| `BroadcastMetricsResponse` | `broadcastMetricsResponseSchema` | `src/models/broadcast-metrics-response.ts` |

### getBroadcastSnapshot

- **Signature**: `getBroadcastSnapshot(request?: Metrics.GetBroadcastSnapshotRequest, options?: RequestOptions): ApiPromise<SnapshotResponse, ApiError>`
- **Wire**: `GET /sms/broadcasts/metrics/snapshot`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SnapshotResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Metrics.GetBroadcastSnapshotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startDate` | `query` | `start_date` | `string` (date) | no |
| `endDate` | `query` | `end_date` | `string` (date) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SnapshotResponse` | `snapshotResponseSchema` | `src/models/snapshot-response.ts` |

### getBroadcastSnapshotByIds

- **Signature**: `getBroadcastSnapshotByIds(request: Metrics.GetBroadcastSnapshotByIdsRequest, options?: RequestOptions): ApiPromise<SnapshotResponse, ApiError>`
- **Wire**: `POST /sms/broadcasts/metrics/snapshot`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SnapshotResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Metrics.GetBroadcastSnapshotByIdsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SmsBroadcastsMetricsSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsBroadcastsMetricsSnapshotRequest` | `smsBroadcastsMetricsSnapshotRequestSchema` | `src/models/sms-broadcasts-metrics-snapshot-request.ts` |
| `SnapshotResponse` | `snapshotResponseSchema` | `src/models/snapshot-response.ts` |

