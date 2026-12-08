import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionInternalSchema,
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction,
} from "../update-custom-instruction-request-patch-ai-customizations-instructions-update-with-custom-instruction.js";
import {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate,
} from "../update-custom-instruction-request-patch-ai-customizations-instructions-update.js";
import {
  updateCustomInstructionRequestInternalSchema,
  updateCustomInstructionRequestSchema,
  type UpdateCustomInstructionRequest,
} from "../update-custom-instruction-request.js";

/** At least one of custom_instruction or is_enabled must be provided. */
export type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf =
  | UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction
  | UpdateCustomInstructionRequest
  | UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate;

export const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfInternalSchema: Schema<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf> =
  s.of<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf>(
    s.union([
      s.lazy(() =>
        updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionInternalSchema,
      ),
      s.lazy(() => updateCustomInstructionRequestInternalSchema),
      s.lazy(() => updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateSchema),
    ]),
  );

export const updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfSchema: Schema<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf> =
  s.lazySchema(() =>
    s.of<UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf>(
      s.union([
        s.lazy(() =>
          updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionSchema,
        ),
        s.lazy(() => updateCustomInstructionRequestSchema),
        s.lazy(() => updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateSchema),
      ]),
    ),
  );
