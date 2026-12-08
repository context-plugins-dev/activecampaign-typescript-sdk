import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CustomInstructionResponse = {
  id: number;
  profileId: number;
  customInstruction: string;
  isEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export const customInstructionResponseSchema: Schema<CustomInstructionResponse> =
  s.object<CustomInstructionResponse>({
    id: s.int(),
    profileId: s.int(),
    customInstruction: s.string(),
    isEnabled: s.boolean(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      profileId: "profile_id",
      customInstruction: "custom_instruction",
      isEnabled: "is_enabled",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  });
