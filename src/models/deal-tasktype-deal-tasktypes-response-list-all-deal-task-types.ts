import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTasktypeDealTasktypesResponseListAllDealTaskTypes = {
  cdate?: unknown;
  defduration?: string;
  id?: string;
  links?: unknown[];
  status?: string;
  title?: string;
  udate?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypeDealTasktypesResponseListAllDealTaskTypesSchema: Schema<DealTasktypeDealTasktypesResponseListAllDealTaskTypes> =
  s.object<DealTasktypeDealTasktypesResponseListAllDealTaskTypes>(
    {
      cdate: s.optional(s.unknown()),
      defduration: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      udate: s.optional(s.unknown()),
    },
    { additionalProperties: s.json() },
  );
