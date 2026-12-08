import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTasktypeDealTasktypesResponse = {
  cdate?: string;
  defduration?: string;
  id?: string;
  links?: unknown[];
  status?: string;
  title?: string;
  udate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypeDealTasktypesResponseSchema: Schema<DealTasktypeDealTasktypesResponse> =
  s.object<DealTasktypeDealTasktypesResponse>(
    {
      cdate: s.optional(s.string()),
      defduration: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      udate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
