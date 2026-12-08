import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWithUseridSchema, type ListWithUserid } from "./list-with-userid.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type ListsResponseRetrieveAllLists = {
  lists?: ListWithUserid[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsResponseRetrieveAllListsSchema: Schema<ListsResponseRetrieveAllLists> =
  s.object<ListsResponseRetrieveAllLists>(
    {
      lists: s.optional(s.array(s.lazy(() => listWithUseridSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
