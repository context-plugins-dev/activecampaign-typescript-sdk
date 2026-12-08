import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  groupDefinitionsRequestSchema,
  type GroupDefinitionsRequest,
} from "../models/group-definitions-request.js";
import {
  groupDefinitionsResponseSchema,
  type GroupDefinitionsResponse,
} from "../models/group-definitions-response.js";
import { groupLimitsResponseSchema, type GroupLimitsResponse } from "../models/group-limits-response.js";
import {
  groupMembersRequestUpdateCustomFieldFieldGroupSchema,
  type GroupMembersRequestUpdateCustomFieldFieldGroup,
} from "../models/group-members-request-update-custom-field-field-group.js";
import { groupMembersRequestSchema, type GroupMembersRequest } from "../models/group-members-request.js";
import {
  groupMembersResponseGetAllCustomFieldGroupsSchema,
  type GroupMembersResponseGetAllCustomFieldGroups,
} from "../models/group-members-response-get-all-custom-field-groups.js";
import {
  groupMembersResponseGetCustomFieldToFieldGroupSchema,
  type GroupMembersResponseGetCustomFieldToFieldGroup,
} from "../models/group-members-response-get-custom-field-to-field-group.js";
import { groupMembersResponseSchema, type GroupMembersResponse } from "../models/group-members-response.js";
import {
  groupMembers403ErrorModelSchema,
  type GroupMembers403ErrorModel,
} from "../models/group-members403-error-model.js";
import {
  groupMembers404ErrorModelSchema,
  type GroupMembers404ErrorModel,
} from "../models/group-members404-error-model.js";
import {
  groupMembers404ErrorWithErrorsModelSchema,
  type GroupMembers404ErrorWithErrorsModel,
} from "../models/group-members404-error-with-errors-model.js";
import {
  groupMembers422ErrorModelSchema,
  type GroupMembers422ErrorModel,
} from "../models/group-members422-error-model.js";
import {
  groupsRequestUpdateAGroupSchema,
  type GroupsRequestUpdateAGroup,
} from "../models/groups-request-update-agroup.js";
import { groupsRequestSchema, type GroupsRequest } from "../models/groups-request.js";
import {
  groupsResponseListAllGroupsSchema,
  type GroupsResponseListAllGroups,
} from "../models/groups-response-list-all-groups.js";
import {
  groupsResponseRetrieveAGroupSchema,
  type GroupsResponseRetrieveAGroup,
} from "../models/groups-response-retrieve-agroup.js";
import { groupsResponseSchema, type GroupsResponse } from "../models/groups-response.js";
import { groups403ErrorModelSchema, type Groups403ErrorModel } from "../models/groups403-error-model.js";
import type { Servers } from "../servers.js";

