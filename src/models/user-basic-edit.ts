import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserBasicEdit = {
  id: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userBasicEditSchema: Schema<UserBasicEdit> = s.object<UserBasicEdit>(
  {
    id: s.int(),
  },
  { additionalProperties: s.json() },
);
