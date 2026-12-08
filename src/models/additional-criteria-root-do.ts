import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalCriteriaElementDoInternalSchema,
  additionalCriteriaElementDoSchema,
  type AdditionalCriteriaElementDo,
} from "./additional-criteria-element-do.js";

export type AdditionalCriteriaRootDo = {
  data?: AdditionalCriteriaElementDo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const additionalCriteriaRootDoProperties: s.Shape<AdditionalCriteriaRootDo> = {
  data: s.optional(s.lazy(() => additionalCriteriaElementDoInternalSchema)),
};

export const additionalCriteriaRootDoInternalSchema: Schema<AdditionalCriteriaRootDo> =
  s.object<AdditionalCriteriaRootDo>(additionalCriteriaRootDoProperties, { additionalProperties: s.json() });

export const additionalCriteriaRootDoSchema: Schema<AdditionalCriteriaRootDo> = s.lazySchema(() =>
  s.object<AdditionalCriteriaRootDo>(
    {
      ...additionalCriteriaRootDoProperties,
      data: s.optional(s.lazy(() => additionalCriteriaElementDoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
