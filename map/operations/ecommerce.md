<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ecommerce — operations

Accessor: `client.ecommerce` · Source: `src/resources/ecommerce.ts` · 13 operations · Request and error types: namespace `Ecommerce`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomer

- **Signature**: `createCustomer(request?: Ecommerce.CreateCustomerRequest, options?: RequestOptions): ApiPromise<EcomCustomersResponse, Ecommerce.CreateCustomerError>`
- **Wire**: `POST /ecomCustomers`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EcomCustomersResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.CreateCustomerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.CreateCustomerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EcomCustomersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomCustomersRequest` | `ecomCustomersRequestSchema` | `src/models/ecom-customers-request.ts` |
| `EcomCustomersResponse` | `ecomCustomersResponseSchema` | `src/models/ecom-customers-response.ts` |

### createOrder

- **Signature**: `createOrder(request?: Ecommerce.CreateOrderRequest, options?: RequestOptions): ApiPromise<EcomOrdersResponse, ApiError>`
- **Wire**: `POST /ecomOrders`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EcomOrdersResponse`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.CreateOrderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EcomOrdersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrdersRequest` | `ecomOrdersRequestSchema` | `src/models/ecom-orders-request.ts` |
| `EcomOrdersResponse` | `ecomOrdersResponseSchema` | `src/models/ecom-orders-response.ts` |

### deleteCustomer

- **Signature**: `deleteCustomer(request: Ecommerce.DeleteCustomerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ecommerce.DeleteCustomerError>`
- **Wire**: `DELETE /ecomCustomers/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.DeleteCustomerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.DeleteCustomerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### deleteOrder

- **Signature**: `deleteOrder(request: Ecommerce.DeleteOrderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /ecomOrders/{ecomOrderId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.DeleteOrderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ecomOrderId` | `path` | `number` | yes |

### getCustomer

- **Signature**: `getCustomer(request: Ecommerce.GetCustomerRequest, options?: RequestOptions): ApiPromise<EcomCustomersResponseGetCustomer, Ecommerce.GetCustomerError>`
- **Wire**: `GET /ecomCustomers/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomCustomersResponseGetCustomer`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.GetCustomerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.GetCustomerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomCustomersResponseGetCustomer` | `ecomCustomersResponseGetCustomerSchema` | `src/models/ecom-customers-response-get-customer.ts` |

### getOrder

- **Signature**: `getOrder(request: Ecommerce.GetOrderRequest, options?: RequestOptions): ApiPromise<EcomOrdersResponseGetOrder, ApiError>`
- **Wire**: `GET /ecomOrders/{ecomOrderId}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomOrdersResponseGetOrder`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.GetOrderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ecomOrderId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrdersResponseGetOrder` | `ecomOrdersResponseGetOrderSchema` | `src/models/ecom-orders-response-get-order.ts` |

### listAllCustomers

- **Signature**: `listAllCustomers(request?: Ecommerce.ListAllCustomersRequest, options?: RequestOptions): ApiPromise<EcomCustomersResponseListAllCustomers, ApiError>`
- **Wire**: `GET /ecomCustomers`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomCustomersResponseListAllCustomers`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.ListAllCustomersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersEmail` | `query` | `filters[email]` | `string` | no |
| `filtersExternalid` | `query` | `filters[externalid]` | `string` | no |
| `filtersConnectionid` | `query` | `filters[connectionid]` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomCustomersResponseListAllCustomers` | `ecomCustomersResponseListAllCustomersSchema` | `src/models/ecom-customers-response-list-all-customers.ts` |

### listAllOrders

- **Signature**: `listAllOrders(request?: Ecommerce.ListAllOrdersRequest, options?: RequestOptions): ApiPromise<unknown, Ecommerce.ListAllOrdersError>`
- **Wire**: `GET /ecomOrders`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.ListAllOrdersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error422"` [422] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.ListAllOrdersRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `filtersConnectionid` | `query` | `filters[connectionid]` | `number` | no |
| `filtersExternalid` | `query` | `filters[externalid]` | `number` | no |
| `filtersExternalcheckoutid` | `query` | `filters[externalcheckoutid]` | `string` | no |
| `filtersEmail` | `query` | `filters[email]` | `string` | no |
| `filtersState` | `query` | `filters[state]` | `number` | no |
| `filtersCustomerid` | `query` | `filters[customerid]` | `string` | no |
| `filtersExternalCreatedDate` | `query` | `filters[external_created_date]` | `string` (date) | no |
| `ordersConnectionid` | `query` | `orders[connectionid]` | `number` | no |
| `ordersExternalid` | `query` | `orders[externalid]` | `number` | no |
| `ordersExternalcheckoutid` | `query` | `orders[externalcheckoutid]` | `string` | no |
| `ordersEmail` | `query` | `orders[email]` | `string` | no |
| `ordersState` | `query` | `orders[state]` | `number` | no |
| `ordersCustomerid` | `query` | `orders[customerid]` | `string` | no |
| `ordersExternalCreatedDate` | `query` | `orders[external_created_date]` | `string` (date) | no |

### listEcomorderproducts

- **Signature**: `listEcomorderproducts(options?: RequestOptions): ApiPromise<EcomOrderProductsResponse, Ecommerce.ListEcomorderproductsError>`
- **Wire**: `GET /ecomOrderProducts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomOrderProductsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.ListEcomorderproductsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrderProductsResponse` | `ecomOrderProductsResponseSchema` | `src/models/ecom-order-products-response.ts` |

### listProductsForOrder

- **Signature**: `listProductsForOrder(request: Ecommerce.ListProductsForOrderRequest, options?: RequestOptions): ApiPromise<EcomOrdersOrderProductsResponse, Ecommerce.ListProductsForOrderError>`
- **Wire**: `GET /ecomOrders/{id}/orderProducts`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomOrdersOrderProductsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.ListProductsForOrderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.ListProductsForOrderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrdersOrderProductsResponse` | `ecomOrdersOrderProductsResponseSchema` | `src/models/ecom-orders-order-products-response.ts` |

### retrieveAnEcomorderproduct

- **Signature**: `retrieveAnEcomorderproduct(request: Ecommerce.RetrieveAnEcomorderproductRequest, options?: RequestOptions): ApiPromise<EcomOrderProductsResponseRetrieveAnEcomorderproduct, Ecommerce.RetrieveAnEcomorderproductError>`
- **Wire**: `GET /ecomOrderProducts/{id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EcomOrderProductsResponseRetrieveAnEcomorderproduct`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `Ecommerce.RetrieveAnEcomorderproductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"ecomOrderProducts404ErrorRetrieveAnEcomorderproduct"` [404] `EcomOrderProducts404ErrorRetrieveAnEcomorderproduct` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ecommerce.RetrieveAnEcomorderproductRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrderProductsResponseRetrieveAnEcomorderproduct` | `ecomOrderProductsResponseRetrieveAnEcomorderproductSchema` | `src/models/ecom-order-products-response-retrieve-an-ecomorderproduct.ts` |
| `EcomOrderProducts404ErrorRetrieveAnEcomorderproduct` | `ecomOrderProducts404ErrorRetrieveAnEcomorderproductSchema` | `src/models/ecom-order-products404-error-retrieve-an-ecomorderproduct.ts` |

### updateCustomer

- **Signature**: `updateCustomer(request: Ecommerce.UpdateCustomerRequest, options?: RequestOptions): ApiPromise<EcomCustomersResponseUpdateCustomer, ApiError>`
- **Wire**: `PUT /ecomCustomers/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EcomCustomersResponseUpdateCustomer`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.UpdateCustomerRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `EcomCustomersRequestUpdateCustomer` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomCustomersRequestUpdateCustomer` | `ecomCustomersRequestUpdateCustomerSchema` | `src/models/ecom-customers-request-update-customer.ts` |
| `EcomCustomersResponseUpdateCustomer` | `ecomCustomersResponseUpdateCustomerSchema` | `src/models/ecom-customers-response-update-customer.ts` |

### updateOrder

- **Signature**: `updateOrder(request: Ecommerce.UpdateOrderRequest, options?: RequestOptions): ApiPromise<EcomOrdersResponseUpdateOrder, ApiError>`
- **Wire**: `PUT /ecomOrders/{id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EcomOrdersResponseUpdateOrder`
- **Error**: `ActivecampaignError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Ecommerce.UpdateOrderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `EcomOrdersRequestUpdateOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EcomOrdersRequestUpdateOrder` | `ecomOrdersRequestUpdateOrderSchema` | `src/models/ecom-orders-request-update-order.ts` |
| `EcomOrdersResponseUpdateOrder` | `ecomOrdersResponseUpdateOrderSchema` | `src/models/ecom-orders-response-update-order.ts` |

