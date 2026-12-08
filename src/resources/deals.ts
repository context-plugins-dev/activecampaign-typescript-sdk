import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  dealCustomFieldDataBulkCreateRequestSchema,
  type DealCustomFieldDataBulkCreateRequest,
} from "../models/deal-custom-field-data-bulk-create-request.js";
import {
  dealCustomFieldDataBulkCreateResponseSchema,
  type DealCustomFieldDataBulkCreateResponse,
} from "../models/deal-custom-field-data-bulk-create-response.js";
import {
  dealCustomFieldDataBulkUpdateRequestSchema,
  type DealCustomFieldDataBulkUpdateRequest,
} from "../models/deal-custom-field-data-bulk-update-request.js";
import {
  dealCustomFieldDataBulkUpdateResponseSchema,
  type DealCustomFieldDataBulkUpdateResponse,
} from "../models/deal-custom-field-data-bulk-update-response.js";
import {
  dealCustomFieldDataRequestUpdateACustomDealFieldValueSchema,
  type DealCustomFieldDataRequestUpdateACustomDealFieldValue,
} from "../models/deal-custom-field-data-request-update-acustom-deal-field-value.js";
import {
  dealCustomFieldDataRequestSchema,
  type DealCustomFieldDataRequest,
} from "../models/deal-custom-field-data-request.js";
import {
  dealCustomFieldDataResponseDeleteACustomDealFieldDataSchema,
  type DealCustomFieldDataResponseDeleteACustomDealFieldData,
} from "../models/deal-custom-field-data-response-delete-acustom-deal-field-data.js";
import {
  dealCustomFieldDataResponseListAllCustomFielddataFieldValuesSchema,
  type DealCustomFieldDataResponseListAllCustomFielddataFieldValues,
} from "../models/deal-custom-field-data-response-list-all-custom-fielddata-field-values.js";
import {
  dealCustomFieldDataResponseSchema,
  type DealCustomFieldDataResponse,
} from "../models/deal-custom-field-data-response.js";
import {
  dealCustomFieldData404ErrorModelSchema,
  type DealCustomFieldData404ErrorModel,
} from "../models/deal-custom-field-data404-error-model.js";
import {
  dealCustomFieldData422ErrorUpdateACustomDealFieldValueSchema,
  type DealCustomFieldData422ErrorUpdateACustomDealFieldValue,
} from "../models/deal-custom-field-data422-error-update-acustom-deal-field-value.js";
import {
  dealCustomFieldMetaRequestUpdateACustomDealFieldMetaSchema,
  type DealCustomFieldMetaRequestUpdateACustomDealFieldMeta,
} from "../models/deal-custom-field-meta-request-update-acustom-deal-field-meta.js";
import {
  dealCustomFieldMetaRequestSchema,
  type DealCustomFieldMetaRequest,
} from "../models/deal-custom-field-meta-request.js";
import {
  dealCustomFieldMetaResponseDeleteACustomDealFieldMetaSchema,
  type DealCustomFieldMetaResponseDeleteACustomDealFieldMeta,
} from "../models/deal-custom-field-meta-response-delete-acustom-deal-field-meta.js";
import {
  dealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema,
  type DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta,
} from "../models/deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.js";
import {
  dealCustomFieldMetaResponseSchema,
  type DealCustomFieldMetaResponse,
} from "../models/deal-custom-field-meta-response.js";
import {
  dealCustomFieldMeta404ErrorModelSchema,
  type DealCustomFieldMeta404ErrorModel,
} from "../models/deal-custom-field-meta404-error-model.js";
import {
  dealGroupGetInaccessibleDealGroupsResponseSchema,
  type DealGroupGetInaccessibleDealGroupsResponse,
} from "../models/deal-group-get-inaccessible-deal-groups-response.js";
import {
  dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUserSchema,
  type DealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser,
} from "../models/deal-group-get-inaccessible-deal-groups422-error-retrieve-inaccessible-pipelines-by-user.js";
import {
  dealGroupsRequestUpdateAPipelineSchema,
  type DealGroupsRequestUpdateAPipeline,
} from "../models/deal-groups-request-update-apipeline.js";
import { dealGroupsRequestSchema, type DealGroupsRequest } from "../models/deal-groups-request.js";
import {
  dealGroupsResponseListAllPipelinesSchema,
  type DealGroupsResponseListAllPipelines,
} from "../models/deal-groups-response-list-all-pipelines.js";
import {
  dealGroupsResponseRetrieveAPipelineSchema,
  type DealGroupsResponseRetrieveAPipeline,
} from "../models/deal-groups-response-retrieve-apipeline.js";
import {
  dealGroupsResponseUpdateAPipelineSchema,
  type DealGroupsResponseUpdateAPipeline,
} from "../models/deal-groups-response-update-apipeline.js";
import { dealGroupsResponseSchema, type DealGroupsResponse } from "../models/deal-groups-response.js";
import { dealRolesRequestSchema, type DealRolesRequest } from "../models/deal-roles-request.js";
import {
  dealRolesResponseCreateADealRoleSchema,
  type DealRolesResponseCreateADealRole,
} from "../models/deal-roles-response-create-adeal-role.js";
import { dealRolesResponseSchema, type DealRolesResponse } from "../models/deal-roles-response.js";
import {
  dealStagesDealsRequestSchema,
  type DealStagesDealsRequest,
} from "../models/deal-stages-deals-request.js";
import {
  dealStagesDealsResponseSchema,
  type DealStagesDealsResponse,
} from "../models/deal-stages-deals-response.js";
import {
  dealStagesDeals422ErrorMoveDealsToAnotherDealStageSchema,
  type DealStagesDeals422ErrorMoveDealsToAnotherDealStage,
} from "../models/deal-stages-deals422-error-move-deals-to-another-deal-stage.js";
import {
  dealStagesRequestUpdateADealStageSchema,
  type DealStagesRequestUpdateADealStage,
} from "../models/deal-stages-request-update-adeal-stage.js";
import { dealStagesRequestSchema, type DealStagesRequest } from "../models/deal-stages-request.js";
import {
  dealStagesResponseListAllDealStagesSchema,
  type DealStagesResponseListAllDealStages,
} from "../models/deal-stages-response-list-all-deal-stages.js";
import {
  dealStagesResponseRetrieveADealStageSchema,
  type DealStagesResponseRetrieveADealStage,
} from "../models/deal-stages-response-retrieve-adeal-stage.js";
import { dealStagesResponseSchema, type DealStagesResponse } from "../models/deal-stages-response.js";
import {
  dealTasksRequestUpdateTaskSchema,
  type DealTasksRequestUpdateTask,
} from "../models/deal-tasks-request-update-task.js";
import { dealTasksRequestSchema, type DealTasksRequest } from "../models/deal-tasks-request.js";
import {
  dealTasksResponseGetTaskSchema,
  type DealTasksResponseGetTask,
} from "../models/deal-tasks-response-get-task.js";
import { dealTasksResponseSchema, type DealTasksResponse } from "../models/deal-tasks-response.js";
import {
  dealTasktypesDealTasksRequestSchema,
  type DealTasktypesDealTasksRequest,
} from "../models/deal-tasktypes-deal-tasks-request.js";
import {
  dealTasktypesDealTasksResponseSchema,
  type DealTasktypesDealTasksResponse,
} from "../models/deal-tasktypes-deal-tasks-response.js";
import {
  dealTasktypesRequestUpdateADealTaskTypeSchema,
  type DealTasktypesRequestUpdateADealTaskType,
} from "../models/deal-tasktypes-request-update-adeal-task-type.js";
import { dealTasktypesRequestSchema, type DealTasktypesRequest } from "../models/deal-tasktypes-request.js";
import {
  dealTasktypesResponseListAllDealTaskTypesSchema,
  type DealTasktypesResponseListAllDealTaskTypes,
} from "../models/deal-tasktypes-response-list-all-deal-task-types.js";
import {
  dealTasktypesResponseSchema,
  type DealTasktypesResponse,
} from "../models/deal-tasktypes-response.js";
import {
  dealsBulkUpdateRequestSchema,
  type DealsBulkUpdateRequest,
} from "../models/deals-bulk-update-request.js";
import {
  dealsBulkUpdateResponseSchema,
  type DealsBulkUpdateResponse,
} from "../models/deals-bulk-update-response.js";
import {
  dealsBulkUpdate422ErrorBulkUpdateDealOwnersSchema,
  type DealsBulkUpdate422ErrorBulkUpdateDealOwners,
} from "../models/deals-bulk-update422-error-bulk-update-deal-owners.js";
import {
  dealsNotesRequestUpdateADealNoteSchema,
  type DealsNotesRequestUpdateADealNote,
} from "../models/deals-notes-request-update-adeal-note.js";
import { dealsNotesRequestSchema, type DealsNotesRequest } from "../models/deals-notes-request.js";
import {
  dealsNotesResponseUpdateADealNoteSchema,
  type DealsNotesResponseUpdateADealNote,
} from "../models/deals-notes-response-update-adeal-note.js";
import { dealsNotesResponseSchema, type DealsNotesResponse } from "../models/deals-notes-response.js";
import {
  dealsRequestUpdateADealNewSchema,
  type DealsRequestUpdateADealNew,
} from "../models/deals-request-update-adeal-new.js";
import { dealsRequestSchema, type DealsRequest } from "../models/deals-request.js";
import {
  dealsResponseRetrieveADealSchema,
  type DealsResponseRetrieveADeal,
} from "../models/deals-response-retrieve-adeal.js";
import { dealsResponseSchema, type DealsResponse } from "../models/deals-response.js";
import {
  dealCustomFieldDataResponseCreateCustomDealFieldValueOneOfSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf,
} from "../models/unions/deal-custom-field-data-response-create-custom-deal-field-value-one-of.js";
import type { Servers } from "../servers.js";

