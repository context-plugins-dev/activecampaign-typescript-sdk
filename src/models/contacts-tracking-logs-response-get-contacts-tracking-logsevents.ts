import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trackingLogSchema, type TrackingLog } from "./tracking-log.js";

export type ContactsTrackingLogsResponseGetContactsTrackingLogsevents = {
  trackingLogs?: TrackingLog[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsTrackingLogsResponseGetContactsTrackingLogseventsSchema: Schema<ContactsTrackingLogsResponseGetContactsTrackingLogsevents> =
  s.object<ContactsTrackingLogsResponseGetContactsTrackingLogsevents>(
    {
      trackingLogs: s.optional(s.array(s.lazy(() => trackingLogSchema))),
    },
    { additionalProperties: s.json() },
  );
