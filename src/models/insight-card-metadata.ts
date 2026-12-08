import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InsightCardMetadata = {
  prompt: string;
  title: string;
  summary: string;
  used?: Date | null;
  insightCardType: string;
  insightCardLabel: string;
};

export const insightCardMetadataSchema: Schema<InsightCardMetadata> = s.object<InsightCardMetadata>({
  prompt: s.string(),
  title: s.string(),
  summary: s.string(),
  used: s.optionalNullable(s.dateTime()),
  insightCardType: s.string(),
  insightCardLabel: s.string(),
  _keysMap: {
    insightCardType: "insight_card_type",
    insightCardLabel: "insight_card_label",
  },
});
