import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaAcceptedSchema, type SchemaAccepted } from "./schema-accepted.js";

export type Accepted = {
  schema?: SchemaAccepted;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptedSchema: Schema<Accepted> = s.object<Accepted>(
  {
    schema: s.optional(s.lazy(() => schemaAcceptedSchema)),
  },
  { additionalProperties: s.json() },
);
