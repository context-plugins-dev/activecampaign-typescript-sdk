import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stepConditionalConditionInternalSchema,
  stepConditionalConditionSchema,
  type StepConditionalCondition,
} from "./step-conditional-condition.js";

export type StepConditionalMultilpePath = {
  conditions: StepConditionalCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const stepConditionalMultilpePathProperties: s.Shape<StepConditionalMultilpePath> = {
  conditions: s.array(s.lazy(() => stepConditionalConditionInternalSchema)),
};

export const stepConditionalMultilpePathInternalSchema: Schema<StepConditionalMultilpePath> =
  s.object<StepConditionalMultilpePath>(stepConditionalMultilpePathProperties, {
    additionalProperties: s.json(),
  });

export const stepConditionalMultilpePathSchema: Schema<StepConditionalMultilpePath> = s.lazySchema(() =>
  s.object<StepConditionalMultilpePath>(
    {
      ...stepConditionalMultilpePathProperties,
      conditions: s.array(s.lazy(() => stepConditionalConditionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
