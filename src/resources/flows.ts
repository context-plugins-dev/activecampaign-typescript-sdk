import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  flowExecutionContactReadDetailInternalSchema,
  type FlowExecutionContactReadDetail,
} from "../models/flow-execution-contact-read-detail.js";
import {
  flowExecutionCreateRequestExecuteForEnumSchema,
  type FlowExecutionCreateRequestExecuteForEnum,
} from "../models/flow-execution-create-request-execute-for-enum.js";
import { flowExecutionEditInternalSchema, type FlowExecutionEdit } from "../models/flow-execution-edit.js";
import {
  flowExecutionReadDetailInternalSchema,
  type FlowExecutionReadDetail,
} from "../models/flow-execution-read-detail.js";
import {
  paginatedFlowExecutionContactListSimpleListInternalSchema,
  type PaginatedFlowExecutionContactListSimpleList,
} from "../models/paginated-flow-execution-contact-list-simple-list.js";
import {
  paginatedFlowExecutionListListInternalSchema,
  type PaginatedFlowExecutionListList,
} from "../models/paginated-flow-execution-list-list.js";
import { patchedContactEditInternalSchema, type PatchedContactEdit } from "../models/patched-contact-edit.js";
import type { Servers } from "../servers.js";

export class Flows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a Flow Execution
   *
   * @remarks
   * Create a Flow Execution of a Flow.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAFlowExecution(
    request: Flows.CreateAFlowExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<FlowExecutionEdit, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi("/channel/whatsapp/flow/{id}/run"),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "execute_for",
              value: request.executeFor,
              schema: flowExecutionCreateRequestExecuteForEnumSchema,
            },
            {
              name: "contact_list",
              value: request.contactList,
              schema: s.array(s.lazy(() => patchedContactEditInternalSchema)),
            },
            { name: "has_priority", value: request.hasPriority, schema: s.defaulted(s.boolean(), false) },
          ],
        },
      },
      {
        success: { kind: "json", schema: flowExecutionEditInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Flow Execution
   *
   * @remarks
   * Get Flow Execution by Id.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowExecution(
    request: Flows.GetFlowExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<FlowExecutionReadDetail, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi("/channel/whatsapp/flow-execution/{id}"),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: flowExecutionReadDetailInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Flow Execution Contact by Id
   *
   * @remarks
   * Get Flow Execution Contact by Id.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowExecutionContact(
    request: Flows.GetFlowExecutionContactRequest,
    options?: RequestOptions,
  ): ApiPromise<FlowExecutionContactReadDetail, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/flow-execution-contact/{id}",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: flowExecutionContactReadDetailInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Flow Executions
   *
   * @remarks
   * Lists Flow Executions.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowExecution(
    request: Flows.ListFlowExecutionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedFlowExecutionListList, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi("/channel/whatsapp/flow-execution"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [
          { name: "flow", value: request.flow, schema: s.optional(s.string()) },
          { name: "flow_version", value: request.flowVersion, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedFlowExecutionListListInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Flow Execution Contacts
   *
   * @remarks
   * Lists Flow Execution Contacts.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowExecutionContact(
    request: Flows.ListFlowExecutionContactRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedFlowExecutionContactListSimpleList, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/flow-execution-contact",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [
          { name: "contact", value: request.contact, schema: s.optional(s.string()) },
          {
            name: "execution_steps__step_id",
            value: request.executionStepsStepId,
            schema: s.optional(s.string()),
          },
          { name: "flow", value: request.flow, schema: s.optional(s.string()) },
          { name: "flow_execution", value: request.flowExecution, schema: s.optional(s.string()) },
          { name: "flow_version", value: request.flowVersion, schema: s.optional(s.string()) },
          { name: "id", value: request.id, schema: s.optional(s.string()) },
          { name: "is_active", value: request.isActive, schema: s.optional(s.boolean()) },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedFlowExecutionContactListSimpleListInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Flows {
  export type CreateAFlowExecutionRequest = {
    /** A Flow Id to create a Flow Execution. */
    id: string;
    /**
     * * `LIST` - LIST
     */
    executeFor: FlowExecutionCreateRequestExecuteForEnum;
    contactList: PatchedContactEdit[];
    /**
     * Specify as True if you want this execution to close any other running flows or conversations.
     *
     * @default false
     */
    hasPriority?: boolean;
  };

  export type GetFlowExecutionRequest = {
    /** A Flow Execution Id to retrive. */
    id: string;
  };

  export type GetFlowExecutionContactRequest = {
    /** A Flow Execution Contact Id to Retrive. */
    id: string;
  };

  export type ListFlowExecutionRequest = {
    /** A Flow Id to filter the Flow Executions and only get those from that Flow. */
    flow?: string;
    flowVersion?: string;
    /** A page number within the paginated result set. */
    page?: number;
    /** You can search with the `status`, `created_by__email` fields. */
    search?: string;
  };

  export type ListFlowExecutionContactRequest = {
    /** A Contact Id to filter the Flow Execution Contacts and only get those from that Contact. */
    contact?: string;
    executionStepsStepId?: string;
    /** A Flow Id to filter the Flow Execution Contacts and only get those from that Flow. */
    flow?: string;
    /**
     * A Flow Execution Id to filter the Flow Execution Contacts and only get those from that Flow
     * Execution.
     */
    flowExecution?: string;
    flowVersion?: string;
    id?: string;
    /**
     * A boolean param to filter between active/in progress Flow Execution Contacs.
     *
     * If the parameter is omitted it will respond with Flow Execution Contacts with any `status`.
     */
    isActive?: boolean;
    /** A page number within the paginated result set. */
    page?: number;
    /** Number of results to return per page. */
    pageSize?: number;
    /**
     * You can search with the `contact__phone`, `contact__first_name`, `contact__last_name`,
     * `contact__email` fields.
     */
    search?: string;
  };
}
