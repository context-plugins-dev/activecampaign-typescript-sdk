import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usdSchema, type Usd } from "./usd.js";

export type Currencies = {
  usd?: Usd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currenciesSchema: Schema<Currencies> = s.object<Currencies>(
  {
    usd: s.optional(s.lazy(() => usdSchema)),
    _keysMap: {
      usd: "USD",
    },
  },
  { additionalProperties: s.json() },
);
