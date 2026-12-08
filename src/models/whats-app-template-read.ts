import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryEnumSchema, type CategoryEnum } from "./category-enum.js";
import { languageEnumSchema, type LanguageEnum } from "./language-enum.js";
import { simpleChannelInternalSchema, simpleChannelSchema, type SimpleChannel } from "./simple-channel.js";
import {
  whatsAppTemplateStatusEnumSchema,
  type WhatsAppTemplateStatusEnum,
} from "./whats-app-template-status-enum.js";

export type WhatsAppTemplateRead = {
  name: string;
  /**
   * * `af` - Afrikaans
   * * `sq` - Albanian
   * * `ar` - Arabic
   * * `az` - Azerbaijani
   * * `bn` - Bengali
   * * `bg` - Bulgarian
   * * `ca` - Catalan
   * * `zh_CN` - Chinese (CHN)
   * * `zh_HK` - Chinese (HKG)
   * * `zh_TW` - Chinese (TAI)
   * * `hr` - Croatian
   * * `cs` - Czech
   * * `da` - Danish
   * * `nl` - Dutch
   * * `en` - English
   * * `en_GB` - English (UK)
   * * `en_US` - English (US)
   * * `et` - Estonian
   * * `fil` - Filipino
   * * `fi` - Finnish
   * * `fr` - French
   * * `ka` - Georgian
   * * `de` - German
   * * `el` - Greek
   * * `gu` - Gujarati
   * * `ha` - Hausa
   * * `he` - Hebrew
   * * `hi` - Hindi
   * * `hu` - Hungarian
   * * `id` - Indonesian
   * * `ga` - Irish
   * * `it` - Italian
   * * `ja` - Japanese
   * * `kn` - Kannada
   * * `kk` - Kazakh
   * * `rw_RW` - Kinyarwanda
   * * `ko` - Korean
   * * `ky_KG` - Kyrgyz (Kyrgyzstan)
   * * `lo` - Lao
   * * `lv` - Latvian
   * * `lt` - Lithuanian
   * * `mk` - Macedonian
   * * `ms` - Malay
   * * `ml` - Malayalam
   * * `mr` - Marathi
   * * `nb` - Norwegian
   * * `fa` - Persian
   * * `pl` - Polish
   * * `pt_BR` - Portuguese (BR)
   * * `pt_PT` - Portuguese (POR)
   * * `pa` - Punjabi
   * * `ro` - Romanian
   * * `ru` - Russian
   * * `sr` - Serbian
   * * `sk` - Slovak
   * * `sl` - Slovenian
   * * `es` - Spanish
   * * `es_AR` - Spanish (ARG)
   * * `es_ES` - Spanish (SPA)
   * * `es_MX` - Spanish (MEX)
   * * `sw` - Swahili
   * * `sv` - Swedish
   * * `ta` - Tamil
   * * `te` - Telugu
   * * `th` - Thai
   * * `tr` - Turkish
   * * `uk` - Ukrainian
   * * `ur` - Urdu
   * * `uz` - Uzbek
   * * `vi` - Vietnamese
   * * `zu` - Zulu
   */
  language: LanguageEnum;
  components?: unknown;
  /** The UUID of the WhatsApp Template to be sent. */
  id: string;
  /**
   * * `ACCOUNT_UPDATE` - Account Update
   * * `PAYMENT_UPDATE` - Payment Update
   * * `PERSONAL_FINANCE_UPDATE` - Personal Finance Update
   * * `SHIPPING_UPDATE` - Shipping Update
   * * `RESERVATION_UPDATE` - Reservation Update
   * * `ISSUE_RESOLUTION` - Issue Resolution
   * * `APPOINTMENT_UPDATE` - Appointment Update
   * * `TRANSPORTATION_UPDATE` - Transportation Update
   * * `TICKET_UPDATE` - Ticket Update
   * * `ALERT_UPDATE` - Alert Update
   * * `AUTO_REPLY` - Auto Reply
   * * `TRANSACTIONAL` - Transactional
   * * `MARKETING` - Marketing
   * * `OTP` - Otp
   * * `AUTHENTICATION` - Authentication
   * * `UTILITY` - Utility
   */
  category: CategoryEnum;
  /**
   * * `draft` - Draft
   * * `approved` - Approved
   * * `in_appeal` - In Appeal
   * * `pending` - Pending
   * * `rejected` - Rejected
   * * `pending_deletion` - Pending Deletion
   * * `deleted` - Deleted
   * * `disabled` - Disabled
   * * `submitted` - Submitted
   */
  status?: WhatsAppTemplateStatusEnum;
  rejectedReason?: string | null;
  isDeleted?: boolean;
  /** The ID of the WhatsApp Channel that the WhatsApp Template is for. */
  channel: SimpleChannel;
  isSample?: boolean;
  showInSandbox?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whatsAppTemplateReadProperties: s.Shape<WhatsAppTemplateRead> = {
  name: s.string(),
  language: languageEnumSchema,
  components: s.optional(s.unknown()),
  id: s.string(),
  category: categoryEnumSchema,
  status: s.optional(s.lazy(() => whatsAppTemplateStatusEnumSchema)),
  rejectedReason: s.optionalNullable(s.string()),
  isDeleted: s.optional(s.boolean()),
  channel: simpleChannelInternalSchema,
  isSample: s.optional(s.boolean()),
  showInSandbox: s.optional(s.boolean()),
  _keysMap: {
    rejectedReason: "rejected_reason",
    isDeleted: "is_deleted",
    isSample: "is_sample",
    showInSandbox: "show_in_sandbox",
  },
};

export const whatsAppTemplateReadInternalSchema: Schema<WhatsAppTemplateRead> =
  s.object<WhatsAppTemplateRead>(whatsAppTemplateReadProperties, { additionalProperties: s.json() });

export const whatsAppTemplateReadSchema: Schema<WhatsAppTemplateRead> = s.lazySchema(() =>
  s.object<WhatsAppTemplateRead>(
    {
      ...whatsAppTemplateReadProperties,
      name: s.string().check(s.maxLength(120)),
      channel: simpleChannelSchema,
    },
    { additionalProperties: s.json() },
  ),
);
