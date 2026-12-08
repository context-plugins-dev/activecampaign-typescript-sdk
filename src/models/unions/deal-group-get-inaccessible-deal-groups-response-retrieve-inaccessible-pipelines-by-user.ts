import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  missingDealIdsParameterSchema,
  type MissingDealIdsParameter,
} from "../missing-deal-ids-parameter.js";
import { nonExistingUserSchema, type NonExistingUser } from "../non-existing-user.js";

export type DealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUser =
  | MissingDealIdsParameter
  | NonExistingUser;

export const dealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUserSchema: Schema<DealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUser> =
  s.of<DealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUser>(
    s.union([s.lazy(() => missingDealIdsParameterSchema), s.lazy(() => nonExistingUserSchema)]),
  );
