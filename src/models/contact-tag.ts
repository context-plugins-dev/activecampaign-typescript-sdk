import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTag = {
  /** The id of the Contact @default 1 */
  contact?: number;
  /** The id of the tag @default 20 */
  tag?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTagSchema: Schema<ContactTag> = s.object<ContactTag>(
  {
    contact: s.defaulted(s.int(), 1),
    tag: s.defaulted(s.int(), 20),
  },
  { additionalProperties: s.json() },
);