export class Groups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ActiveCampaign Add Custom Field to Field Group
   *
   * @returns 200
   *
   * @throws {@link Groups.AddCustomFieldToFieldGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addCustomFieldToFieldGroup(
    request: Groups.AddCustomFieldToFieldGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GroupMembersResponse, Groups.AddCustomFieldToFieldGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/groupMembers"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: groupMembersResponseSchema },
        errorFactory: Groups.AddCustomFieldToFieldGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Custom Field Group
   *
   * @remarks
   * Create a Custom Field Group
   *
   * @returns 200
   *
   * @throws {@link Groups.CreateACustomFieldGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createACustomFieldGroup(
    request: Groups.CreateACustomFieldGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GroupDefinitionsResponse, Groups.CreateACustomFieldGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/groupDefinitions"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          {
            name: "groupDefinition.label",
            value: request.groupDefinitionLabel,
            schema: s.optional(s.string()),
          },
          {
            name: "groupDefinition.ordernum",
            value: request.groupDefinitionOrdernum,
            schema: s.optional(s.int()),
          },
          {
            name: "groupDefinition.groupType",
            value: request.groupDefinitionGroupType,
            schema: s.optional(s.int()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: groupDefinitionsResponseSchema },
        errorFactory: Groups.CreateACustomFieldGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Create a Group
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewGroup(
    request: Groups.CreateANewGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GroupsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/groups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => groupsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: groupsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete a Group
   *
   * @returns 200
   *
   * @throws {@link Groups.DeleteAGroup1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAGroup1(
    request: Groups.DeleteAGroup1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.DeleteAGroup1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/groups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.DeleteAGroup1Error,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Delete Custom Field Field Group
   *
   * @returns 200
   *
   * @throws {@link Groups.DeleteCustomFieldFieldGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomFieldFieldGroup(
    request: Groups.DeleteCustomFieldFieldGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.DeleteCustomFieldFieldGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/groupMembers/{groupID}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "groupID", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.DeleteCustomFieldFieldGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get All Custom Field Groups
   *
   * @returns 200
   *
   * @throws {@link Groups.GetAllCustomFieldGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllCustomFieldGroups(
    options?: RequestOptions,
  ): ApiPromise<GroupMembersResponseGetAllCustomFieldGroups, Groups.GetAllCustomFieldGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groupMembers"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupMembersResponseGetAllCustomFieldGroupsSchema },
        errorFactory: Groups.GetAllCustomFieldGroupsError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Get Custom Field Group by ID
   *
   * @returns 200
   *
   * @throws {@link Groups.GetCustomFieldToFieldGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomFieldToFieldGroup(
    request: Groups.GetCustomFieldToFieldGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupMembersResponseGetCustomFieldToFieldGroup, Groups.GetCustomFieldToFieldGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groupMembers/{groupID}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "groupID", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupMembersResponseGetCustomFieldToFieldGroupSchema },
        errorFactory: Groups.GetCustomFieldToFieldGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Group Limits
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllGroupLimits(options?: RequestOptions): ApiPromise<GroupLimitsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groupLimits"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupLimitsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign List All Groups
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllGroups(options?: RequestOptions): ApiPromise<GroupsResponseListAllGroups, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groups"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupsResponseListAllGroupsSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Retrieve a Group
   *
   * @returns 200
   *
   * @throws {@link Groups.RetrieveAGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAGroup(
    request: Groups.RetrieveAGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupsResponseRetrieveAGroup, Groups.RetrieveAGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/groups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupsResponseRetrieveAGroupSchema },
        errorFactory: Groups.RetrieveAGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update a Group
   *
   * @returns 200
   *
   * @throws {@link Groups.UpdateAGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAGroup(
    request: Groups.UpdateAGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupsResponse, Groups.UpdateAGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/groups/{id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsRequestUpdateAGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: groupsResponseSchema },
        errorFactory: Groups.UpdateAGroupError,
      },
      options,
    );
  }

  /**
   * ActiveCampaign Update Custom Field Field Group
   *
   * @returns 200
   *
   * @throws {@link Groups.UpdateCustomFieldFieldGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActivecampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCustomFieldFieldGroup(
    request: Groups.UpdateCustomFieldFieldGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupMembersResponse, Groups.UpdateCustomFieldFieldGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/groupMembers/{groupId}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembersRequestUpdateCustomFieldFieldGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: groupMembersResponseSchema },
        errorFactory: Groups.UpdateCustomFieldFieldGroupError,
      },
      options,
    );
  }
}

export namespace Groups {
  export type AddCustomFieldToFieldGroupRequest = {
    body?: GroupMembersRequest;
  };

  export class AddCustomFieldToFieldGroupError extends ApiError {
    declare readonly payload:
      | Declared<"groupMembers403ErrorModel", GroupMembers403ErrorModel>
      | Declared<"groupMembers404ErrorModel", GroupMembers404ErrorModel>
      | Declared<"groupMembers422ErrorModel", GroupMembers422ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddCustomFieldToFieldGroupError> = [
      {
        on: 403,
        kind: "groupMembers403ErrorModel",
        decode: { kind: "json", schema: groupMembers403ErrorModelSchema },
      },
      {
        on: 404,
        kind: "groupMembers404ErrorModel",
        decode: { kind: "json", schema: groupMembers404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "groupMembers422ErrorModel",
        decode: { kind: "json", schema: groupMembers422ErrorModelSchema },
      },
    ];
  }

  export type CreateACustomFieldGroupRequest = {
    /** Field Group Name */
    groupDefinitionLabel?: string;
    /** The order the custom field group will be shown */
    groupDefinitionOrdernum?: number;
    /** The group type (see note) */
    groupDefinitionGroupType?: number;
    body?: GroupDefinitionsRequest;
  };

  export class CreateACustomFieldGroupError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<CreateACustomFieldGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type CreateANewGroupRequest = {
    body?: GroupsRequest;
  };

  export type DeleteAGroup1Request = {
    /** ID of the group to be deleted */
    id: number;
  };

  export class DeleteAGroup1Error extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAGroup1Error> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteCustomFieldFieldGroupRequest = {
    /** Group ID */
    groupId: string;
    body?: unknown;
  };

  export class DeleteCustomFieldFieldGroupError extends ApiError {
    declare readonly payload:
      | Declared<"groupMembers404ErrorWithErrorsModel", GroupMembers404ErrorWithErrorsModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomFieldFieldGroupError> = [
      {
        on: 404,
        kind: "groupMembers404ErrorWithErrorsModel",
        decode: { kind: "json", schema: groupMembers404ErrorWithErrorsModelSchema },
      },
    ];
  }

  export class GetAllCustomFieldGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetAllCustomFieldGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetCustomFieldToFieldGroupRequest = {
    /** Group ID */
    groupId: string;
  };

  export class GetCustomFieldToFieldGroupError extends ApiError {
    declare readonly payload:
      | Declared<"groupMembers404ErrorWithErrorsModel", GroupMembers404ErrorWithErrorsModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomFieldToFieldGroupError> = [
      {
        on: 404,
        kind: "groupMembers404ErrorWithErrorsModel",
        decode: { kind: "json", schema: groupMembers404ErrorWithErrorsModelSchema },
      },
    ];
  }

  export type RetrieveAGroupRequest = {
    /** ID of the group to retrieve */
    id: string;
  };

  export class RetrieveAGroupError extends ApiError {
    declare readonly payload: Declared<"groups403ErrorModel", Groups403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAGroupError> = [
      { on: 403, kind: "groups403ErrorModel", decode: { kind: "json", schema: groups403ErrorModelSchema } },
    ];
  }

  export type UpdateAGroupRequest = {
    /** ID of the group to update */
    id: number;
    body?: GroupsRequestUpdateAGroup;
  };

  export class UpdateAGroupError extends ApiError {
    declare readonly payload: Declared<"groups403ErrorModel", Groups403ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAGroupError> = [
      { on: 403, kind: "groups403ErrorModel", decode: { kind: "json", schema: groups403ErrorModelSchema } },
    ];
  }

  export type UpdateCustomFieldFieldGroupRequest = {
    /** Field group ID (see notes) */
    groupId: string;
    body?: GroupMembersRequestUpdateCustomFieldFieldGroup;
  };

  export class UpdateCustomFieldFieldGroupError extends ApiError {
    declare readonly payload:
      | Declared<"groupMembers403ErrorModel", GroupMembers403ErrorModel>
      | Declared<"groupMembers404ErrorModel", GroupMembers404ErrorModel>
      | Declared<"groupMembers422ErrorModel", GroupMembers422ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomFieldFieldGroupError> = [
      {
        on: 403,
        kind: "groupMembers403ErrorModel",
        decode: { kind: "json", schema: groupMembers403ErrorModelSchema },
      },
      {
        on: 404,
        kind: "groupMembers404ErrorModel",
        decode: { kind: "json", schema: groupMembers404ErrorModelSchema },
      },
      {
        on: 422,
        kind: "groupMembers422ErrorModel",
        decode: { kind: "json", schema: groupMembers422ErrorModelSchema },
      },
    ];
  }
}
