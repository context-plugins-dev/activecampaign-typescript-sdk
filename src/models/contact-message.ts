import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactMessage = {
  addresses?: string[];
  emails?: string[];
  ims?: string[];
  urls?: string[];
  name?: Record<string, string | null>;
  phones?: string[];
  org?: Record<string, string | null>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contactMessageProperties: s.Shape<ContactMessage> = {
  addresses: s.optional(s.array(s.string())),
  emails: s.optional(s.array(s.string())),
  ims: s.optional(s.array(s.string())),
  urls: s.optional(s.array(s.string())),
  name: s.optional(s.record(s.string(), s.nullable(s.string()))),
  phones: s.optional(s.array(s.string())),
  org: s.optional(s.record(s.string(), s.nullable(s.string()))),
};

export const contactMessageInternalSchema: Schema<ContactMessage> = s.object<ContactMessage>(
  contactMessageProperties,
  { additionalProperties: s.json() },
);

export const contactMessageSchema: Schema<ContactMessage> = s.lazySchema(() =>
  s.object<ContactMessage>(
    {
      ...contactMessageProperties,
      urls: s.optional(s.array(s.string().check(s.maxLength(255)))),
    },
    { additionalProperties: s.json() },
  ),
);
