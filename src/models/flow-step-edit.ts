import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { answerOptionsRenderEnumSchema, type AnswerOptionsRenderEnum } from "./answer-options-render-enum.js";
import {
  flowStepContactUpdateCustomPropertySchema,
  type FlowStepContactUpdateCustomProperty,
} from "./flow-step-contact-update-custom-property.js";
import { flowStepTimeWindowSchema, type FlowStepTimeWindow } from "./flow-step-time-window.js";
import { maxWaitTimeUnitEnumSchema, type MaxWaitTimeUnitEnum } from "./max-wait-time-unit-enum.js";
import { nextActionEnumSchema, type NextActionEnum } from "./next-action-enum.js";
import {
  stepConditionalConditionInternalSchema,
  stepConditionalConditionSchema,
  type StepConditionalCondition,
} from "./step-conditional-condition.js";
import {
  stepConditionalMultilpePathInternalSchema,
  stepConditionalMultilpePathSchema,
  type StepConditionalMultilpePath,
} from "./step-conditional-multilpe-path.js";
import { actionRequestMethodSchema, type ActionRequestMethod } from "./unions/action-request-method.js";
import {
  answerPhoneDefaultCountrySchema,
  type AnswerPhoneDefaultCountry,
} from "./unions/answer-phone-default-country.js";
import { answerTypeSchema, type AnswerType } from "./unions/answer-type.js";
import { bodyFileTypeSchema, type BodyFileType } from "./unions/body-file-type.js";
import { bodyTypeSchema, type BodyType } from "./unions/body-type.js";
import { timeWindowTypeSchema, type TimeWindowType } from "./unions/time-window-type.js";
import {
  uploadedAccountFileInternalSchema,
  uploadedAccountFileSchema,
  type UploadedAccountFile,
} from "./uploaded-account-file.js";

