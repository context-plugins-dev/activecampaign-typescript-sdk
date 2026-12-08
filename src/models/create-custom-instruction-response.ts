import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CreateCustomInstructionResponse = {
  id: number;
};

export const createCustomInstructionResponseSchema: Schema<CreateCustomInstructionResponse> =
  s.object<CreateCustomInstructionResponse>({
    id: s.int(),
  });
