import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { headerSchema, type Header } from "./header.js";
import { paramModelSchema, type ParamModel } from "./param-model.js";

/** Callback function to notify users when an import is complete. */
export type Callback = {
  /** The URL endpoint which the importer will make a request to once the import has completed. */
  url: string;
  /**
   * Can be set to either “GET” or “POST”. Determines the type of HTTP request which will be sent to
   * the specified endpoint.
   *
   * @default "POST"
   */
  requestType?: string;
  /**
   * When set to “true” and the requestType parameter is set to “POST”, the callback will include
   * the number of successes and failures in the originating request, as well as an array of error
   * messages for each failed contact.
   *
   * @default "true"
   */
  detailedResults?: string;
  /**
   * A list of parameters to include in the callback request. Add each parameter in the form of a
   * key-value pair. For a GET request, each parameter will be appended to the end of the URL in a
   * query string. For a POST request, parameters will be included in the body of the request.
   */
  params?: ParamModel[];
  /**
   * A list of headers to include in the callback request. Add each header in the form of a
   * key-value pair.
   */
  headers?: Header[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callbackSchema: Schema<Callback> = s.object<Callback>(
  {
    url: s.string(),
    requestType: s.defaulted(s.string(), "POST"),
    detailedResults: s.defaulted(s.string(), "true"),
    params: s.optional(s.array(s.lazy(() => paramModelSchema))),
    headers: s.optional(s.array(s.lazy(() => headerSchema))),
    _keysMap: {
      detailedResults: "detailed_results",
    },
  },
  { additionalProperties: s.json() },
);
