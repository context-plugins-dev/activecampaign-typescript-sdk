import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UpdateStateMetadataInsightCardRequest = {
  conversationId: string;
};

export const updateStateMetadataInsightCardRequestSchema: Schema<UpdateStateMetadataInsightCardRequest> =
  s.object<UpdateStateMetadataInsightCardRequest>({
    conversationId: s.string(),
    _keysMap: {
      conversationId: "conversation_id",
    },
  });
