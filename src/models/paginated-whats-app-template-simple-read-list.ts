import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whatsAppTemplateSimpleReadInternalSchema,
  whatsAppTemplateSimpleReadSchema,
  type WhatsAppTemplateSimpleRead,
} from "./whats-app-template-simple-read.js";

export type PaginatedWhatsAppTemplateSimpleReadList = {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: WhatsAppTemplateSimpleRead[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedWhatsAppTemplateSimpleReadListProperties: s.Shape<PaginatedWhatsAppTemplateSimpleReadList> = {
  count: s.int(),
  next: s.optionalNullable(s.string()),
  previous: s.optionalNullable(s.string()),
  results: s.array(s.lazy(() => whatsAppTemplateSimpleReadInternalSchema)),
};

export const paginatedWhatsAppTemplateSimpleReadListInternalSchema: Schema<PaginatedWhatsAppTemplateSimpleReadList> =
  s.object<PaginatedWhatsAppTemplateSimpleReadList>(paginatedWhatsAppTemplateSimpleReadListProperties, {
    additionalProperties: s.json(),
  });

export const paginatedWhatsAppTemplateSimpleReadListSchema: Schema<PaginatedWhatsAppTemplateSimpleReadList> =
  s.lazySchema(() =>
    s.object<PaginatedWhatsAppTemplateSimpleReadList>(
      {
        ...paginatedWhatsAppTemplateSimpleReadListProperties,
        next: s.optionalNullable(s.string().check(s.url())),
        previous: s.optionalNullable(s.string().check(s.url())),
        results: s.array(s.lazy(() => whatsAppTemplateSimpleReadSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
