import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  ecomCustomersRequestUpdateCustomerSchema,
  type EcomCustomersRequestUpdateCustomer,
} from "../models/ecom-customers-request-update-customer.js";
import { ecomCustomersRequestSchema, type EcomCustomersRequest } from "../models/ecom-customers-request.js";
import {
  ecomCustomersResponseGetCustomerSchema,
  type EcomCustomersResponseGetCustomer,
} from "../models/ecom-customers-response-get-customer.js";
import {
  ecomCustomersResponseListAllCustomersSchema,
  type EcomCustomersResponseListAllCustomers,
} from "../models/ecom-customers-response-list-all-customers.js";
import {
  ecomCustomersResponseUpdateCustomerSchema,
  type EcomCustomersResponseUpdateCustomer,
} from "../models/ecom-customers-response-update-customer.js";
import {
  ecomCustomersResponseSchema,
  type EcomCustomersResponse,
} from "../models/ecom-customers-response.js";
import {
  ecomOrderProductsResponseRetrieveAnEcomorderproductSchema,
  type EcomOrderProductsResponseRetrieveAnEcomorderproduct,
} from "../models/ecom-order-products-response-retrieve-an-ecomorderproduct.js";
import {
  ecomOrderProductsResponseSchema,
  type EcomOrderProductsResponse,
} from "../models/ecom-order-products-response.js";
import {
  ecomOrderProducts404ErrorRetrieveAnEcomorderproductSchema,
  type EcomOrderProducts404ErrorRetrieveAnEcomorderproduct,
} from "../models/ecom-order-products404-error-retrieve-an-ecomorderproduct.js";
import {
  ecomOrdersOrderProductsResponseSchema,
  type EcomOrdersOrderProductsResponse,
} from "../models/ecom-orders-order-products-response.js";
import {
  ecomOrdersRequestUpdateOrderSchema,
  type EcomOrdersRequestUpdateOrder,
} from "../models/ecom-orders-request-update-order.js";
import { ecomOrdersRequestSchema, type EcomOrdersRequest } from "../models/ecom-orders-request.js";
import {
  ecomOrdersResponseGetOrderSchema,
  type EcomOrdersResponseGetOrder,
} from "../models/ecom-orders-response-get-order.js";
import {
  ecomOrdersResponseUpdateOrderSchema,
  type EcomOrdersResponseUpdateOrder,
} from "../models/ecom-orders-response-update-order.js";
import { ecomOrdersResponseSchema, type EcomOrdersResponse } from "../models/ecom-orders-response.js";
import type { Servers } from "../servers.js";

