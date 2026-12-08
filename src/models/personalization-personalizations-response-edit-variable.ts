import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonalizationPersonalizationsResponseEditVariable = {
  userid?: string;
  tag?: string;
  name?: string;
  content?: string;
  format?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: unknown;
  updatedBy?: unknown;
  listids?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationPersonalizationsResponseEditVariableSchema: Schema<PersonalizationPersonalizationsResponseEditVariable> =
  s.object<PersonalizationPersonalizationsResponseEditVariable>(
    {
      userid: s.optional(s.string()),
      tag: s.optional(s.string()),
      name: s.optional(s.string()),
      content: s.optional(s.string()),
      format: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      createdBy: s.optional(s.unknown()),
      updatedBy: s.optional(s.unknown()),
      listids: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
      _keysMap: {
        createdTimestamp: "created_timestamp",
        updatedTimestamp: "updated_timestamp",
        createdBy: "created_by",
        updatedBy: "updated_by",
      },
    },
    { additionalProperties: s.json() },
  );
