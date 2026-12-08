import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate = {
  isEnabled: boolean;
};

export const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateSchema: Schema<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate> =
  s.object<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate>({
    isEnabled: s.boolean(),
    _keysMap: {
      isEnabled: "is_enabled",
    },
  });
