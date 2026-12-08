import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConversationTag = {
  id: number;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationTagProperties: s.Shape<ConversationTag> = {
  id: s.int(),
  name: s.string(),
};

export const conversationTagInternalSchema: Schema<ConversationTag> = s.object<ConversationTag>(
  conversationTagProperties,
  { additionalProperties: s.json() },
);

export const conversationTagSchema: Schema<ConversationTag> = s.lazySchema(() =>
  s.object<ConversationTag>(
    {
      ...conversationTagProperties,
      name: s.string().check(s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
