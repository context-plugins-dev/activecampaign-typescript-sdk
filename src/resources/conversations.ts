import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conversationEditInternalSchema, type ConversationEdit } from "../models/conversation-edit.js";
import {
  conversationSourceEnumSchema,
  type ConversationSourceEnum,
} from "../models/conversation-source-enum.js";
import {
  conversationStatusEnumSchema,
  type ConversationStatusEnum,
} from "../models/conversation-status-enum.js";
import { conversationTagInternalSchema, type ConversationTag } from "../models/conversation-tag.js";
import {
  paginatedConversationReadSimpleListInternalSchema,
  type PaginatedConversationReadSimpleList,
} from "../models/paginated-conversation-read-simple-list.js";
import { userBasicEditSchema, type UserBasicEdit } from "../models/user-basic-edit.js";
import type { Servers } from "../servers.js";

export class Conversations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Conversations
   *
   * @remarks
   * Lists Conversations.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConversations(
    request: Conversations.ListConversationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedConversationReadSimpleList, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi("/channel/whatsapp/inbox/conversation"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [
          { name: "contact", value: request.contact, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedConversationReadSimpleListInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Partially Update a Conversation
   *
   * @remarks
   * Partially update a Conversation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  partiallyUpdateAConversation(
    request: Conversations.PartiallyUpdateAConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationEdit, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/inbox/conversation/{id}/update",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "contact", value: request.contact, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => conversationStatusEnumSchema)),
            },
            {
              name: "assigned",
              value: request.assigned,
              schema: s.optional(s.array(s.lazy(() => userBasicEditSchema))),
            },
            {
              name: "tags",
              value: request.tags,
              schema: s.optional(s.array(s.lazy(() => conversationTagInternalSchema))),
            },
            { name: "created_on", value: request.createdOn, schema: s.optional(s.dateTime()) },
            {
              name: "source",
              value: request.source,
              schema: s.optional(s.lazy(() => conversationSourceEnumSchema)),
            },
            { name: "assigned_team", value: request.assignedTeam, schema: s.optional(s.int()) },
            { name: "channel", value: request.channel, schema: s.optionalNullable(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationEditInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update a conversation
   *
   * @remarks
   * Update a Conversation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAConversation(
    request: Conversations.UpdateAConversationRequest,
    options?: RequestOptions,
  ): ApiPromise<ConversationEdit, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/inbox/conversation/{id}/update",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.string() },
            { name: "contact", value: request.contact, schema: s.string() },
            { name: "assigned", value: request.assigned, schema: s.array(s.lazy(() => userBasicEditSchema)) },
            { name: "created_on", value: request.createdOn, schema: s.dateTime() },
            { name: "source", value: request.source, schema: conversationSourceEnumSchema },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => conversationStatusEnumSchema)),
            },
            {
              name: "tags",
              value: request.tags,
              schema: s.optional(s.array(s.lazy(() => conversationTagInternalSchema))),
            },
            { name: "assigned_team", value: request.assignedTeam, schema: s.optional(s.int()) },
            { name: "channel", value: request.channel, schema: s.optionalNullable(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: conversationEditInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Conversations {
  export type ListConversationsRequest = {
    /** A Contact Id to filter the Conversations and only get those from that Contact. */
    contact?: string;
    /** A page number within the paginated result set. */
    page?: number;
    /** Number of results to return per page. */
    pageSize?: number;
    /** A search term. */
    search?: string;
  };

  export type PartiallyUpdateAConversationRequest = {
    idTemplate: string;
    /** The UUID of the Conversation. */
    id?: string;
    contact?: string;
    /**
     * * `CREATED` - Created
     * * `FLOW` - Flow
     * * `NEW` - New
     * * `IN_PROGRESS` - In Progress
     * * `RESOLVED` - Resolved
     * * `CLOSED` - Closed
     */
    status?: ConversationStatusEnum;
    /** The Users assigned to the Conversation. */
    assigned?: UserBasicEdit[];
    /** The Tags assigned to the Conversation. */
    tags?: ConversationTag[];
    createdOn?: Date;
    source?: ConversationSourceEnum;
    /** The ID of the Team assigned to the Conversation. */
    assignedTeam?: number;
    channel?: number | null;
  };

  export type UpdateAConversationRequest = {
    idTemplate: string;
    /** The UUID of the Conversation. */
    id: string;
    contact: string;
    /** The Users assigned to the Conversation. */
    assigned: UserBasicEdit[];
    createdOn: Date;
    source: ConversationSourceEnum;
    /**
     * * `CREATED` - Created
     * * `FLOW` - Flow
     * * `NEW` - New
     * * `IN_PROGRESS` - In Progress
     * * `RESOLVED` - Resolved
     * * `CLOSED` - Closed
     */
    status?: ConversationStatusEnum;
    /** The Tags assigned to the Conversation. */
    tags?: ConversationTag[];
    /** The ID of the Team assigned to the Conversation. */
    assignedTeam?: number;
    channel?: number | null;
  };
}
