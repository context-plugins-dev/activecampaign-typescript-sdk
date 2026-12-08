import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksBounceLogSchema, type LinksBounceLog } from "./links-bounce-log.js";

export type BounceLog = {
  tstamp?: string;
  bounceid?: string;
  subscriberid?: string;
  campaignid?: string;
  messageid?: string;
  codeid?: string;
  email?: string;
  error?: string;
  source?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: unknown;
  updatedBy?: unknown;
  links?: LinksBounceLog;
  id?: string;
  bounce?: string;
  contact?: string;
  campaign?: string;
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bounceLogSchema: Schema<BounceLog> = s.object<BounceLog>(
  {
    tstamp: s.optional(s.string()),
    bounceid: s.optional(s.string()),
    subscriberid: s.optional(s.string()),
    campaignid: s.optional(s.string()),
    messageid: s.optional(s.string()),
    codeid: s.optional(s.string()),
    email: s.optional(s.string()),
    error: s.optional(s.string()),
    source: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    createdBy: s.optional(s.unknown()),
    updatedBy: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksBounceLogSchema)),
    id: s.optional(s.string()),
    bounce: s.optional(s.string()),
    contact: s.optional(s.string()),
    campaign: s.optional(s.string()),
    message: s.optional(s.string()),
    code: s.optional(s.string()),
    _keysMap: {
      createdTimestamp: "created_timestamp",
      updatedTimestamp: "updated_timestamp",
      createdBy: "created_by",
      updatedBy: "updated_by",
    },
  },
  { additionalProperties: s.json() },
);
