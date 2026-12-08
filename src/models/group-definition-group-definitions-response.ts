import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGroupDefinitionSchema, type LinksGroupDefinition } from "./links-group-definition.js";

export type GroupDefinitionGroupDefinitionsResponse = {
  /** @default 0 */
  id?: number;
  /** @default 0 */
  typeId?: number;
  label?: string;
  /** @default 0 */
  ordernum?: number;
  /** @default 0 */
  createdBy?: number;
  /** @default 0 */
  updatedBy?: number;
  links?: LinksGroupDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDefinitionGroupDefinitionsResponseSchema: Schema<GroupDefinitionGroupDefinitionsResponse> =
  s.object<GroupDefinitionGroupDefinitionsResponse>(
    {
      id: s.defaulted(s.int(), 0),
      typeId: s.defaulted(s.int(), 0),
      label: s.optional(s.string()),
      ordernum: s.defaulted(s.int(), 0),
      createdBy: s.defaulted(s.int(), 0),
      updatedBy: s.defaulted(s.int(), 0),
      links: s.optional(s.lazy(() => linksGroupDefinitionSchema)),
      _keysMap: {
        typeId: "type_id",
        createdBy: "created_by",
        updatedBy: "updated_by",
      },
    },
    { additionalProperties: s.json() },
  );
