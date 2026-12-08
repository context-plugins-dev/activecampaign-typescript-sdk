import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UpdateCustomInstructionRequest = {
  customInstruction: string;
};

const updateCustomInstructionRequestProperties: s.Shape<UpdateCustomInstructionRequest> = {
  customInstruction: s.string(),
  _keysMap: {
    customInstruction: "custom_instruction",
  },
};

export const updateCustomInstructionRequestInternalSchema: Schema<UpdateCustomInstructionRequest> =
  s.object<UpdateCustomInstructionRequest>(updateCustomInstructionRequestProperties);

export const updateCustomInstructionRequestSchema: Schema<UpdateCustomInstructionRequest> = s.lazySchema(() =>
  s.object<UpdateCustomInstructionRequest>({
    ...updateCustomInstructionRequestProperties,
    customInstruction: s.string().check(s.minLength(1), s.maxLength(65535)),
  }),
);
