import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whatsAppMessageInternalSchema,
  whatsAppMessageSchema,
  type WhatsAppMessage,
} from "./whats-app-message.js";

export type FlowExecutionStepWhatsAppMessage = {
  message: WhatsAppMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionStepWhatsAppMessageProperties: s.Shape<FlowExecutionStepWhatsAppMessage> = {
  message: whatsAppMessageInternalSchema,
};

export const flowExecutionStepWhatsAppMessageInternalSchema: Schema<FlowExecutionStepWhatsAppMessage> =
  s.object<FlowExecutionStepWhatsAppMessage>(flowExecutionStepWhatsAppMessageProperties, {
    additionalProperties: s.json(),
  });

export const flowExecutionStepWhatsAppMessageSchema: Schema<FlowExecutionStepWhatsAppMessage> = s.lazySchema(
  () =>
    s.object<FlowExecutionStepWhatsAppMessage>(
      {
        ...flowExecutionStepWhatsAppMessageProperties,
        message: whatsAppMessageSchema,
      },
      { additionalProperties: s.json() },
    ),
);
