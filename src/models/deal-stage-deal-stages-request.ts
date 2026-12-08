import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealStageDealStagesRequest = {
  /** Deal stage's title */
  title: string;
  /** Deal stage's pipeline id */
  group: string;
  /**
   * Order of the deal stage. If more than one deal stage share the same order value, the order of
   * those deal stages may not be always the same. If `dealStage.order` is not provided, the order
   * is assigned with `(the highest order of deal stages within the same pipeline) + 1`
   */
  order?: number;
  /**
   * Option and direction to be used to sort deals in the deal stage. The option and direction
   * should be delimited by a space. Direction can be either "ASC" or "DESC". See [available
   * options](#section-deal-stage-parameters-available-values)
   *
   * @default "next-action DESC"
   */
  dealOrder?: string;
  /**
   * What to show in upper-left corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   *
   * @default "title"
   */
  cardRegion1?: string;
  /**
   * What to show in upper-right corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   *
   * @default "next-action"
   */
  cardRegion2?: string;
  /**
   * Whether to show the avatar in Deal Cards. Can be one of `show-avatar` and `hide-avatar`. If set
   * to `show-avatar`, deal cards will show the avatars. If set to `hide-avatar`, deal cards will
   * hide the avatars
   *
   * @default "show-avatar"
   */
  cardRegion3?: string;
  /**
   * What to show next to the avatar in Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   *
   * @default "contact-fullname-orgname"
   */
  cardRegion4?: string;
  /**
   * What to show in lower-right corner of Deal Cards. See [available
   * values](#section-deal-stage-parameters-available-values)
   *
   * @default "value"
   */
  cardRegion5?: string;
  /**
   * Deal Stage's color. 6-character HEX color code without the hashtag. e.g. "434343" to assign the
   * hex color value "#434343"
   *
   * @default "3f3f3f"
   */
  color?: string;
  /** Deal stage's width in pixels, without `px` unit @default 280 */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStageDealStagesRequestSchema: Schema<DealStageDealStagesRequest> =
  s.object<DealStageDealStagesRequest>(
    {
      title: s.string(),
      group: s.string(),
      order: s.optional(s.int()),
      dealOrder: s.defaulted(s.string(), "next-action DESC"),
      cardRegion1: s.defaulted(s.string(), "title"),
      cardRegion2: s.defaulted(s.string(), "next-action"),
      cardRegion3: s.defaulted(s.string(), "show-avatar"),
      cardRegion4: s.defaulted(s.string(), "contact-fullname-orgname"),
      cardRegion5: s.defaulted(s.string(), "value"),
      color: s.defaulted(s.string(), "3f3f3f"),
      width: s.defaulted(s.int(), 280),
    },
    { additionalProperties: s.json() },
  );
