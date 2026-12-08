import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UpdateProfileRequest = {
  name: string;
};

const updateProfileRequestProperties: s.Shape<UpdateProfileRequest> = {
  name: s.string(),
};

export const updateProfileRequestInternalSchema: Schema<UpdateProfileRequest> =
  s.object<UpdateProfileRequest>(updateProfileRequestProperties);

export const updateProfileRequestSchema: Schema<UpdateProfileRequest> = s.lazySchema(() =>
  s.object<UpdateProfileRequest>({
    ...updateProfileRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
  }),
);
