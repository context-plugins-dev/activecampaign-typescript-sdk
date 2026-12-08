import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Organization = {
  name?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  userid?: string;
  id?: string;
  owner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationSchema: Schema<Organization> = s.object<Organization>(
  {
    name: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    userid: s.optional(s.string()),
    id: s.optional(s.string()),
    owner: s.optional(s.string()),
    _keysMap: {
      createdTimestamp: "created_timestamp",
      updatedTimestamp: "updated_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
