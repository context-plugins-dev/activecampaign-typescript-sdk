import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopAccount = {
  id: number;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topAccountSchema: Schema<TopAccount> = s.object<TopAccount>(
  {
    id: s.int(),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
