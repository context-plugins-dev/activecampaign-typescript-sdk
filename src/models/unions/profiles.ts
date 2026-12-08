import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { profileResponseSchema, type ProfileResponse } from "../profile-response.js";

export type Profiles = ProfileResponse[] | Record<string, ProfileResponse>;

export const profilesSchema: Schema<Profiles> = s.of<Profiles>(
  s.union([
    s.array(s.lazy(() => profileResponseSchema)),
    s.record(
      s.string(),
      s.lazy(() => profileResponseSchema),
    ),
  ]),
);
