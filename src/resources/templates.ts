import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  categoryActivecampaignTemplatesApiSchema,
  type CategoryActivecampaignTemplatesApi,
} from "../models/category-activecampaign-templates-api.js";
import { categoryEnumSchema, type CategoryEnum } from "../models/category-enum.js";
import { languageEnumSchema, type LanguageEnum } from "../models/language-enum.js";
import {
  paginatedWhatsAppTemplateSimpleReadListInternalSchema,
  type PaginatedWhatsAppTemplateSimpleReadList,
} from "../models/paginated-whats-app-template-simple-read-list.js";
import {
  simpleChannelInternalSchema,
  simpleChannelSchema,
  type SimpleChannel,
} from "../models/simple-channel.js";
import {
  statusActivecampaignTemplatesApiSchema,
  type StatusActivecampaignTemplatesApi,
} from "../models/status-activecampaign-templates-api.js";
import { templatesResponseSchema, type TemplatesResponse } from "../models/templates-response.js";
import {
  templates404ErrorRetrieveATemplateSchema,
  type Templates404ErrorRetrieveATemplate,
} from "../models/templates404-error-retrieve-atemplate.js";
import {
  whatsAppTemplateReadInternalSchema,
  type WhatsAppTemplateRead,
} from "../models/whats-app-template-read.js";
import {
  whatsAppTemplateSendPublicResponseSchema,
  type WhatsAppTemplateSendPublicResponse,
} from "../models/whats-app-template-send-public-response.js";
import {
  whatsAppTemplateStatusEnumSchema,
  type WhatsAppTemplateStatusEnum,
} from "../models/whats-app-template-status-enum.js";
import type { Servers } from "../servers.js";

