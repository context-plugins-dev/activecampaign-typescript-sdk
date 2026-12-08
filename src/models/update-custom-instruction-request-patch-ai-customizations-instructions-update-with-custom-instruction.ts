import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction = {
  customInstruction: string;
  isEnabled: boolean;
};

const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionProperties: s.Shape<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction> =
  {
    customInstruction: s.string(),
    isEnabled: s.boolean(),
    _keysMap: {
      customInstruction: "custom_instruction",
      isEnabled: "is_enabled",
    },
  };

export const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionInternalSchema: Schema<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction> =
  s.object<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction>(
    updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionProperties,
  );

export const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionSchema: Schema<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction> =
  s.lazySchema(() =>
    s.object<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction>({
      ...updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionProperties,
      customInstruction: s.string().check(s.minLength(1), s.maxLength(65535)),
    }),
  );
