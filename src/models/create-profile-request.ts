import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CreateProfileRequest = {
  name: string;
};

const createProfileRequestProperties: s.Shape<CreateProfileRequest> = {
  name: s.string(),
};

export const createProfileRequestInternalSchema: Schema<CreateProfileRequest> =
  s.object<CreateProfileRequest>(createProfileRequestProperties);

export const createProfileRequestSchema: Schema<CreateProfileRequest> = s.lazySchema(() =>
  s.object<CreateProfileRequest>({
    ...createProfileRequestProperties,
    name: s.string().check(s.minLength(1), s.maxLength(255)),
  }),
);
