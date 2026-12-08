<!-- Generated file — do not edit; regenerated with the SDK. -->

# TemplateApi — operations

Accessor: `client.templateApi` · Source: `src/resources/template-api.ts` · 1 operation · Request types: namespace `TemplateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createShareableCampaignTemplateLink

- **Server**: `defaultV2TemplateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createShareableCampaignTemplateLink(request?: TemplateApi.CreateShareableCampaignTemplateLinkRequest, options?: RequestOptions): ApiPromise<TemplateShareResponse, ApiError>`
- **Wire**: `GET /template/share`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TemplateShareResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `TemplateApi.CreateShareableCampaignTemplateLinkRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `apiKey` | `query` | `api_key` | `string` | no |
| `id` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TemplateShareResponse` | `templateShareResponseSchema` | `src/models/unions/template-share-response.ts` |