export class Ecommerce {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Create a Customer
   *
   * @remarks
   * Create a new e-commerce customer resource.
   *
   * @returns 201
   *
   * @throws {@link Ecommerce.CreateCustomerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomer(
    request: Ecommerce.CreateCustomerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EcomCustomersResponse, Ecommerce.CreateCustomerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ecomCustomers"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ecomCustomersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: ecomCustomersResponseSchema },
        errorFactory: Ecommerce.CreateCustomerError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create an Order
   *
   * @remarks
   * Create a new e-commerce order resource.
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOrder(
    request: Ecommerce.CreateOrderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EcomOrdersResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ecomOrders"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ecomOrdersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: ecomOrdersResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Customer
   *
   * @remarks
   * Delete an existing e-commerce customer resource.
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.DeleteCustomerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomer(
    request: Ecommerce.DeleteCustomerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ecommerce.DeleteCustomerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ecomCustomers/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ecommerce.DeleteCustomerError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete an Order
   *
   * @remarks
   * Delete an existing e-commerce order resource.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOrder(
    request: Ecommerce.DeleteOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ecomOrders/{ecomOrderId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "ecomOrderId", value: request.ecomOrderId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Customer
   *
   * @remarks
   * Retrieve an existing e-commerce customer resource.
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.GetCustomerError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomer(
    request: Ecommerce.GetCustomerRequest,
    options?: RequestOptions,
  ): ApiPromise<EcomCustomersResponseGetCustomer, Ecommerce.GetCustomerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomCustomers/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomCustomersResponseGetCustomerSchema },
        errorFactory: Ecommerce.GetCustomerError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an Order
   *
   * @remarks
   * Retrieve an existing e-commerce order resource.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrder(
    request: Ecommerce.GetOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<EcomOrdersResponseGetOrder, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomOrders/{ecomOrderId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "ecomOrderId", value: request.ecomOrderId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomOrdersResponseGetOrderSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Customers
   *
   * @remarks
   * List all e-commerce customer resources.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCustomers(
    request: Ecommerce.ListAllCustomersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EcomCustomersResponseListAllCustomers, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomCustomers"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[email]", value: request.filtersEmail, schema: s.optional(s.string()) },
          { name: "filters[externalid]", value: request.filtersExternalid, schema: s.optional(s.string()) },
          {
            name: "filters[connectionid]",
            value: request.filtersConnectionid,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomCustomersResponseListAllCustomersSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Orders
   *
   * @remarks
   * List all existing e-commerce order resources.
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.ListAllOrdersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllOrders(
    request: Ecommerce.ListAllOrdersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Ecommerce.ListAllOrdersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomOrders"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[connectionid]", value: request.filtersConnectionid, schema: s.optional(s.int()) },
          { name: "filters[externalid]", value: request.filtersExternalid, schema: s.optional(s.int()) },
          {
            name: "filters[externalcheckoutid]",
            value: request.filtersExternalcheckoutid,
            schema: s.optional(s.string()),
          },
          { name: "filters[email]", value: request.filtersEmail, schema: s.optional(s.string()) },
          { name: "filters[state]", value: request.filtersState, schema: s.optional(s.int()) },
          { name: "filters[customerid]", value: request.filtersCustomerid, schema: s.optional(s.string()) },
          {
            name: "filters[external_created_date]",
            value: request.filtersExternalCreatedDate,
            schema: s.optional(s.dateOnly()),
          },
          { name: "orders[connectionid]", value: request.ordersConnectionid, schema: s.optional(s.int()) },
          { name: "orders[externalid]", value: request.ordersExternalid, schema: s.optional(s.int()) },
          {
            name: "orders[externalcheckoutid]",
            value: request.ordersExternalcheckoutid,
            schema: s.optional(s.string()),
          },
          { name: "orders[email]", value: request.ordersEmail, schema: s.optional(s.string()) },
          { name: "orders[state]", value: request.ordersState, schema: s.optional(s.int()) },
          { name: "orders[customerid]", value: request.ordersCustomerid, schema: s.optional(s.string()) },
          {
            name: "orders[external_created_date]",
            value: request.ordersExternalCreatedDate,
            schema: s.optional(s.dateOnly()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Ecommerce.ListAllOrdersError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List EcomOrderProducts
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.ListEcomorderproductsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEcomorderproducts(
    options?: RequestOptions,
  ): ApiPromise<EcomOrderProductsResponse, Ecommerce.ListEcomorderproductsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomOrderProducts"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomOrderProductsResponseSchema },
        errorFactory: Ecommerce.ListEcomorderproductsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List EcomOrderProducts for a Specific EcomOrder
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.ListProductsForOrderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProductsForOrder(
    request: Ecommerce.ListProductsForOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<EcomOrdersOrderProductsResponse, Ecommerce.ListProductsForOrderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomOrders/{id}/orderProducts"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomOrdersOrderProductsResponseSchema },
        errorFactory: Ecommerce.ListProductsForOrderError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve an EcomOrderProduct
   *
   * @returns 200
   *
   * @throws {@link Ecommerce.RetrieveAnEcomorderproductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAnEcomorderproduct(
    request: Ecommerce.RetrieveAnEcomorderproductRequest,
    options?: RequestOptions,
  ): ApiPromise<
    EcomOrderProductsResponseRetrieveAnEcomorderproduct,
    Ecommerce.RetrieveAnEcomorderproductError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ecomOrderProducts/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ecomOrderProductsResponseRetrieveAnEcomorderproductSchema },
        errorFactory: Ecommerce.RetrieveAnEcomorderproductError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Customer
   *
   * @remarks
   * Update an existing e-commerce customer resource.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCustomer(
    request: Ecommerce.UpdateCustomerRequest,
    options?: RequestOptions,
  ): ApiPromise<EcomCustomersResponseUpdateCustomer, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ecomCustomers/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ecomCustomersRequestUpdateCustomerSchema)),
        },
      },
      {
        success: { kind: "json", schema: ecomCustomersResponseUpdateCustomerSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update an Order
   *
   * @remarks
   * Update an existing ecommerce order/cart resource.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOrder(
    request: Ecommerce.UpdateOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<EcomOrdersResponseUpdateOrder, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ecomOrders/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ecomOrdersRequestUpdateOrderSchema)),
        },
      },
      {
        success: { kind: "json", schema: ecomOrdersResponseUpdateOrderSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Ecommerce {
  export type CreateCustomerRequest = {
    body?: EcomCustomersRequest;
  };

  export class CreateCustomerError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomerError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateOrderRequest = {
    body?: EcomOrdersRequest;
  };

  export type DeleteCustomerRequest = {
    /** The id of the customer to delete. */
    id: string;
  };

  export class DeleteCustomerError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomerError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteOrderRequest = {
    /** The id of the order to delete. */
    ecomOrderId: number;
  };

  export type GetCustomerRequest = {
    /** The id of the customer to retrieve */
    id: string;
  };

  export class GetCustomerError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomerError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetOrderRequest = {
    /** The id of the order to retrieve. */
    ecomOrderId: number;
  };

  export type ListAllCustomersRequest = {
    /** Filter by the email address of a customer. */
    filtersEmail?: string;
    /** Filter by the id of the customer in the external service. */
    filtersExternalid?: string;
    /** Filter by the id of the connection object for the service where the customer originates. */
    filtersConnectionid?: string;
  };

  export type ListAllOrdersRequest = {
    /** Filter by the connection id. Must be greater than 0. */
    filtersConnectionid?: number;
    /** Filter by the external id of the order. */
    filtersExternalid?: number;
    /** Filter by the external checkout id */
    filtersExternalcheckoutid?: string;
    /** Filter by the customer email address. */
    filtersEmail?: string;
    /**
     * Filter by the state of the order. 0 = Pending, 1 = Completed, 2 = Abandoned, 3 = Recovered, 4
     * = Waiting (Customer checked out but payment is not yet completed)
     */
    filtersState?: number;
    /** Filter by the customer id */
    filtersCustomerid?: string;
    /** Filter by the external created date */
    filtersExternalCreatedDate?: string;
    /** Order by connection ID. Accepted values are ASC or DESC. */
    ordersConnectionid?: number;
    /** Order by external ID. Accepted values are ASC or DESC. */
    ordersExternalid?: number;
    /** Order by external checkout ID. Accepted values are ASC or DESC. */
    ordersExternalcheckoutid?: string;
    /** Order by email. Accepted values are ASC or DESC. */
    ordersEmail?: string;
    /** Order by state. Accepted values are ASC or DESC. */
    ordersState?: number;
    /** Order by customer ID. Accepted values are ASC or DESC. */
    ordersCustomerid?: string;
    /** Order by external created date. Accepted values are ASC or DESC. */
    ordersExternalCreatedDate?: string;
  };

  export class ListAllOrdersError extends ApiError {
    declare readonly payload: Declared<"error422", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllOrdersError> = [
      { on: 422, kind: "error422", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListEcomorderproductsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListEcomorderproductsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListProductsForOrderRequest = {
    /** The ID of the order whose products you'd like returned. */
    id: string;
  };

  export class ListProductsForOrderError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListProductsForOrderError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAnEcomorderproductRequest = {
    /** The ID of the product you'd like returned. */
    id: string;
  };

  export class RetrieveAnEcomorderproductError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<
          "ecomOrderProducts404ErrorRetrieveAnEcomorderproduct",
          EcomOrderProducts404ErrorRetrieveAnEcomorderproduct
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAnEcomorderproductError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      {
        on: 404,
        kind: "ecomOrderProducts404ErrorRetrieveAnEcomorderproduct",
        decode: { kind: "json", schema: ecomOrderProducts404ErrorRetrieveAnEcomorderproductSchema },
      },
    ];
  }

  export type UpdateCustomerRequest = {
    /** The id of the customer to update */
    id: string;
    body?: EcomCustomersRequestUpdateCustomer;
  };

  export type UpdateOrderRequest = {
    /** The ID of the order to update */
    id: string;
    body?: EcomOrdersRequestUpdateOrder;
  };
}