export class Deals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Bulk Create a Custom Deal Field Value
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkCreateACustomDealFieldValue(
    request: Deals.BulkCreateACustomDealFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataBulkCreateResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealCustomFieldData/bulkCreate"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldDataBulkCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataBulkCreateResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Update a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkUpdateACustomFieldValue(
    request: Deals.BulkUpdateACustomFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataBulkUpdateResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/dealCustomFieldData/bulkUpdate"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldDataBulkUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataBulkUpdateResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Bulk Update Deal Owners
   *
   * @remarks
   * Update an existing deal
   *
   * @returns 200
   *
   * @throws {@link Deals.BulkUpdateDealOwnersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkUpdateDealOwners(
    request: Deals.BulkUpdateDealOwnersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealsBulkUpdateResponse, Deals.BulkUpdateDealOwnersError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/deals/bulkUpdate"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealsBulkUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealsBulkUpdateResponseSchema },
        errorFactory: Deals.BulkUpdateDealOwnersError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Deal
   *
   * @remarks
   * Create a new deal
   *
   * @returns 201
   *
   * @throws {@link Deals.CreateADealNewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createADealNew(
    request: Deals.CreateADealNewRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.CreateADealNewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/deals"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => dealsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.CreateADealNewError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Deal Note
   *
   * @remarks
   * Create a new note for a deal
   *
   * @returns 201
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createADealNote(
    request: Deals.CreateADealNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<DealsNotesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/deals/{id}/notes"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealsNotesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealsNotesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Deal Role
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateADealRoleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createADealRole(
    request: Deals.CreateADealRoleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealRolesResponseCreateADealRole, Deals.CreateADealRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealRoles"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => dealRolesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: dealRolesResponseCreateADealRoleSchema },
        errorFactory: Deals.CreateADealRoleError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Stage
   *
   * @remarks
   * Create a new stage for a pipeline
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateADealStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createADealStage(
    request: Deals.CreateADealStageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealStagesResponse, Deals.CreateADealStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealStages"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "reorder", value: request.reorder, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealStagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealStagesResponseSchema },
        errorFactory: Deals.CreateADealStageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Task Type
   *
   * @remarks
   * Create a new task type
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateADealTaskTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createADealTaskType(
    request: Deals.CreateADealTaskTypeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealTasktypesResponse, Deals.CreateADealTaskTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealTasktypes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealTasktypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealTasktypesResponseSchema },
        errorFactory: Deals.CreateADealTaskTypeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Pipeline
   *
   * @remarks
   * Create a new pipeline
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateAPipelineError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAPipeline(
    request: Deals.CreateAPipelineRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealGroupsResponse, Deals.CreateAPipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealGroups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealGroupsResponseSchema },
        errorFactory: Deals.CreateAPipelineError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Meta
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateCustomDealFieldMetaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomDealFieldMeta(
    request: Deals.CreateCustomDealFieldMetaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldMetaResponse, Deals.CreateCustomDealFieldMetaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealCustomFieldMeta"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldMetaRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldMetaResponseSchema },
        errorFactory: Deals.CreateCustomDealFieldMetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Deals.CreateCustomDealFieldValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomDealFieldValue(
    request: Deals.CreateCustomDealFieldValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataResponse, Deals.CreateCustomDealFieldValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealCustomFieldData"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataResponseSchema },
        errorFactory: Deals.CreateCustomDealFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Task
   *
   * @remarks
   * Create a new task
   *
   * @returns 201
   *
   * @throws {@link Deals.CreateTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTask(
    request: Deals.CreateTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.CreateTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dealTasks"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => dealTasksRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.CreateTaskError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Deals.DeleteACustomDealFieldDataError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteACustomDealFieldData(
    request: Deals.DeleteACustomDealFieldDataRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DealCustomFieldDataResponseDeleteACustomDealFieldData,
    Deals.DeleteACustomDealFieldDataError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataResponseDeleteACustomDealFieldDataSchema },
        errorFactory: Deals.DeleteACustomDealFieldDataError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Deals.DeleteACustomDealFieldMetaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteACustomDealFieldMeta(
    request: Deals.DeleteACustomDealFieldMetaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DealCustomFieldMetaResponseDeleteACustomDealFieldMeta,
    Deals.DeleteACustomDealFieldMetaError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldMetaResponseDeleteACustomDealFieldMetaSchema },
        errorFactory: Deals.DeleteACustomDealFieldMetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Deal
   *
   * @remarks
   * Delete an existing deal
   *
   * @returns 200
   *
   * @throws {@link Deals.DeleteADealError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteADeal(
    request: Deals.DeleteADealRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.DeleteADealError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/deals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.DeleteADealError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Deal Role
   *
   * @returns 200
   *
   * @throws {@link Deals.DeleteADealRoleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteADealRole(
    request: Deals.DeleteADealRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Deals.DeleteADealRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealRoles/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Deals.DeleteADealRoleError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Stage
   *
   * @remarks
   * Delete an existing stage
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteADealStage(
    request: Deals.DeleteADealStageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealStages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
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
   * ActiveCampaign Delete a Task Type
   *
   * @remarks
   * Delete an existing task type
   *
   * @throws {@link Deals.DeleteADealTaskTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteADealTaskType(
    request: Deals.DeleteADealTaskTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Deals.DeleteADealTaskTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealTasktypes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Deals.DeleteADealTaskTypeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Pipeline
   *
   * @remarks
   * Delete an existing pipeline
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAPipeline(
    request: Deals.DeleteAPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealGroups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Task
   *
   * @remarks
   * Delete an existing task
   *
   * @returns 200
   *
   * @throws {@link Deals.DeleteTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTask(
    request: Deals.DeleteTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Deals.DeleteTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dealTasks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Deals.DeleteTaskError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Task
   *
   * @remarks
   * Retrieve an existing task
   *
   * @returns 201
   *
   * @throws {@link Deals.GetTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTask(
    request: Deals.GetTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DealTasksResponseGetTask, Deals.GetTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealTasks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealTasksResponseGetTaskSchema },
        errorFactory: Deals.GetTaskError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Custom Field Values
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllCustomFielddataFieldValues(
    request: Deals.ListAllCustomFielddataFieldValuesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataResponseListAllCustomFielddataFieldValues, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealCustomFieldData"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "filters[dealId]", value: request.filtersDealId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataResponseListAllCustomFielddataFieldValuesSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Deal Activities
   *
   * @remarks
   * View a recent activity for Deals. A specific deal's activity can also be viewed using
   * /api/3/deals/[dealID]/dealActivities.
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllDealActivitiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDealActivities(
    request: Deals.ListAllDealActivitiesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.ListAllDealActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealActivities"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "exclude", value: request.exclude, schema: s.optional(s.string()) },
          { name: "deal", value: request.deal, schema: s.optional(s.string()) },
          { name: "filters[data_type]", value: request.filtersDataType, schema: s.optional(s.string()) },
          { name: "filters[data_id]", value: request.filtersDataId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.ListAllDealActivitiesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Deal Roles
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllDealRolesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDealRoles(
    request: Deals.ListAllDealRolesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealRolesResponse, Deals.ListAllDealRolesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealRoles"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "search", value: request.search, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealRolesResponseSchema },
        errorFactory: Deals.ListAllDealRolesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Stages
   *
   * @remarks
   * Retrieve all existing stages
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllDealStagesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDealStages(
    request: Deals.ListAllDealStagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealStagesResponseListAllDealStages, Deals.ListAllDealStagesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealStages"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[title]", value: request.filtersTitle, schema: s.optional(s.string()) },
          { name: "filters[d_groupid]", value: request.filtersDGroupid, schema: s.optional(s.string()) },
          { name: "orders[title]", value: request.ordersTitle, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealStagesResponseListAllDealStagesSchema },
        errorFactory: Deals.ListAllDealStagesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Task Types
   *
   * @remarks
   * Retrieve all existing task types
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllDealTaskTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDealTaskTypes(
    options?: RequestOptions,
  ): ApiPromise<DealTasktypesResponseListAllDealTaskTypes, Deals.ListAllDealTaskTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealTasktypes"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealTasktypesResponseListAllDealTaskTypesSchema },
        errorFactory: Deals.ListAllDealTaskTypesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Deals
   *
   * @remarks
   * Retrieve all existing deals
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllDealsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDeals(
    request: Deals.ListAllDealsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealsResponse, Deals.ListAllDealsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/deals"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[search]", value: request.filtersSearch, schema: s.optional(s.string()) },
          {
            name: "filters[search_field]",
            value: request.filtersSearchField,
            schema: s.optional(s.string()),
          },
          { name: "filters[title]", value: request.filtersTitle, schema: s.optional(s.string()) },
          { name: "filters[stage]", value: request.filtersStage, schema: s.optional(s.int()) },
          { name: "filters[group]", value: request.filtersGroup, schema: s.optional(s.int()) },
          { name: "filters[status]", value: request.filtersStatus, schema: s.optional(s.int()) },
          { name: "filters[owner]", value: request.filtersOwner, schema: s.optional(s.int()) },
          {
            name: "filters[nextdate_range]",
            value: request.filtersNextdateRange,
            schema: s.optional(s.string()),
          },
          { name: "filters[tag]", value: request.filtersTag, schema: s.optional(s.string()) },
          { name: "filters[tasktype]", value: request.filtersTasktype, schema: s.optional(s.string()) },
          {
            name: "filters[created_before]",
            value: request.filtersCreatedBefore,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[created_after]",
            value: request.filtersCreatedAfter,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[updated_before]",
            value: request.filtersUpdatedBefore,
            schema: s.optional(s.dateOnly()),
          },
          {
            name: "filters[updated_after]",
            value: request.filtersUpdatedAfter,
            schema: s.optional(s.dateOnly()),
          },
          { name: "filters[organization]", value: request.filtersOrganization, schema: s.optional(s.int()) },
          { name: "filters[minimum_value]", value: request.filtersMinimumValue, schema: s.optional(s.int()) },
          { name: "filters[maximum_value]", value: request.filtersMaximumValue, schema: s.optional(s.int()) },
          {
            name: "filters[score_greater_than]",
            value: request.filtersScoreGreaterThan,
            schema: s.optional(s.string()),
          },
          {
            name: "filters[score_less_than]",
            value: request.filtersScoreLessThan,
            schema: s.optional(s.string()),
          },
          { name: "filters[score]", value: request.filtersScore, schema: s.optional(s.string()) },
          { name: "orders[title]", value: request.ordersTitle, schema: s.defaulted(s.string(), "ASC") },
          { name: "orders[value]", value: request.ordersValue, schema: s.defaulted(s.string(), "ASC") },
          { name: "orders[cdate]", value: request.ordersCdate, schema: s.defaulted(s.string(), "ASC") },
          {
            name: "orders[contact_name]",
            value: request.ordersContactName,
            schema: s.defaulted(s.string(), "ASC"),
          },
          {
            name: "orders[contact_orgname]",
            value: request.ordersContactOrgname,
            schema: s.defaulted(s.string(), "ASC"),
          },
          {
            name: "orders[next-action]",
            value: request.ordersNextAction,
            schema: s.defaulted(s.string(), "ASC"),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealsResponseSchema },
        errorFactory: Deals.ListAllDealsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Pipelines
   *
   * @remarks
   * Retrieve all existing pipelines
   *
   * @returns 200
   *
   * @throws {@link Deals.ListAllPipelinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllPipelines(
    request: Deals.ListAllPipelinesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealGroupsResponseListAllPipelines, Deals.ListAllPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealGroups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[title]", value: request.filtersTitle, schema: s.optional(s.string()) },
          { name: "filters[have_stages]", value: request.filtersHaveStages, schema: s.optional(s.int()) },
          { name: "orders[title]", value: request.ordersTitle, schema: s.defaulted(s.string(), "ASC") },
          { name: "orders[popular]", value: request.ordersPopular, schema: s.defaulted(s.string(), "ASC") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealGroupsResponseListAllPipelinesSchema },
        errorFactory: Deals.ListAllPipelinesError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Tasks
   *
   * @remarks
   * Retrieve a list of existing tasks
   *
   * @returns 201
   *
   * @throws {@link Deals.ListAllTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllTasks(
    request: Deals.ListAllTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealTasksResponse, Deals.ListAllTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealTasks"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "filters[title]", value: request.filtersTitle, schema: s.optional(s.string()) },
          { name: "filters[reltype]", value: request.filtersReltype, schema: s.optional(s.string()) },
          { name: "filters[relid]", value: request.filtersRelid, schema: s.optional(s.int()) },
          { name: "filters[status]", value: request.filtersStatus, schema: s.optional(s.int()) },
          { name: "filters[note]", value: request.filtersNote, schema: s.optional(s.string()) },
          { name: "filters[duedate]", value: request.filtersDuedate, schema: s.optional(s.dateOnly()) },
          { name: "filters[d_tasktypeid]", value: request.filtersDTasktypeid, schema: s.optional(s.int()) },
          { name: "filters[userid]", value: request.filtersUserid, schema: s.optional(s.int()) },
          { name: "filters[due_after]", value: request.filtersDueAfter, schema: s.optional(s.string()) },
          { name: "Fitlers[due_before]", value: request.fitlersDueBefore, schema: s.optional(s.string()) },
          {
            name: "filters[duedate_range]",
            value: request.filtersDuedateRange,
            schema: s.optional(s.string()),
          },
          {
            name: "filters[assignee_userid]",
            value: request.filtersAssigneeUserid,
            schema: s.optional(s.int()),
          },
          { name: "filters[outcome_id]", value: request.filtersOutcomeId, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealTasksResponseSchema },
        errorFactory: Deals.ListAllTasksError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Move Tasks to Another Task Type
   *
   * @remarks
   * Move tasks to a different task type
   *
   * @returns 200
   *
   * @throws {@link Deals.MoveDealTasksToAnotherDealTaskTypeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveDealTasksToAnotherDealTaskType(
    request: Deals.MoveDealTasksToAnotherDealTaskTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DealTasktypesDealTasksResponse, Deals.MoveDealTasksToAnotherDealTaskTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealTasktypes/{id}/dealTasks"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealTasktypesDealTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealTasktypesDealTasksResponseSchema },
        errorFactory: Deals.MoveDealTasksToAnotherDealTaskTypeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Move Deals to Another Stage
   *
   * @remarks
   * Move all deals in one stage to another stage
   *
   * @returns 200
   *
   * @throws {@link Deals.MoveDealsToAnotherDealStageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveDealsToAnotherDealStage(
    request: Deals.MoveDealsToAnotherDealStageRequest,
    options?: RequestOptions,
  ): ApiPromise<DealStagesDealsResponse, Deals.MoveDealsToAnotherDealStageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealStages/{id}/deals"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealStagesDealsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealStagesDealsResponseSchema },
        errorFactory: Deals.MoveDealsToAnotherDealStageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveACustomDealFieldMetaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACustomDealFieldMeta(
    request: Deals.RetrieveACustomDealFieldMetaRequest,
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldMetaResponse, Deals.RetrieveACustomDealFieldMetaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldMetaResponseSchema },
        errorFactory: Deals.RetrieveACustomDealFieldMetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveACustomDealFieldValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveACustomDealFieldValue(
    request: Deals.RetrieveACustomDealFieldValueRequest,
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataResponse, Deals.RetrieveACustomDealFieldValueError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataResponseSchema },
        errorFactory: Deals.RetrieveACustomDealFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Deal
   *
   * @remarks
   * Retrieve an existing deal
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveADeal(
    request: Deals.RetrieveADealRequest,
    options?: RequestOptions,
  ): ApiPromise<DealsResponseRetrieveADeal, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/deals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealsResponseRetrieveADealSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Stage
   *
   * @remarks
   * Retrieve an existing stage
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveADealStageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveADealStage(
    request: Deals.RetrieveADealStageRequest,
    options?: RequestOptions,
  ): ApiPromise<DealStagesResponseRetrieveADealStage, Deals.RetrieveADealStageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealStages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealStagesResponseRetrieveADealStageSchema },
        errorFactory: Deals.RetrieveADealStageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Task Type
   *
   * @remarks
   * Retrieve an existing task type
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveADealTaskTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveADealTaskType(
    request: Deals.RetrieveADealTaskTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DealTasktypesResponse, Deals.RetrieveADealTaskTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealTasktypes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealTasktypesResponseSchema },
        errorFactory: Deals.RetrieveADealTaskTypeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Pipeline
   *
   * @remarks
   * Retrieve an existing pipeline
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveAPipelineError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAPipeline(
    request: Deals.RetrieveAPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<DealGroupsResponseRetrieveAPipeline, Deals.RetrieveAPipelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealGroups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealGroupsResponseRetrieveAPipelineSchema },
        errorFactory: Deals.RetrieveAPipelineError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Custom Fields
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAllCustomDealFieldMeta(
    request: Deals.RetrieveAllCustomDealFieldMetaRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealCustomFieldMeta"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve Inaccessible Pipelines by User
   *
   * @remarks
   * Retrieve pipelines that given user doesn't have access to
   *
   * @returns 200
   *
   * @throws {@link Deals.RetrieveInaccessiblePipelinesByUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveInaccessiblePipelinesByUser(
    request: Deals.RetrieveInaccessiblePipelinesByUserRequest,
    options?: RequestOptions,
  ): ApiPromise<DealGroupGetInaccessibleDealGroupsResponse, Deals.RetrieveInaccessiblePipelinesByUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dealGroup/get_inaccessible_deal_groups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          { name: "dealIds[]", value: request.dealIds, schema: s.array(s.int()) },
          { name: "userId", value: request.userId, schema: s.int() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dealGroupGetInaccessibleDealGroupsResponseSchema },
        errorFactory: Deals.RetrieveInaccessiblePipelinesByUserError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateACustomDealFieldMetaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACustomDealFieldMeta(
    request: Deals.UpdateACustomDealFieldMetaRequest,
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldMetaResponse, Deals.UpdateACustomDealFieldMetaError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealCustomFieldMeta/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldMetaRequestUpdateACustomDealFieldMetaSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldMetaResponseSchema },
        errorFactory: Deals.UpdateACustomDealFieldMetaError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Custom Field Value
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateACustomDealFieldValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateACustomDealFieldValue(
    request: Deals.UpdateACustomDealFieldValueRequest,
    options?: RequestOptions,
  ): ApiPromise<DealCustomFieldDataResponse, Deals.UpdateACustomDealFieldValueError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealCustomFieldData/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealCustomFieldDataRequestUpdateACustomDealFieldValueSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealCustomFieldDataResponseSchema },
        errorFactory: Deals.UpdateACustomDealFieldValueError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Deal
   *
   * @remarks
   * Update an existing deal
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateADealNewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateADealNew(
    request: Deals.UpdateADealNewRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.UpdateADealNewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/deals/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealsRequestUpdateADealNewSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.UpdateADealNewError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Deal Note
   *
   * @remarks
   * Update an existing note for a deal
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateADealNote(
    request: Deals.UpdateADealNoteRequest,
    options?: RequestOptions,
  ): ApiPromise<DealsNotesResponseUpdateADealNote, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/deals/{id}/notes/{noteId}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "noteId", value: request.noteId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealsNotesRequestUpdateADealNoteSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealsNotesResponseUpdateADealNoteSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Stage
   *
   * @remarks
   * Update an existing stage
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateADealStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateADealStage(
    request: Deals.UpdateADealStageRequest,
    options?: RequestOptions,
  ): ApiPromise<DealStagesResponse, Deals.UpdateADealStageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealStages/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [{ name: "reorder", value: request.reorder, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealStagesRequestUpdateADealStageSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealStagesResponseSchema },
        errorFactory: Deals.UpdateADealStageError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Task Type
   *
   * @remarks
   * Update an existing task type
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateADealTaskTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateADealTaskType(
    request: Deals.UpdateADealTaskTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DealTasktypesResponse, Deals.UpdateADealTaskTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealTasktypes/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealTasktypesRequestUpdateADealTaskTypeSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealTasktypesResponseSchema },
        errorFactory: Deals.UpdateADealTaskTypeError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Pipeline
   *
   * @remarks
   * Update an existing pipeline
   *
   * @returns 200
   *
   * @throws {@link Deals.UpdateAPipelineError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAPipeline(
    request: Deals.UpdateAPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<DealGroupsResponseUpdateAPipeline, Deals.UpdateAPipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealGroups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealGroupsRequestUpdateAPipelineSchema)),
        },
      },
      {
        success: { kind: "json", schema: dealGroupsResponseUpdateAPipelineSchema },
        errorFactory: Deals.UpdateAPipelineError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Task
   *
   * @remarks
   * Update an existing task
   *
   * @returns 201
   *
   * @throws {@link Deals.UpdateTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTask(
    request: Deals.UpdateTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Deals.UpdateTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dealTasks/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dealTasksRequestUpdateTaskSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Deals.UpdateTaskError,
      },
      options,
    );
  }
}

export namespace Deals {
  export type BulkCreateACustomDealFieldValueRequest = {
    body?: DealCustomFieldDataBulkCreateRequest;
  };

  export type BulkUpdateACustomFieldValueRequest = {
    body?: DealCustomFieldDataBulkUpdateRequest;
  };

  export type BulkUpdateDealOwnersRequest = {
    body?: DealsBulkUpdateRequest;
  };

  export class BulkUpdateDealOwnersError extends ApiError {
    declare readonly payload:
      | Declared<"dealsBulkUpdate422ErrorBulkUpdateDealOwners", DealsBulkUpdate422ErrorBulkUpdateDealOwners>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkUpdateDealOwnersError> = [
      {
        on: 422,
        kind: "dealsBulkUpdate422ErrorBulkUpdateDealOwners",
        decode: { kind: "json", schema: dealsBulkUpdate422ErrorBulkUpdateDealOwnersSchema },
      },
    ];
  }

  export type CreateADealNewRequest = {
    body?: DealsRequest;
  };

  export class CreateADealNewError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateADealNewError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateADealNoteRequest = {
    /** The Deal's id to assign new note to */
    id: string;
    body?: DealsNotesRequest;
  };

  export type CreateADealRoleRequest = {
    body?: DealRolesRequest;
  };

  export class CreateADealRoleError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateADealRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateADealStageRequest = {
    /**
     * Whether to reorder stages within the pipeline after creating a new deal stage. Can be one of
     * `0` and `1`. If set to `1`, new order values will be assigned to all stages within the same
     * pipeline. If deal stages with the same order exists, the stage with the highest `id` will be
     * assigned with the lowest `order`
     */
    reorder?: number;
    body?: DealStagesRequest;
  };

  export class CreateADealStageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateADealStageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateADealTaskTypeRequest = {
    body?: DealTasktypesRequest;
  };

  export class CreateADealTaskTypeError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateADealTaskTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateAPipelineRequest = {
    body?: DealGroupsRequest;
  };

  export class CreateAPipelineError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAPipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateCustomDealFieldMetaRequest = {
    body?: DealCustomFieldMetaRequest;
  };

  export class CreateCustomDealFieldMetaError extends ApiError {
    declare readonly payload: Declared<"error422", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomDealFieldMetaError> = [
      { on: 422, kind: "error422", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateCustomDealFieldValueRequest = {
    body?: DealCustomFieldDataRequest;
  };

  export class CreateCustomDealFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<
          "dealCustomFieldDataResponseCreateCustomDealFieldValueOneOf",
          DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomDealFieldValueError> = [
      {
        on: 422,
        kind: "dealCustomFieldDataResponseCreateCustomDealFieldValueOneOf",
        decode: { kind: "json", schema: dealCustomFieldDataResponseCreateCustomDealFieldValueOneOfSchema },
      },
    ];
  }

  export type CreateTaskRequest = {
    body?: DealTasksRequest;
  };

  export class CreateTaskError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteACustomDealFieldDataRequest = {
    /** ID of the dealCustomFieldData to retrieve */
    id: number;
  };

  export class DeleteACustomDealFieldDataError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldData404ErrorModel", DealCustomFieldData404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteACustomDealFieldDataError> = [
      {
        on: 404,
        kind: "dealCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldData404ErrorModelSchema },
      },
    ];
  }

  export type DeleteACustomDealFieldMetaRequest = {
    /** ID of the field to delete */
    id: number;
  };

  export class DeleteACustomDealFieldMetaError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldMeta404ErrorModel", DealCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteACustomDealFieldMetaError> = [
      {
        on: 404,
        kind: "dealCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type DeleteADealRequest = {
    /** The Deal's id */
    id: number;
  };

  export class DeleteADealError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteADealError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteADealRoleRequest = {
    /** Deal role's id */
    id: string;
  };

  export class DeleteADealRoleError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteADealRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteADealStageRequest = {
    /** Deal stage's id */
    id: number;
  };

  export type DeleteADealTaskTypeRequest = {
    /** Deal task type's id */
    id: number;
  };

  export class DeleteADealTaskTypeError extends ApiError {
    declare readonly payload: Declared<"error403", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteADealTaskTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteAPipelineRequest = {
    /** Pipeline's id */
    id: number;
  };

  export type DeleteTaskRequest = {
    /** The task id */
    id: number;
  };

  export class DeleteTaskError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetTaskRequest = {
    /** The ID of the task */
    id: number;
  };

  export class GetTaskError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllCustomFielddataFieldValuesRequest = {
    /** Filter results by a specific deal (note that Id uses a capital I) */
    filtersDealId?: string;
  };

  export type ListAllDealActivitiesRequest = {
    /** Include this param to exclude "email", "connection_email", and "LinkData" activity types */
    exclude?: string;
    /** Filter by deal ID */
    deal?: string;
    /**
     * Enter any dataType (see Response Details) to filter by that type. Examples: "userid" or task"
     * or "note"
     */
    filtersDataType?: string;
    /**
     * Enter any dataId (see Response details) to filter by related object. Example "291" for a note
     * with ID 291
     */
    filtersDataId?: string;
  };

  export class ListAllDealActivitiesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDealActivitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllDealRolesRequest = {
    /** (optional string used to search for matching titles) */
    search?: string;
  };

  export class ListAllDealRolesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDealRolesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllDealStagesRequest = {
    /**
     * Filter by deal stages' titles. Any stages whose titles partial-match the filter value are
     * returned
     */
    filtersTitle?: string;
    /** Filter by pipeline's id */
    filtersDGroupid?: string;
    /** Order by deal stage's title */
    ordersTitle?: string;
  };

  export class ListAllDealStagesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDealStagesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class ListAllDealTaskTypesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDealTaskTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllDealsRequest = {
    /** Search text to use with `search_field` parameter. */
    filtersSearch?: string;
    /**
     * Field to search for. See [available
     * values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values).
     */
    filtersSearchField?: string;
    /** Filter by deal's title */
    filtersTitle?: string;
    /** Filter by deal's stage */
    filtersStage?: number;
    /** Filter by deal's pipeline */
    filtersGroup?: number;
    /**
     * Filter by deal's status. See [available
     * values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values)
     */
    filtersStatus?: number;
    /** Filter by deal's owner */
    filtersOwner?: number;
    /**
     * Filter by deal's tasks due dates. See [available
     * values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values)
     */
    filtersNextdateRange?: string;
    /**
     * Filter by tag names associated with deal's primary contact. See [available
     * values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values).
     */
    filtersTag?: string;
    /** Filter by deals that have tasks with given type */
    filtersTasktype?: string;
    /** Returns deals that are created less than given date */
    filtersCreatedBefore?: string;
    /** Returns deals that are created greater than or equal to given date */
    filtersCreatedAfter?: string;
    /** Returns deals that are updated less than given date */
    filtersUpdatedBefore?: string;
    /** Returns deals that are updated greater than or equal to given date */
    filtersUpdatedAfter?: string;
    /** Filter by deal's primary contact's organization's id */
    filtersOrganization?: number;
    /**
     * In USD with dollar portion. Returns deals whose values are greater than or equal to given
     * value
     */
    filtersMinimumValue?: number;
    /**
     * In USD with dollar portion. Returns deals whose values are less than or equal to given value
     */
    filtersMaximumValue?: number;
    /**
     * In a format of `<score_id>:<score_value>`. Returns deals whose score value is greater than
     * given value
     */
    filtersScoreGreaterThan?: string;
    /**
     * In a format of `<score_id>:<score_value>`. Returns deals whose score value is less than given
     * value
     */
    filtersScoreLessThan?: string;
    /**
     * In a format of `<score_id>:<score_value>`. Returns deals whose score value is equal to given
     * value
     */
    filtersScore?: string;
    /** Order by deal's title. @default "ASC" */
    ordersTitle?: string;
    /** Order by deal's value. @default "ASC" */
    ordersValue?: string;
    /** Order by deal's created date. @default "ASC" */
    ordersCdate?: string;
    /** Order by deal's primary contact's first name. @default "ASC" */
    ordersContactName?: string;
    /** Order by deal's primary contact's organization name. @default "ASC" */
    ordersContactOrgname?: string;
    /**
     * Order by deal's next task's due date first. Then append deals with no next task. Lastly
     * append deals with overdue tasks. If dates are the same, order by deal's id.
     *
     * @default "ASC"
     */
    ordersNextAction?: string;
  };

  export class ListAllDealsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDealsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllPipelinesRequest = {
    /**
     * Filter by pipeline's title. The filter matches any pipeline titles that contain the provided
     * title (i.e. "Contact" matches all of "In Contact", "To Contact", and "Contact Pipeline").
     */
    filtersTitle?: string;
    /**
     * Filter by whether pipelines have deal stages. Can be either `1` or `0`. If `1`, only
     * pipelines with at least one stage will be returned.
     */
    filtersHaveStages?: number;
    /** Order by Pipeline's title @default "ASC" */
    ordersTitle?: string;
    /**
     * Order by number of deals each pipeline has. If pipelines have same number of deals,
     * pipelines' created dates are used to determine the order.
     *
     * @default "ASC"
     */
    ordersPopular?: string;
  };

  export class ListAllPipelinesError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllPipelinesError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type ListAllTasksRequest = {
    /** The title to be assigned to the task */
    filtersTitle?: string;
    /** The name of the relating object (see relationships table) */
    filtersReltype?: string;
    /** The id of the relational object for this task */
    filtersRelid?: number;
    /** Task status means complete or incomplete. 1 is complete and 0 is incomplete. */
    filtersStatus?: number;
    /** The content describing the task */
    filtersNote?: string;
    /** Due date of the task */
    filtersDuedate?: string;
    /** The type of the task based on the available Task Types in the account */
    filtersDTasktypeid?: number;
    /** User ID this task belongs to */
    filtersUserid?: number;
    /** Filter deal tasks that are due after a specific date */
    filtersDueAfter?: string;
    /** Filter deal tasks that are due before a specific date */
    fitlersDueBefore?: string;
    /**
     * Filter deal tasks that are due between specific date range (YYYY-MM-DD+YYYY-MM-DD format) or
     * get categorized tasks (upcoming, scheduled, overdue values)
     */
    filtersDuedateRange?: string;
    /** The id of the user a task is assigned to */
    filtersAssigneeUserid?: number;
    /** The id of a task outcome that the task belongs to. */
    filtersOutcomeId?: number;
  };

  export class ListAllTasksError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<ListAllTasksError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type MoveDealTasksToAnotherDealTaskTypeRequest = {
    /** Deal task type's id */
    id: number;
    body?: DealTasktypesDealTasksRequest;
  };

  export class MoveDealTasksToAnotherDealTaskTypeError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<MoveDealTasksToAnotherDealTaskTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type MoveDealsToAnotherDealStageRequest = {
    /** Deal stage's id whose deals are to be moved to another deal stage */
    id: number;
    body?: DealStagesDealsRequest;
  };

  export class MoveDealsToAnotherDealStageError extends ApiError {
    declare readonly payload:
      | Declared<
          "dealStagesDeals422ErrorMoveDealsToAnotherDealStage",
          DealStagesDeals422ErrorMoveDealsToAnotherDealStage
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<MoveDealsToAnotherDealStageError> = [
      {
        on: 422,
        kind: "dealStagesDeals422ErrorMoveDealsToAnotherDealStage",
        decode: { kind: "json", schema: dealStagesDeals422ErrorMoveDealsToAnotherDealStageSchema },
      },
    ];
  }

  export type RetrieveACustomDealFieldMetaRequest = {
    /** ID of the field to retrieve */
    id: number;
  };

  export class RetrieveACustomDealFieldMetaError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldMeta404ErrorModel", DealCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveACustomDealFieldMetaError> = [
      {
        on: 404,
        kind: "dealCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveACustomDealFieldValueRequest = {
    /** ID of the dealCustomFieldData to retrieve */
    id: number;
  };

  export class RetrieveACustomDealFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldData404ErrorModel", DealCustomFieldData404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveACustomDealFieldValueError> = [
      {
        on: 404,
        kind: "dealCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldData404ErrorModelSchema },
      },
    ];
  }

  export type RetrieveADealRequest = {
    /** The Deal's id */
    id: number;
  };

  export type RetrieveADealStageRequest = {
    /** Deal stage's id */
    id: number;
  };

  export class RetrieveADealStageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveADealStageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveADealTaskTypeRequest = {
    /** Deal task type's id */
    id: number;
  };

  export class RetrieveADealTaskTypeError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveADealTaskTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAPipelineRequest = {
    /** Pipeline's id */
    id: string;
  };

  export class RetrieveAPipelineError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAPipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type RetrieveAllCustomDealFieldMetaRequest = {
    /** The number of fields returned per request. @default 100 */
    limit?: number;
  };

  export type RetrieveInaccessiblePipelinesByUserRequest = {
    /** Deal Ids */
    dealIds: number[];
    /** User's Id */
    userId: number;
  };

  export class RetrieveInaccessiblePipelinesByUserError extends ApiError {
    declare readonly payload:
      | Declared<
          "dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser",
          DealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveInaccessiblePipelinesByUserError> = [
      {
        on: 422,
        kind: "dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser",
        decode: {
          kind: "json",
          schema: dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUserSchema,
        },
      },
    ];
  }

  export type UpdateACustomDealFieldMetaRequest = {
    /** ID of the custom field to update */
    id: number;
    body?: DealCustomFieldMetaRequestUpdateACustomDealFieldMeta;
  };

  export class UpdateACustomDealFieldMetaError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldMeta404ErrorModel", DealCustomFieldMeta404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateACustomDealFieldMetaError> = [
      {
        on: 404,
        kind: "dealCustomFieldMeta404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldMeta404ErrorModelSchema },
      },
    ];
  }

  export type UpdateACustomDealFieldValueRequest = {
    /** ID of the custom fields value to update */
    id: number;
    body?: DealCustomFieldDataRequestUpdateACustomDealFieldValue;
  };

  export class UpdateACustomDealFieldValueError extends ApiError {
    declare readonly payload:
      | Declared<"dealCustomFieldData404ErrorModel", DealCustomFieldData404ErrorModel>
      | Declared<
          "dealCustomFieldData422ErrorUpdateACustomDealFieldValue",
          DealCustomFieldData422ErrorUpdateACustomDealFieldValue
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateACustomDealFieldValueError> = [
      {
        on: 404,
        kind: "dealCustomFieldData404ErrorModel",
        decode: { kind: "json", schema: dealCustomFieldData404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "dealCustomFieldData422ErrorUpdateACustomDealFieldValue",
        decode: { kind: "json", schema: dealCustomFieldData422ErrorUpdateACustomDealFieldValueSchema },
      },
    ];
  }

  export type UpdateADealNewRequest = {
    /** The Deal's id */
    id: number;
    body?: DealsRequestUpdateADealNew;
  };

  export class UpdateADealNewError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateADealNewError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateADealNoteRequest = {
    /** Deal's id to assign new note to */
    id: string;
    /** Deal note's id to update */
    noteId: string;
    body?: DealsNotesRequestUpdateADealNote;
  };

  export type UpdateADealStageRequest = {
    /** Deal stage's id */
    id: number;
    /**
     * Whether to reorder stages within the pipeline after creating a new deal stage. Can be one of
     * `0` and `1`. If set to `1`, new order values will be assigned to all stages within the same
     * pipeline. If deal stages with the same order exists, the stage with the highest `id` will be
     * assigned with the lowest `order`
     */
    reorder?: number;
    body?: DealStagesRequestUpdateADealStage;
  };

  export class UpdateADealStageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateADealStageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateADealTaskTypeRequest = {
    /** Deal task type's id */
    id: number;
    body?: DealTasktypesRequestUpdateADealTaskType;
  };

  export class UpdateADealTaskTypeError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateADealTaskTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateAPipelineRequest = {
    /** Pipeline's id */
    id: number;
    body?: DealGroupsRequestUpdateAPipeline;
  };

  export class UpdateAPipelineError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAPipelineError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateTaskRequest = {
    /** The ID of the task */
    id: number;
    body?: DealTasksRequestUpdateTask;
  };

  export class UpdateTaskError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
