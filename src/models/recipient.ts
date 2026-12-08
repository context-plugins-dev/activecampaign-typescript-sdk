import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverabilitySchema, type Deliverability } from "./deliverability.js";
import { detailsSchema, type Details } from "./details.js";
import { optOutSchema, type OptOut } from "./opt-out.js";
import { replySchema, type Reply } from "./reply.js";

export type Recipient = {
  /** Contact ID */
  id?: number;
  name?: string;
  phoneNumber?: string;
  /** Timestamp in CST */
  sentDate?: Date;
  clicks?: number;
  deliverability?: Deliverability;
  replies?: Reply[];
  optOut?: OptOut;
  details?: Details;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipientSchema: Schema<Recipient> = s.object<Recipient>(
  {
    id: s.optional(s.int()),
    name: s.optional(s.string()),
    phoneNumber: s.optional(s.string()),
    sentDate: s.optional(s.dateTime()),
    clicks: s.optional(s.int()),
    deliverability: s.optional(s.lazy(() => deliverabilitySchema)),
    replies: s.optional(s.array(s.lazy(() => replySchema))),
    optOut: s.optional(s.lazy(() => optOutSchema)),
    details: s.optional(s.lazy(() => detailsSchema)),
  },
  { additionalProperties: s.json() },
);
