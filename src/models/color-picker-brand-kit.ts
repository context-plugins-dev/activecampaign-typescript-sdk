import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorsSchema, type Colors } from "./colors.js";
import { companyLocationSchema, type CompanyLocation } from "./company-location.js";
import { fontsSchema, type Fonts } from "./fonts.js";

export type ColorPickerBrandKit = {
  domain?: string;
  brandkitName?: string;
  name?: string;
  shortDescription?: string;
  longDescription?: string;
  employeeCountRange?: string;
  /** @default 0 */
  foundedYear?: number;
  companyStructure?: string;
  companyLocation?: CompanyLocation;
  industries?: unknown[];
  links?: unknown[];
  logos?: unknown[];
  symbols?: unknown[];
  icons?: unknown[];
  colors?: Colors;
  fonts?: Fonts;
  templateIds?: unknown[];
  /** @default true */
  isPrimary?: boolean;
  language?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorPickerBrandKitSchema: Schema<ColorPickerBrandKit> = s.object<ColorPickerBrandKit>(
  {
    domain: s.optional(s.string()),
    brandkitName: s.optional(s.string()),
    name: s.optional(s.string()),
    shortDescription: s.optional(s.string()),
    longDescription: s.optional(s.string()),
    employeeCountRange: s.optional(s.string()),
    foundedYear: s.defaulted(s.int(), 0),
    companyStructure: s.optional(s.string()),
    companyLocation: s.optional(s.lazy(() => companyLocationSchema)),
    industries: s.optional(s.array(s.unknown())),
    links: s.optional(s.array(s.unknown())),
    logos: s.optional(s.array(s.unknown())),
    symbols: s.optional(s.array(s.unknown())),
    icons: s.optional(s.array(s.unknown())),
    colors: s.optional(s.lazy(() => colorsSchema)),
    fonts: s.optional(s.lazy(() => fontsSchema)),
    templateIds: s.optional(s.array(s.unknown())),
    isPrimary: s.defaulted(s.boolean(), true),
    language: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
