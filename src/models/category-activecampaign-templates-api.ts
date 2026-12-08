import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategoryActivecampaignTemplatesApi = {
  AccountUpdate: "ACCOUNT_UPDATE",
  AlertUpdate: "ALERT_UPDATE",
  AppointmentUpdate: "APPOINTMENT_UPDATE",
  Authentication: "AUTHENTICATION",
  AutoReply: "AUTO_REPLY",
  IssueResolution: "ISSUE_RESOLUTION",
  Marketing: "MARKETING",
  Otp: "OTP",
  PaymentUpdate: "PAYMENT_UPDATE",
  PersonalFinanceUpdate: "PERSONAL_FINANCE_UPDATE",
  ReservationUpdate: "RESERVATION_UPDATE",
  ShippingUpdate: "SHIPPING_UPDATE",
  TicketUpdate: "TICKET_UPDATE",
  Transactional: "TRANSACTIONAL",
  TransportationUpdate: "TRANSPORTATION_UPDATE",
  Utility: "UTILITY",
} as const;
export type CategoryActivecampaignTemplatesApi =
  | (typeof CategoryActivecampaignTemplatesApi)[keyof typeof CategoryActivecampaignTemplatesApi]
  | (string & {});

export const categoryActivecampaignTemplatesApiSchema: EnumSchema<CategoryActivecampaignTemplatesApi> =
  s.enumOf<CategoryActivecampaignTemplatesApi>(CategoryActivecampaignTemplatesApi);
