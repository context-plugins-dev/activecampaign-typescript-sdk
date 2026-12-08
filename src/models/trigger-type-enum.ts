import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `INBOUND_ANY_MESSAGE` - Inbound Any Message
 * * `INBOUND_SPECIFIC_MESSAGE` - Inbound Specific Message
 * * `OUTBOUND_CAMPAIGN_API` - Outbound Campaign Api
 * * `OUTBOUND_CAMPAIGN_CSV` - Outbound Campaign Csv
 * * `OUTBOUND_CAMPAIGN_SEGMENT` - Outbound Campaign Segment
 * * `OUTBOUND_ANY` - Outbound Any
 * * `META_C2WA` - Meta C2Wa
 * * `INTEGRATIONS_HUBSPOT` - Integrations Hubspot
 * * `INTEGRATIONS_ZAPIER` - Integrations Zapier
 * * `FROM_FLOW` - From Flow
 * * `CSAT` - Csat
 * * `OTHER` - Other
 */
export const TriggerTypeEnum = {
  InboundAnyMessage: "INBOUND_ANY_MESSAGE",
  InboundSpecificMessage: "INBOUND_SPECIFIC_MESSAGE",
  OutboundCampaignApi: "OUTBOUND_CAMPAIGN_API",
  OutboundCampaignCsv: "OUTBOUND_CAMPAIGN_CSV",
  OutboundCampaignSegment: "OUTBOUND_CAMPAIGN_SEGMENT",
  OutboundAny: "OUTBOUND_ANY",
  MetaC2Wa: "META_C2WA",
  IntegrationsHubspot: "INTEGRATIONS_HUBSPOT",
  IntegrationsZapier: "INTEGRATIONS_ZAPIER",
  FromFlow: "FROM_FLOW",
  Csat: "CSAT",
  Other: "OTHER",
} as const;
export type TriggerTypeEnum = (typeof TriggerTypeEnum)[keyof typeof TriggerTypeEnum] | (string & {});

export const triggerTypeEnumSchema: EnumSchema<TriggerTypeEnum> = s.enumOf<TriggerTypeEnum>(TriggerTypeEnum);
