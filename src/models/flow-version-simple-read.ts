import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowSimpleReadInternalSchema,
  flowSimpleReadSchema,
  type FlowSimpleRead,
} from "./flow-simple-read.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type FlowVersionSimpleRead = {
  id?: string;
  flow: FlowSimpleRead;
  isCurrentVersion: boolean;
  versionName?: string;
  versionDescription?: string | null;
  publishedBy: SimpleUser;
  createdOn?: Date;
  lastUpdatedOn: Date;
  numContacts?: number;
  completed?: number;
  expired?: number;
  running?: number;
  canceled?: number;
  failed?: number;
  avgCompletionTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowVersionSimpleReadProperties: s.Shape<FlowVersionSimpleRead> = {
  id: s.optional(s.string()),
  flow: flowSimpleReadInternalSchema,
  isCurrentVersion: s.boolean(),
  versionName: s.optional(s.string()),
  versionDescription: s.optionalNullable(s.string()),
  publishedBy: simpleUserInternalSchema,
  createdOn: s.optional(s.dateTime()),
  lastUpdatedOn: s.dateTime(),
  numContacts: s.optional(s.int()),
  completed: s.optional(s.int()),
  expired: s.optional(s.int()),
  running: s.optional(s.int()),
  canceled: s.optional(s.int()),
  failed: s.optional(s.int()),
  avgCompletionTime: s.optional(s.string()),
  _keysMap: {
    isCurrentVersion: "is_current_version",
    versionName: "version_name",
    versionDescription: "version_description",
    publishedBy: "published_by",
    createdOn: "created_on",
    lastUpdatedOn: "last_updated_on",
    numContacts: "num_contacts",
    avgCompletionTime: "avg_completion_time",
  },
};

export const flowVersionSimpleReadInternalSchema: Schema<FlowVersionSimpleRead> =
  s.object<FlowVersionSimpleRead>(flowVersionSimpleReadProperties, { additionalProperties: s.json() });

export const flowVersionSimpleReadSchema: Schema<FlowVersionSimpleRead> = s.lazySchema(() =>
  s.object<FlowVersionSimpleRead>(
    {
      ...flowVersionSimpleReadProperties,
      flow: flowSimpleReadSchema,
      versionName: s.optional(s.string().check(s.maxLength(255))),
      publishedBy: simpleUserSchema,
      numContacts: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      completed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      expired: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      running: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      canceled: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      failed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
    },
    { additionalProperties: s.json() },
  ),
);
