import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTagWhatsAppFlowsApi = {
  id: number;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contactTagWhatsAppFlowsApiProperties: s.Shape<ContactTagWhatsAppFlowsApi> = {
  id: s.int(),
  name: s.string(),
};

export const contactTagWhatsAppFlowsApiInternalSchema: Schema<ContactTagWhatsAppFlowsApi> =
  s.object<ContactTagWhatsAppFlowsApi>(contactTagWhatsAppFlowsApiProperties, {
    additionalProperties: s.json(),
  });

export const contactTagWhatsAppFlowsApiSchema: Schema<ContactTagWhatsAppFlowsApi> = s.lazySchema(() =>
  s.object<ContactTagWhatsAppFlowsApi>(
    {
      ...contactTagWhatsAppFlowsApiProperties,
      name: s.string().check(s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
