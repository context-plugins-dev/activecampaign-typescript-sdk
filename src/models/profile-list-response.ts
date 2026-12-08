import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { profilesSchema, type Profiles } from "./unions/profiles.js";

export type ProfileListResponse = {
  profiles: Profiles;
};

export const profileListResponseSchema: Schema<ProfileListResponse> = s.object<ProfileListResponse>({
  profiles: profilesSchema,
});
