import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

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
export const CategoryEnum = {
  AccountUpdate: "ACCOUNT_UPDATE",
  PaymentUpdate: "PAYMENT_UPDATE",
  PersonalFinanceUpdate: "PERSONAL_FINANCE_UPDATE",
  ShippingUpdate: "SHIPPING_UPDATE",
  ReservationUpdate: "RESERVATION_UPDATE",
  IssueResolution: "ISSUE_RESOLUTION",
  AppointmentUpdate: "APPOINTMENT_UPDATE",
  TransportationUpdate: "TRANSPORTATION_UPDATE",
  TicketUpdate: "TICKET_UPDATE",
  AlertUpdate: "ALERT_UPDATE",
  AutoReply: "AUTO_REPLY",
  Transactional: "TRANSACTIONAL",
  Marketing: "MARKETING",
  Otp: "OTP",
  Authentication: "AUTHENTICATION",
  Utility: "UTILITY",
} as const;
export type CategoryEnum = (typeof CategoryEnum)[keyof typeof CategoryEnum] | (string & {});

export const categoryEnumSchema: EnumSchema<CategoryEnum> = s.enumOf<CategoryEnum>(CategoryEnum);
