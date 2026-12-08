import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { insightCardMetadataSchema, type InsightCardMetadata } from "./insight-card-metadata.js";

export type InsightCardResponse = {
  resellerId: number;
  resourceId: string;
  insight: string;
  runTimestamp: Date;
  metadata: InsightCardMetadata;
};

export const insightCardResponseSchema: Schema<InsightCardResponse> = s.object<InsightCardResponse>({
  resellerId: s.int(),
  resourceId: s.string(),
  insight: s.string(),
  runTimestamp: s.dateTime(),
  metadata: insightCardMetadataSchema,
  _keysMap: {
    resellerId: "reseller_id",
    resourceId: "resource_id",
    runTimestamp: "run_timestamp",
  },
});
