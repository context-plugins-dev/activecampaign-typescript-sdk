import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  childAccountProfileResponseSchema,
  type ChildAccountProfileResponse,
} from "./child-account-profile-response.js";

export type ApiAiCustomizationsV1ProfilesChildAccountsResponse = {
  profile?: ChildAccountProfileResponse | null;
};

export const apiAiCustomizationsV1ProfilesChildAccountsResponseSchema: Schema<ApiAiCustomizationsV1ProfilesChildAccountsResponse> =
  s.object<ApiAiCustomizationsV1ProfilesChildAccountsResponse>({
    profile: s.optionalNullable(s.lazy(() => childAccountProfileResponseSchema)),
  });
