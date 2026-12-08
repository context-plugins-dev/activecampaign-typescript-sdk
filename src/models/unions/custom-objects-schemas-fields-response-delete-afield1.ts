import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { acceptedSchema, type Accepted } from "../accepted.js";
import {
  customObjectsSchemasFieldsResponseSchema,
  type CustomObjectsSchemasFieldsResponse,
} from "../custom-objects-schemas-fields-response.js";

export type CustomObjectsSchemasFieldsResponseDeleteAField1 = Accepted | CustomObjectsSchemasFieldsResponse;

export const customObjectsSchemasFieldsResponseDeleteAField1Schema: Schema<CustomObjectsSchemasFieldsResponseDeleteAField1> =
  s.of<CustomObjectsSchemasFieldsResponseDeleteAField1>(
    s.union([s.lazy(() => acceptedSchema), s.lazy(() => customObjectsSchemasFieldsResponseSchema)]),
  );
