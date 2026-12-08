import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ChildAccountProfileResponse = {
  id: number;
  resellerId: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export const childAccountProfileResponseSchema: Schema<ChildAccountProfileResponse> =
  s.object<ChildAccountProfileResponse>({
    id: s.int(),
    resellerId: s.int(),
    name: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      resellerId: "reseller_id",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  });
