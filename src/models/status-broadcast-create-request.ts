import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusBroadcastCreateRequest = {
  Draft: "draft",
} as const;
export type StatusBroadcastCreateRequest =
  | (typeof StatusBroadcastCreateRequest)[keyof typeof StatusBroadcastCreateRequest]
  | (string & {});

export const statusBroadcastCreateRequestSchema: EnumSchema<StatusBroadcastCreateRequest> =
  s.enumOf<StatusBroadcastCreateRequest>(StatusBroadcastCreateRequest);
