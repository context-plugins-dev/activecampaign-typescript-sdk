import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithBounceLogsSchema, type LinksWithBounceLogs } from "./links-with-bounce-logs.js";

export type ContactContactsResponse = {
  email?: string;
  cdate?: string;
  udate?: string;
  orgid?: string;
  links?: LinksWithBounceLogs;
  id?: string;
  organization?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactsResponseSchema: Schema<ContactContactsResponse> =
  s.object<ContactContactsResponse>(
    {
      email: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      orgid: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksWithBounceLogsSchema)),
      id: s.optional(s.string()),
      organization: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
