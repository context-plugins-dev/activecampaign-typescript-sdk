import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithContactSchema, type LinksWithContact } from "./links-with-contact.js";

export type TrackingLog = {
  subscriberid?: string;
  type?: string;
  value?: string;
  tstamp?: string;
  hash?: string;
  links?: LinksWithContact;
  id?: string;
  contact?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingLogSchema: Schema<TrackingLog> = s.object<TrackingLog>(
  {
    subscriberid: s.optional(s.string()),
    type: s.optional(s.string()),
    value: s.optional(s.string()),
    tstamp: s.optional(s.string()),
    hash: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksWithContactSchema)),
    id: s.optional(s.string()),
    contact: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
