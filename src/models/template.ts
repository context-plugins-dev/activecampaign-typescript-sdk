import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Template = {
  userid?: string;
  edInstanceid?: string;
  edVersion?: string;
  name?: string;
  subject?: unknown;
  content?: string;
  categoryid?: string;
  used?: string;
  waitpreview?: string;
  importnum?: string;
  mdate?: string;
  previewContent?: unknown;
  modified?: string;
  hidden?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSchema: Schema<Template> = s.object<Template>(
  {
    userid: s.optional(s.string()),
    edInstanceid: s.optional(s.string()),
    edVersion: s.optional(s.string()),
    name: s.optional(s.string()),
    subject: s.optional(s.unknown()),
    content: s.optional(s.string()),
    categoryid: s.optional(s.string()),
    used: s.optional(s.string()),
    waitpreview: s.optional(s.string()),
    importnum: s.optional(s.string()),
    mdate: s.optional(s.string()),
    previewContent: s.optional(s.unknown()),
    modified: s.optional(s.string()),
    hidden: s.optional(s.string()),
    links: s.optional(s.array(s.unknown())),
    id: s.optional(s.string()),
    _keysMap: {
      edInstanceid: "ed_instanceid",
      edVersion: "ed_version",
      previewContent: "preview_content",
    },
  },
  { additionalProperties: s.json() },
);
