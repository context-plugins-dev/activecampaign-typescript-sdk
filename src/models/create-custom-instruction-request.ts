import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CreateCustomInstructionRequest = {
  /**
   * Custom instruction to be used for AI responses. It is validated to ensure it is safe for AI
   * use.
   */
  customInstruction: string;
  isEnabled?: boolean | null;
};

const createCustomInstructionRequestProperties: s.Shape<CreateCustomInstructionRequest> = {
  customInstruction: s.string(),
  isEnabled: s.optionalNullable(s.boolean()),
  _keysMap: {
    customInstruction: "custom_instruction",
    isEnabled: "is_enabled",
  },
};

export const createCustomInstructionRequestInternalSchema: Schema<CreateCustomInstructionRequest> =
  s.object<CreateCustomInstructionRequest>(createCustomInstructionRequestProperties);

export const createCustomInstructionRequestSchema: Schema<CreateCustomInstructionRequest> = s.lazySchema(() =>
  s.object<CreateCustomInstructionRequest>({
    ...createCustomInstructionRequestProperties,
    customInstruction: s.string().check(s.minLength(1), s.maxLength(65535)),
  }),
);