export class Templates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete WhatsApp Template
   *
   * @remarks
   * Deletes a WhatsApp Template by Id.
   *
   * @returns No response body
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWhatsAppTemplate(
    request: Templates.DeleteWhatsAppTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/channels/whatsapp/template/{id}",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get WhatsApp Template
   *
   * @remarks
   * Gets a WhatsApp Template by Id.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWhatsAppTemplate(
    request: Templates.GetWhatsAppTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<WhatsAppTemplateRead, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/channels/whatsapp/template/{id}",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: whatsAppTemplateReadInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List WhatsApp Templates
   *
   * @remarks
   * Lists WhatsApp Templates. You can search with the `name` and `status` fields using the
   * `?seach=my-template-name` query parameter.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWhatsAppTemplates(
    request: Templates.ListWhatsAppTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedWhatsAppTemplateSimpleReadList, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/channels/whatsapp/template",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [
          {
            name: "category",
            value: request.category,
            schema: s.optional(s.lazy(() => categoryActivecampaignTemplatesApiSchema)),
          },
          {
            name: "category__in",
            value: request.categoryIn,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          { name: "channel", value: request.channel, schema: s.optional(s.int()) },
          {
            name: "channel__in",
            value: request.channelIn,
            schema: s.optional(s.array(s.int())),
            style: "csv",
          },
          { name: "ordering", value: request.ordering, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.int()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusActivecampaignTemplatesApiSchema)),
          },
          {
            name: "status__in",
            value: request.statusIn,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedWhatsAppTemplateSimpleReadListInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Send a WhatsApp Template
   *
   * @remarks
   * Send a single WhatsApp message: select a template to use and call our endpoint with the
   * recipient phone number and the variables the template needs. That's it!
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendAWhatsAppTemplateMessage(
    request: Templates.SendAWhatsAppTemplateMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<WhatsAppTemplateSendPublicResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/channels/whatsapp/template/{id}/send",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "phone", value: request.phone, schema: s.string() },
            { name: "variables", value: request.variables, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: { kind: "json", schema: whatsAppTemplateSendPublicResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update WhatsApp Template
   *
   * @remarks
   * Update a WhatsApp Template by Id.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  channelsWhatsappTemplateUpdate(
    request: Templates.ChannelsWhatsappTemplateUpdateRequest,
    options?: RequestOptions,
  ): ApiPromise<WhatsAppTemplateRead, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultWhatsAppConversationsApi(
          "/channel/whatsapp/channels/whatsapp/template/{id}",
        ),
        auth: this.#auth.tokenAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.string() },
            { name: "language", value: request.language, schema: languageEnumSchema },
            { name: "id", value: request.id, schema: s.string() },
            { name: "category", value: request.category, schema: categoryEnumSchema },
            { name: "channel", value: request.channel, schema: simpleChannelInternalSchema },
            { name: "components", value: request.components, schema: s.optional(s.bytes()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => whatsAppTemplateStatusEnumSchema)),
            },
            {
              name: "rejected_reason",
              value: request.rejectedReason,
              schema: s.optionalNullable(s.string()),
            },
            { name: "is_deleted", value: request.isDeleted, schema: s.optional(s.boolean()) },
            { name: "is_sample", value: request.isSample, schema: s.optional(s.boolean()) },
            { name: "show_in_sandbox", value: request.showInSandbox, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: whatsAppTemplateReadInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Template
   *
   * @returns 200
   *
   * @throws {@link Templates.RetrieveATemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveATemplate(
    request: Templates.RetrieveATemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<TemplatesResponse, Templates.RetrieveATemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/templates/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: templatesResponseSchema },
        errorFactory: Templates.RetrieveATemplateError,
      },
      options,
    );
  }
}

export namespace Templates {
  export type DeleteWhatsAppTemplateRequest = {
    id: string;
  };

  export type GetWhatsAppTemplateRequest = {
    id: string;
  };

  export type ListWhatsAppTemplatesRequest = {
    /**
     * * `ACCOUNT_UPDATE` - Account Update
     * * `PAYMENT_UPDATE` - Payment Update
     * * `PERSONAL_FINANCE_UPDATE` - Personal Finance Update
     * * `SHIPPING_UPDATE` - Shipping Update
     * * `RESERVATION_UPDATE` - Reservation Update
     * * `ISSUE_RESOLUTION` - Issue Resolution
     * * `APPOINTMENT_UPDATE` - Appointment Update
     * * `TRANSPORTATION_UPDATE` - Transportation Update
     * * `TICKET_UPDATE` - Ticket Update
     * * `ALERT_UPDATE` - Alert Update
     * * `AUTO_REPLY` - Auto Reply
     * * `TRANSACTIONAL` - Transactional
     * * `MARKETING` - Marketing
     * * `OTP` - Otp
     * * `AUTHENTICATION` - Authentication
     * * `UTILITY` - Utility
     */
    category?: CategoryActivecampaignTemplatesApi;
    /** Multiple values may be separated by commas. */
    categoryIn?: string[];
    channel?: number;
    /** Multiple values may be separated by commas. */
    channelIn?: number[];
    /** Which field to use when ordering the results. */
    ordering?: string;
    /** A page number within the paginated result set. */
    page?: number;
    /** Number of results to return per page. */
    pageSize?: number;
    /** A search term. */
    search?: string;
    /**
     * * `draft` - Draft
     * * `approved` - Approved
     * * `in_appeal` - In Appeal
     * * `pending` - Pending
     * * `rejected` - Rejected
     * * `pending_deletion` - Pending Deletion
     * * `deleted` - Deleted
     * * `disabled` - Disabled
     * * `submitted` - Submitted
     */
    status?: StatusActivecampaignTemplatesApi;
    /** Multiple values may be separated by commas. */
    statusIn?: string[];
  };

  export type SendAWhatsAppTemplateMessageRequest = {
    /** Template Id */
    id: string;
    /** The phone number to send the WhatsApp Template to. */
    phone: string;
    /**
     * An array of variables to be used in the WhatsApp Template. Variables are taken in order
     * HEADER, BODY and BUTTONs. (e.g. position 0 corresponds to the HEADER (if it exists) or
     * variable {{1}}, position 1 to variable {{2}} and so on.
     */
    variables?: string[];
  };

  export const sendAWhatsAppTemplateMessageRequestSchema: Schema<SendAWhatsAppTemplateMessageRequest> =
    s.lazySchema(() =>
      s.object<SendAWhatsAppTemplateMessageRequest>({
        id: s.string(),
        phone: s.string().check(s.maxLength(20)),
        variables: s.optional(s.array(s.string())),
      }),
    );

  export type ChannelsWhatsappTemplateUpdateRequest = {
    idTemplate: string;
    name: string;
    /**
     * * `af` - Afrikaans
     * * `sq` - Albanian
     * * `ar` - Arabic
     * * `az` - Azerbaijani
     * * `bn` - Bengali
     * * `bg` - Bulgarian
     * * `ca` - Catalan
     * * `zh_CN` - Chinese (CHN)
     * * `zh_HK` - Chinese (HKG)
     * * `zh_TW` - Chinese (TAI)
     * * `hr` - Croatian
     * * `cs` - Czech
     * * `da` - Danish
     * * `nl` - Dutch
     * * `en` - English
     * * `en_GB` - English (UK)
     * * `en_US` - English (US)
     * * `et` - Estonian
     * * `fil` - Filipino
     * * `fi` - Finnish
     * * `fr` - French
     * * `ka` - Georgian
     * * `de` - German
     * * `el` - Greek
     * * `gu` - Gujarati
     * * `ha` - Hausa
     * * `he` - Hebrew
     * * `hi` - Hindi
     * * `hu` - Hungarian
     * * `id` - Indonesian
     * * `ga` - Irish
     * * `it` - Italian
     * * `ja` - Japanese
     * * `kn` - Kannada
     * * `kk` - Kazakh
     * * `rw_RW` - Kinyarwanda
     * * `ko` - Korean
     * * `ky_KG` - Kyrgyz (Kyrgyzstan)
     * * `lo` - Lao
     * * `lv` - Latvian
     * * `lt` - Lithuanian
     * * `mk` - Macedonian
     * * `ms` - Malay
     * * `ml` - Malayalam
     * * `mr` - Marathi
     * * `nb` - Norwegian
     * * `fa` - Persian
     * * `pl` - Polish
     * * `pt_BR` - Portuguese (BR)
     * * `pt_PT` - Portuguese (POR)
     * * `pa` - Punjabi
     * * `ro` - Romanian
     * * `ru` - Russian
     * * `sr` - Serbian
     * * `sk` - Slovak
     * * `sl` - Slovenian
     * * `es` - Spanish
     * * `es_AR` - Spanish (ARG)
     * * `es_ES` - Spanish (SPA)
     * * `es_MX` - Spanish (MEX)
     * * `sw` - Swahili
     * * `sv` - Swedish
     * * `ta` - Tamil
     * * `te` - Telugu
     * * `th` - Thai
     * * `tr` - Turkish
     * * `uk` - Ukrainian
     * * `ur` - Urdu
     * * `uz` - Uzbek
     * * `vi` - Vietnamese
     * * `zu` - Zulu
     */
    language: LanguageEnum;
    /** The UUID of the WhatsApp Template to be sent. */
    id: string;
    /**
     * * `ACCOUNT_UPDATE` - Account Update
     * * `PAYMENT_UPDATE` - Payment Update
     * * `PERSONAL_FINANCE_UPDATE` - Personal Finance Update
     * * `SHIPPING_UPDATE` - Shipping Update
     * * `RESERVATION_UPDATE` - Reservation Update
     * * `ISSUE_RESOLUTION` - Issue Resolution
     * * `APPOINTMENT_UPDATE` - Appointment Update
     * * `TRANSPORTATION_UPDATE` - Transportation Update
     * * `TICKET_UPDATE` - Ticket Update
     * * `ALERT_UPDATE` - Alert Update
     * * `AUTO_REPLY` - Auto Reply
     * * `TRANSACTIONAL` - Transactional
     * * `MARKETING` - Marketing
     * * `OTP` - Otp
     * * `AUTHENTICATION` - Authentication
     * * `UTILITY` - Utility
     */
    category: CategoryEnum;
    /** The ID of the WhatsApp Channel that the WhatsApp Template is for. */
    channel: SimpleChannel;
    components?: Uint8Array;
    /**
     * * `draft` - Draft
     * * `approved` - Approved
     * * `in_appeal` - In Appeal
     * * `pending` - Pending
     * * `rejected` - Rejected
     * * `pending_deletion` - Pending Deletion
     * * `deleted` - Deleted
     * * `disabled` - Disabled
     * * `submitted` - Submitted
     */
    status?: WhatsAppTemplateStatusEnum;
    rejectedReason?: string | null;
    isDeleted?: boolean;
    isSample?: boolean;
    showInSandbox?: boolean;
  };

  export const channelsWhatsappTemplateUpdateRequestSchema: Schema<ChannelsWhatsappTemplateUpdateRequest> =
    s.lazySchema(() =>
      s.object<ChannelsWhatsappTemplateUpdateRequest>({
        idTemplate: s.string(),
        name: s.string().check(s.maxLength(120)),
        language: languageEnumSchema,
        id: s.string(),
        category: categoryEnumSchema,
        channel: simpleChannelSchema,
        components: s.optional(s.bytes()),
        status: s.optional(s.lazy(() => whatsAppTemplateStatusEnumSchema)),
        rejectedReason: s.optionalNullable(s.string()),
        isDeleted: s.optional(s.boolean()),
        isSample: s.optional(s.boolean()),
        showInSandbox: s.optional(s.boolean()),
      }),
    );

  export type RetrieveATemplateRequest = {
    /** ID of the template to retrieve */
    id: number;
  };

  export class RetrieveATemplateError extends ApiError {
    declare readonly payload:
      | Declared<"templates404ErrorRetrieveATemplate", Templates404ErrorRetrieveATemplate>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveATemplateError> = [
      {
        on: 404,
        kind: "templates404ErrorRetrieveATemplate",
        decode: { kind: "json", schema: templates404ErrorRetrieveATemplateSchema },
      },
    ];
  }
}
