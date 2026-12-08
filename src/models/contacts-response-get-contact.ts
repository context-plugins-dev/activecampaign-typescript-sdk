import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactAutomationSchema, type ContactAutomation } from "./contact-automation.js";
import {
  contactContactsResponseGetContactSchema,
  type ContactContactsResponseGetContact,
} from "./contact-contacts-response-get-contact.js";
import { contactListSchema, type ContactList } from "./contact-list.js";
import { dealSchema, type Deal } from "./deal.js";
import {
  fieldValueContactsResponseSchema,
  type FieldValueContactsResponse,
} from "./field-value-contacts-response.js";
import { geoAddressSchema, type GeoAddress } from "./geo-address.js";
import { geoIpSchema, type GeoIp } from "./geo-ip.js";

export type ContactsResponseGetContact = {
  contactAutomations?: ContactAutomation[];
  contactLists?: ContactList[];
  deals?: Deal[];
  fieldValues?: FieldValueContactsResponse[];
  geoAddresses?: GeoAddress[];
  geoIps?: GeoIp[];
  contact?: ContactContactsResponseGetContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsResponseGetContactSchema: Schema<ContactsResponseGetContact> =
  s.object<ContactsResponseGetContact>(
    {
      contactAutomations: s.optional(s.array(s.lazy(() => contactAutomationSchema))),
      contactLists: s.optional(s.array(s.lazy(() => contactListSchema))),
      deals: s.optional(s.array(s.lazy(() => dealSchema))),
      fieldValues: s.optional(s.array(s.lazy(() => fieldValueContactsResponseSchema))),
      geoAddresses: s.optional(s.array(s.lazy(() => geoAddressSchema))),
      geoIps: s.optional(s.array(s.lazy(() => geoIpSchema))),
      contact: s.optional(s.lazy(() => contactContactsResponseGetContactSchema)),
    },
    { additionalProperties: s.json() },
  );
