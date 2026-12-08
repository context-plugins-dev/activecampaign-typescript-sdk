<!-- Generated file — do not edit; regenerated with the SDK. -->

# Credits — operations

Accessor: `client.credits` · Source: `src/resources/credits.ts` · 1 operation · Request types: namespace `Credits`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSmsCreditData

- **Signature**: `getSmsCreditData(options?: RequestOptions): ApiPromise<CreditsResponse, ApiError>`
- **Wire**: `GET /sms/credits`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CreditsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `CreditsResponse` | `creditsResponseSchema` | `src/models/credits-response.ts` |

