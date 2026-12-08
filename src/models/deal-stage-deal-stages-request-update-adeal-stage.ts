import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealStageDealStagesRequestUpdateADealStage = {
  /** Deal stage's title */
  title?: string;
  /** Deal stage's pipeline id */
  group?: string;
  /**
   * Order of the deal stage. If more than one deal stage share the same order value, the order of
   * those deal stages may not be always the same
   */
  order?: number;
  /**
   * Option and direction to be used to sort deals in the deal stage. The option and direction
   * should be delimited by a space. Direction can be either "ASC" or "DESC". See [available
   * options](#section-deal-stage-parameters-available-values)
   */
  dealOrder?: string;
  /**
   * What to show in upper-left corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   */
  cardRegion1?: string;
  /**
   * What to show in upper-right corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   */
  cardRegion2?: string;
  /**
   * Whether to show the avatar in Deal Cards. Can be one of `show-avatar` and `hide-avatar`. If set
   * to `show-avatar`, deal cards will show the avatars. If set to `hide-avatar`, deal cards will
   * hide the avatars
   */
  cardRegion3?: string;
  /**
   * What to show next to the avatar in Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   */
  cardRegion4?: string;
  /**
   * What to show in lower-right corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   */
  cardRegion5?: string;
  /**
   * Deal Stage's color. 6-character HEX color code without the hashtag. e.g. "434343" to assign the
   * hex color value "#434343"
   */
  color?: string;
  /** Deal stage's width in pixels, without `px` unit */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStageDealStagesRequestUpdateADealStageSchema: Schema<DealStageDealStagesRequestUpdateADealStage> =
  s.object<DealStageDealStagesRequestUpdateADealStage>(
    {
      title: s.optional(s.string()),
      group: s.optional(s.string()),
      order: s.optional(s.int()),
      dealOrder: s.optional(s.string()),
      cardRegion1: s.optional(s.string()),
      cardRegion2: s.optional(s.string()),
      cardRegion3: s.optional(s.string()),
      cardRegion4: s.optional(s.string()),
      cardRegion5: s.optional(s.string()),
      color: s.optional(s.string()),
      width: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
