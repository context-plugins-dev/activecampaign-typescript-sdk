import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksDealStageSchema, type LinksDealStage } from "./links-deal-stage.js";

export type DealStageDealStagesResponse = {
  cardRegion1?: string;
  cardRegion2?: string;
  cardRegion3?: string;
  cardRegion4?: string;
  cardRegion5?: string;
  cdate?: string;
  color?: string;
  dealOrder?: string;
  group?: string;
  id?: string;
  links?: LinksDealStage;
  /** @default 0 */
  order?: number;
  title?: string;
  udate?: string;
  /** @default 0 */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStageDealStagesResponseSchema: Schema<DealStageDealStagesResponse> =
  s.object<DealStageDealStagesResponse>(
    {
      cardRegion1: s.optional(s.string()),
      cardRegion2: s.optional(s.string()),
      cardRegion3: s.optional(s.string()),
      cardRegion4: s.optional(s.string()),
      cardRegion5: s.optional(s.string()),
      cdate: s.optional(s.string()),
      color: s.optional(s.string()),
      dealOrder: s.optional(s.string()),
      group: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealStageSchema)),
      order: s.defaulted(s.int(), 0),
      title: s.optional(s.string()),
      udate: s.optional(s.string()),
      width: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
