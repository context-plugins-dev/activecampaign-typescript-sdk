import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localEventSchema, type LocalEvent } from "./local-event.js";

export type LocaleventRequest = {
  /** Data about local event sent by TrackCmp */
  localEvent?: LocalEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localeventRequestSchema: Schema<LocaleventRequest> = s.object<LocaleventRequest>(
  {
    localEvent: s.optional(s.lazy(() => localEventSchema)),
  },
  { additionalProperties: s.json() },
);
