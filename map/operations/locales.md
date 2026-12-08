<!-- Generated file — do not edit; regenerated with the SDK. -->

# Locales — operations

Accessor: `client.locales` · Source: `src/resources/locales.ts` · 1 operation · Request and error types: namespace `Locales`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLocalesGetCatalogs

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLocalesGetCatalogs(options?: RequestOptions): ApiPromise<LocaleCatalogsResponse, Locales.GetLocalesGetCatalogsError>`
- **Wire**: `GET /api/locales/v1/catalogs`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LocaleCatalogsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Locales.GetLocalesGetCatalogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [503] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `LocaleCatalogsResponse` | `localeCatalogsResponseSchema` | `src/models/locale-catalogs-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

