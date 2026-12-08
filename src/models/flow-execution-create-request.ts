import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  patchedContactEditInternalSchema,
  patchedContactEditSchema,
  type PatchedContactEdit,
} from "./patched-contact-edit.js";

export type FlowExecutionCreateRequest = {
  /**
   * * `LIST` - LIST
   *
   * @default "LIST"
   */
  executeFor?: "LIST";
  /**
   * Specify as True if you want this execution to close any other running flows or conversations.
   *
   * @default false
   */
  hasPriority?: boolean;
  contactList: PatchedContactEdit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionCreateRequestProperties: s.Shape<FlowExecutionCreateRequest> = {
  executeFor: s.defaulted(s.literal("LIST"), "LIST"),
  hasPriority: s.defaulted(s.boolean(), false),
  contactList: s.array(s.lazy(() => patchedContactEditInternalSchema)),
  _keysMap: {
    executeFor: "execute_for",
    hasPriority: "has_priority",
    contactList: "contact_list",
  },
};

export const flowExecutionCreateRequestInternalSchema: Schema<FlowExecutionCreateRequest> =
  s.object<FlowExecutionCreateRequest>(flowExecutionCreateRequestProperties, {
    additionalProperties: s.json(),
  });

export const flowExecutionCreateRequestSchema: Schema<FlowExecutionCreateRequest> = s.lazySchema(() =>
  s.object<FlowExecutionCreateRequest>(
    {
      ...flowExecutionCreateRequestProperties,
      contactList: s.array(s.lazy(() => patchedContactEditSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
