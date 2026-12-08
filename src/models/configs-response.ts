import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configSchema, type Config } from "./config.js";

export type ConfigsResponse = {
  config?: Config;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configsResponseSchema: Schema<ConfigsResponse> = s.object<ConfigsResponse>(
  {
    config: s.optional(s.lazy(() => configSchema)),
  },
  { additionalProperties: s.json() },
);
