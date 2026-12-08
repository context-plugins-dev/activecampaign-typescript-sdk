import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationReadSimpleInternalSchema,
  conversationReadSimpleSchema,
  type ConversationReadSimple,
} from "./conversation-read-simple.js";

export type PaginatedConversationReadSimpleList = {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: ConversationReadSimple[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedConversationReadSimpleListProperties: s.Shape<PaginatedConversationReadSimpleList> = {
  count: s.int(),
  next: s.optionalNullable(s.string()),
  previous: s.optionalNullable(s.string()),
  results: s.array(s.lazy(() => conversationReadSimpleInternalSchema)),
};

export const paginatedConversationReadSimpleListInternalSchema: Schema<PaginatedConversationReadSimpleList> =
  s.object<PaginatedConversationReadSimpleList>(paginatedConversationReadSimpleListProperties, {
    additionalProperties: s.json(),
  });

export const paginatedConversationReadSimpleListSchema: Schema<PaginatedConversationReadSimpleList> =
  s.lazySchema(() =>
    s.object<PaginatedConversationReadSimpleList>(
      {
        ...paginatedConversationReadSimpleListProperties,
        next: s.optionalNullable(s.string().check(s.url())),
        previous: s.optionalNullable(s.string().check(s.url())),
        results: s.array(s.lazy(() => conversationReadSimpleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
