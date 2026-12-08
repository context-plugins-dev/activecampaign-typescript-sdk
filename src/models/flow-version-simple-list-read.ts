import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type FlowVersionSimpleListRead = {
  id?: string;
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
  isCurrentVersion: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowVersionSimpleListReadProperties: s.Shape<FlowVersionSimpleListRead> = {
  id: s.optional(s.string()),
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
  isCurrentVersion: s.boolean(),
  _keysMap: {
    versionName: "version_name",
    versionDescription: "version_description",
    publishedBy: "published_by",
    createdOn: "created_on",
    lastUpdatedOn: "last_updated_on",
    numContacts: "num_contacts",
    avgCompletionTime: "avg_completion_time",
    isCurrentVersion: "is_current_version",
  },
};

export const flowVersionSimpleListReadInternalSchema: Schema<FlowVersionSimpleListRead> =
  s.object<FlowVersionSimpleListRead>(flowVersionSimpleListReadProperties, {
    additionalProperties: s.json(),
  });

export const flowVersionSimpleListReadSchema: Schema<FlowVersionSimpleListRead> = s.lazySchema(() =>
  s.object<FlowVersionSimpleListRead>(
    {
      ...flowVersionSimpleListReadProperties,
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
