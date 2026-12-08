import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `GET` - Get
 * * `POST` - Post
 * * `PUT` - Put
 * * `PATCH` - Patch
 * * `DELETE` - Delete
 */
export const ActionRequestMethodEnum = {
  Get: "GET",
  Post: "POST",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
} as const;
export type ActionRequestMethodEnum =
  | (typeof ActionRequestMethodEnum)[keyof typeof ActionRequestMethodEnum]
  | (string & {});

export const actionRequestMethodEnumSchema: EnumSchema<ActionRequestMethodEnum> =
  s.enumOf<ActionRequestMethodEnum>(ActionRequestMethodEnum);
