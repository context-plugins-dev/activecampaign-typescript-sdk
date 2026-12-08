import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CreateProfileResponse = {
  id: number;
};

export const createProfileResponseSchema: Schema<CreateProfileResponse> = s.object<CreateProfileResponse>({
  id: s.int(),
});
