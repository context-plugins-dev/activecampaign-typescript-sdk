import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocationMessage = {
  address: string;
  latitude: number;
  longitude: number;
  placeName?: string | null;
  placeUrl?: string | null;
  mapScreenshotUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const locationMessageProperties: s.Shape<LocationMessage> = {
  address: s.string(),
  latitude: s.float64(),
  longitude: s.float64(),
  placeName: s.optionalNullable(s.string()),
  placeUrl: s.optionalNullable(s.string()),
  mapScreenshotUrl: s.optionalNullable(s.string()),
  _keysMap: {
    placeName: "place_name",
    placeUrl: "place_url",
    mapScreenshotUrl: "map_screenshot_url",
  },
};

export const locationMessageInternalSchema: Schema<LocationMessage> = s.object<LocationMessage>(
  locationMessageProperties,
  { additionalProperties: s.json() },
);

export const locationMessageSchema: Schema<LocationMessage> = s.lazySchema(() =>
  s.object<LocationMessage>(
    {
      ...locationMessageProperties,
      address: s.string().check(s.maxLength(500)),
      placeName: s.optionalNullable(s.string().check(s.maxLength(500))),
      placeUrl: s.optionalNullable(s.string().check(s.maxLength(200), s.url())),
      mapScreenshotUrl: s.optionalNullable(s.string().check(s.maxLength(200), s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