/** This class is not useful other than for the OpenAPI Schema. */
export type FlowStepEdit = {
  flowVersion: string;
  name: string;
  stepType: string;
  nextStepDefaultIdx?: number | null;
  id?: string;
  nextStepDefault?: string;
  nextStepAlternate?: string;
  answerFailedNextStep?: string | null;
  nextStepsForOptions: string[];
  answerType?: AnswerType;
  body?: string | null;
  bodyType?: BodyType;
  bodyFileUrl?: string | null;
  bodyFileType?: BodyFileType;
  bodyFile: UploadedAccountFile;
  answerValidationMessage?: string | null;
  answerInstructions?: string | null;
  answerOptions?: string[] | null;
  answerPhoneDefaultCountry?: AnswerPhoneDefaultCountry;
  nextStepAlternateIdx?: number | null;
  conditions: StepConditionalCondition[];
  delayType?: string | null;
  delayUntil?: Date | null;
  actionRequestMethod?: ActionRequestMethod;
  actionRequestUrl?: string | null;
  actionRequestHeaders?: Record<string, string | null> | null;
  actionRequestParams?: Record<string, string | null> | null;
  actionRequestBody?: string | null;
  actionTestResponseData?: string | null;
  answerAllowDecimals?: boolean;
  answerRangeMin?: string | null;
  answerRangeMax?: string | null;
  answerHasRange?: boolean;
  assignToUsers: number[];
  orderingIdx?: number;
  hasOptionsFromVariable?: boolean;
  optionFromVariableValue?: string | null;
  optionsFromVariable?: string | null;
  optionFromVariableTitle?: string | null;
  optionFromVariableDescription?: string | null;
  missingOptionsMessage?: string | null;
  /**
   * * `BUTTONS` - Buttons
   * * `LIST` - List
   * * `EMOJIS` - Emojis
   * * `NUMBERS` - Numbers
   */
  answerOptionsRender?: AnswerOptionsRenderEnum;
  answerOptionsRenderListButtonTitle?: string | null;
  answerOptionDescriptions?: (string | null)[] | null;
  nextStepsForOptionsIdx?: (number | null)[] | null;
  contactTags?: string[] | null;
  conversationTags?: string[] | null;
  appendTags?: boolean;
  maxWaitTimeAmount?: number;
  /**
   * * `SECOND` - Second
   * * `MINUTE` - Minute
   * * `HOUR` - Hour
   * * `DAY` - Day
   */
  maxWaitTimeUnit?: MaxWaitTimeUnitEnum;
  timeWindows: FlowStepTimeWindow[];
  hasMaxWaitTime?: boolean;
  setTimeWindow?: boolean;
  assignToTeams: number[];
  timeWindowType?: TimeWindowType;
  hasMaxAnswerAttempts?: boolean;
  maxAnswerAttempts?: number;
  answerFailedNextStepIdx?: number | null;
  whatsappTemplate: string;
  whatsappTemplateVariables: unknown;
  /** @default false */
  saveContactAnswer?: boolean;
  /** @default false */
  validateAnswerWithButtons?: boolean;
  contactCustomProperties?: FlowStepContactUpdateCustomProperty[];
  contactFirstName?: string;
  contactLastName?: string;
  contactEmail?: string;
  contactExternalUrl?: string;
  nextFlow?: string;
  paths?: StepConditionalMultilpePath[];
  firstname?: string;
  lastname?: string;
  email?: string;
  customProperties?: string[];
  /**
   * * `ANY_RESPONSE` - Any Response
   * * `BUTTON_RESPONSE` - Button Response
   * * `CONTINUE` - Continue
   */
  nextAction?: NextActionEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowStepEditProperties: s.Shape<FlowStepEdit> = {
  flowVersion: s.string(),
  name: s.string(),
  stepType: s.string(),
  nextStepDefaultIdx: s.optionalNullable(s.int()),
  id: s.optional(s.string()),
  nextStepDefault: s.optional(s.string()),
  nextStepAlternate: s.optional(s.string()),
  answerFailedNextStep: s.optionalNullable(s.string()),
  nextStepsForOptions: s.array(s.string()),
  answerType: s.optional(s.lazy(() => answerTypeSchema)),
  body: s.optionalNullable(s.string()),
  bodyType: s.optional(s.lazy(() => bodyTypeSchema)),
  bodyFileUrl: s.optionalNullable(s.string()),
  bodyFileType: s.optional(s.lazy(() => bodyFileTypeSchema)),
  bodyFile: uploadedAccountFileInternalSchema,
  answerValidationMessage: s.optionalNullable(s.string()),
  answerInstructions: s.optionalNullable(s.string()),
  answerOptions: s.optionalNullable(s.array(s.string())),
  answerPhoneDefaultCountry: s.optional(s.lazy(() => answerPhoneDefaultCountrySchema)),
  nextStepAlternateIdx: s.optionalNullable(s.int()),
  conditions: s.array(s.lazy(() => stepConditionalConditionInternalSchema)),
  delayType: s.optionalNullable(s.string()),
  delayUntil: s.optionalNullable(s.dateTime()),
  actionRequestMethod: s.optional(s.lazy(() => actionRequestMethodSchema)),
  actionRequestUrl: s.optionalNullable(s.string()),
  actionRequestHeaders: s.optionalNullable(s.record(s.string(), s.nullable(s.string()))),
  actionRequestParams: s.optionalNullable(s.record(s.string(), s.nullable(s.string()))),
  actionRequestBody: s.optionalNullable(s.string()),
  actionTestResponseData: s.optionalNullable(s.string()),
  answerAllowDecimals: s.optional(s.boolean()),
  answerRangeMin: s.optionalNullable(s.string()),
  answerRangeMax: s.optionalNullable(s.string()),
  answerHasRange: s.optional(s.boolean()),
  assignToUsers: s.array(s.int()),
  orderingIdx: s.optional(s.int()),
  hasOptionsFromVariable: s.optional(s.boolean()),
  optionFromVariableValue: s.optionalNullable(s.string()),
  optionsFromVariable: s.optionalNullable(s.string()),
  optionFromVariableTitle: s.optionalNullable(s.string()),
  optionFromVariableDescription: s.optionalNullable(s.string()),
  missingOptionsMessage: s.optionalNullable(s.string()),
  answerOptionsRender: s.optional(s.lazy(() => answerOptionsRenderEnumSchema)),
  answerOptionsRenderListButtonTitle: s.optionalNullable(s.string()),
  answerOptionDescriptions: s.optionalNullable(s.array(s.nullable(s.string()))),
  nextStepsForOptionsIdx: s.optionalNullable(s.array(s.nullable(s.int()))),
  contactTags: s.optionalNullable(s.array(s.string())),
  conversationTags: s.optionalNullable(s.array(s.string())),
  appendTags: s.optional(s.boolean()),
  maxWaitTimeAmount: s.optional(s.int()),
  maxWaitTimeUnit: s.optional(s.lazy(() => maxWaitTimeUnitEnumSchema)),
  timeWindows: s.array(s.lazy(() => flowStepTimeWindowSchema)),
  hasMaxWaitTime: s.optional(s.boolean()),
  setTimeWindow: s.optional(s.boolean()),
  assignToTeams: s.array(s.int()),
  timeWindowType: s.optional(s.lazy(() => timeWindowTypeSchema)),
  hasMaxAnswerAttempts: s.optional(s.boolean()),
  maxAnswerAttempts: s.optional(s.int()),
  answerFailedNextStepIdx: s.optionalNullable(s.int()),
  whatsappTemplate: s.string(),
  whatsappTemplateVariables: s.unknown(),
  saveContactAnswer: s.defaulted(s.boolean(), false),
  validateAnswerWithButtons: s.defaulted(s.boolean(), false),
  contactCustomProperties: s.optional(s.array(s.lazy(() => flowStepContactUpdateCustomPropertySchema))),
  contactFirstName: s.optional(s.string()),
  contactLastName: s.optional(s.string()),
  contactEmail: s.optional(s.string()),
  contactExternalUrl: s.optional(s.string()),
  nextFlow: s.optional(s.string()),
  paths: s.optional(s.array(s.lazy(() => stepConditionalMultilpePathInternalSchema))),
  firstname: s.optional(s.string()),
  lastname: s.optional(s.string()),
  email: s.optional(s.string()),
  customProperties: s.optional(s.array(s.string())),
  nextAction: s.optional(s.lazy(() => nextActionEnumSchema)),
  _keysMap: {
    flowVersion: "flow_version",
    stepType: "step_type",
    nextStepDefaultIdx: "next_step_default_idx",
    nextStepDefault: "next_step_default",
    nextStepAlternate: "next_step_alternate",
    answerFailedNextStep: "answer_failed_next_step",
    nextStepsForOptions: "next_steps_for_options",
    answerType: "answer_type",
    bodyType: "body_type",
    bodyFileUrl: "body_file_url",
    bodyFileType: "body_file_type",
    bodyFile: "body_file",
    answerValidationMessage: "answer_validation_message",
    answerInstructions: "answer_instructions",
    answerOptions: "answer_options",
    answerPhoneDefaultCountry: "answer_phone_default_country",
    nextStepAlternateIdx: "next_step_alternate_idx",
    delayType: "delay_type",
    delayUntil: "delay_until",
    actionRequestMethod: "action_request_method",
    actionRequestUrl: "action_request_url",
    actionRequestHeaders: "action_request_headers",
    actionRequestParams: "action_request_params",
    actionRequestBody: "action_request_body",
    actionTestResponseData: "action_test_response_data",
    answerAllowDecimals: "answer_allow_decimals",
    answerRangeMin: "answer_range_min",
    answerRangeMax: "answer_range_max",
    answerHasRange: "answer_has_range",
    assignToUsers: "assign_to_users",
    orderingIdx: "ordering_idx",
    hasOptionsFromVariable: "has_options_from_variable",
    optionFromVariableValue: "option_from_variable_value",
    optionsFromVariable: "options_from_variable",
    optionFromVariableTitle: "option_from_variable_title",
    optionFromVariableDescription: "option_from_variable_description",
    missingOptionsMessage: "missing_options_message",
    answerOptionsRender: "answer_options_render",
    answerOptionsRenderListButtonTitle: "answer_options_render_list_button_title",
    answerOptionDescriptions: "answer_option_descriptions",
    nextStepsForOptionsIdx: "next_steps_for_options_idx",
    contactTags: "contact_tags",
    conversationTags: "conversation_tags",
    appendTags: "append_tags",
    maxWaitTimeAmount: "max_wait_time_amount",
    maxWaitTimeUnit: "max_wait_time_unit",
    timeWindows: "time_windows",
    hasMaxWaitTime: "has_max_wait_time",
    setTimeWindow: "set_time_window",
    assignToTeams: "assign_to_teams",
    timeWindowType: "time_window_type",
    hasMaxAnswerAttempts: "has_max_answer_attempts",
    maxAnswerAttempts: "max_answer_attempts",
    answerFailedNextStepIdx: "answer_failed_next_step_idx",
    whatsappTemplate: "whatsapp_template",
    whatsappTemplateVariables: "whatsapp_template_variables",
    saveContactAnswer: "save_contact_answer",
    validateAnswerWithButtons: "validate_answer_with_buttons",
    contactCustomProperties: "contact_custom_properties",
    contactFirstName: "contact_first_name",
    contactLastName: "contact_last_name",
    contactEmail: "contact_email",
    contactExternalUrl: "contact_external_url",
    nextFlow: "next_flow",
    customProperties: "custom_properties",
    nextAction: "next_action",
  },
};

export const flowStepEditInternalSchema: Schema<FlowStepEdit> = s.object<FlowStepEdit>(
  flowStepEditProperties,
  { additionalProperties: s.json() },
);

export const flowStepEditSchema: Schema<FlowStepEdit> = s.lazySchema(() =>
  s.object<FlowStepEdit>(
    {
      ...flowStepEditProperties,
      name: s.string().check(s.maxLength(100)),
      stepType: s.string().check(s.maxLength(100)),
      nextStepDefaultIdx: s.optionalNullable(s.int().check(s.gte(0), s.lte(32767))),
      bodyFileUrl: s.optionalNullable(s.string().check(s.maxLength(2000), s.url())),
      bodyFile: uploadedAccountFileSchema,
      answerOptions: s.optionalNullable(s.array(s.string().check(s.maxLength(255)))),
      nextStepAlternateIdx: s.optionalNullable(s.int().check(s.gte(0), s.lte(32767))),
      conditions: s.array(s.lazy(() => stepConditionalConditionSchema)),
      delayType: s.optionalNullable(s.string().check(s.maxLength(20))),
      actionRequestUrl: s.optionalNullable(s.string().check(s.maxLength(2000), s.url())),
      answerRangeMin: s.optionalNullable(s.string().check(s.maxLength(50))),
      answerRangeMax: s.optionalNullable(s.string().check(s.maxLength(50))),
      orderingIdx: s.optional(s.int().check(s.gte(0), s.lte(32767))),
      answerOptionsRenderListButtonTitle: s.optionalNullable(s.string().check(s.maxLength(20))),
      nextStepsForOptionsIdx: s.optionalNullable(
        s.array(s.nullable(s.int().check(s.gte(-2147483648), s.lte(2147483647)))),
      ),
      contactTags: s.optionalNullable(s.array(s.string().check(s.maxLength(255)))),
      conversationTags: s.optionalNullable(s.array(s.string().check(s.maxLength(255)))),
      maxWaitTimeAmount: s.optional(s.int().check(s.gte(0), s.lte(32767))),
      maxAnswerAttempts: s.optional(s.int().check(s.gte(0), s.lte(32767))),
      answerFailedNextStepIdx: s.optionalNullable(s.int().check(s.gte(0), s.lte(32767))),
      paths: s.optional(s.array(s.lazy(() => stepConditionalMultilpePathSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
