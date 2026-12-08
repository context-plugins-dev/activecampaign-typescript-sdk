import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalCriteriaDoInternalSchema,
  additionalCriteriaDoSchema,
  type AdditionalCriteriaDo,
} from "./additional-criteria-do.js";
import {
  typeSegmentsMatchAllApiSchema,
  type TypeSegmentsMatchAllApi,
} from "./type-segments-match-all-api.js";

export type AdditionalCriteriaElementDo = {
  attributes?: AdditionalCriteriaDo;
  type?: TypeSegmentsMatchAllApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const additionalCriteriaElementDoProperties: s.Shape<AdditionalCriteriaElementDo> = {
  attributes: s.optional(s.lazy(() => additionalCriteriaDoInternalSchema)),
  type: s.optional(s.lazy(() => typeSegmentsMatchAllApiSchema)),
};

export const additionalCriteriaElementDoInternalSchema: Schema<AdditionalCriteriaElementDo> =
  s.object<AdditionalCriteriaElementDo>(additionalCriteriaElementDoProperties, {
    additionalProperties: s.json(),
  });

export const additionalCriteriaElementDoSchema: Schema<AdditionalCriteriaElementDo> = s.lazySchema(() =>
  s.object<AdditionalCriteriaElementDo>(
    {
      ...additionalCriteriaElementDoProperties,
      attributes: s.optional(s.lazy(() => additionalCriteriaDoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
