import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGroupSchema, type LinksGroup } from "./links-group.js";

export type GroupGroupsResponseUpdateAGroup = {
  title?: string;
  descript?: string;
  unsubscribelink?: string;
  optinconfirm?: string;
  pAdmin?: string;
  /** @default 0 */
  pgListAdd?: number;
  /** @default 0 */
  pgListEdit?: number;
  /** @default 0 */
  pgListDelete?: number;
  /** @default 0 */
  pgListHeaders?: number;
  /** @default 0 */
  pgListEmailaccount?: number;
  /** @default 0 */
  pgListBounce?: number;
  /** @default 0 */
  pgMessageAdd?: number;
  /** @default 0 */
  pgMessageEdit?: number;
  /** @default 0 */
  pgMessageDelete?: number;
  /** @default 0 */
  pgMessageSend?: number;
  /** @default 0 */
  pgContactAdd?: number;
  /** @default 0 */
  pgContactEdit?: number;
  /** @default 0 */
  pgContactDelete?: number;
  /** @default 0 */
  pgContactMerge?: number;
  /** @default 0 */
  pgContactImport?: number;
  /** @default 0 */
  pgContactApprove?: number;
  /** @default 0 */
  pgContactExport?: number;
  /** @default 0 */
  pgContactSync?: number;
  /** @default 0 */
  pgContactFilters?: number;
  /** @default 0 */
  pgContactActions?: number;
  /** @default 0 */
  pgContactFields?: number;
  pgUserAdd?: string;
  pgUserEdit?: string;
  pgUserDelete?: string;
  /** @default 0 */
  pgGroupAdd?: number;
  /** @default 0 */
  pgGroupEdit?: number;
  /** @default 0 */
  pgGroupDelete?: number;
  /** @default 0 */
  pgTemplateAdd?: number;
  /** @default 0 */
  pgTemplateEdit?: number;
  /** @default 0 */
  pgTemplateDelete?: number;
  /** @default 0 */
  pgPersonalizationAdd?: number;
  /** @default 0 */
  pgPersonalizationEdit?: number;
  /** @default 0 */
  pgPersonalizationDelete?: number;
  /** @default 0 */
  pgAutomationManage?: number;
  /** @default 0 */
  pgFormEdit?: number;
  /** @default 0 */
  pgReportsCampaign?: number;
  /** @default 0 */
  pgReportsList?: number;
  /** @default 0 */
  pgReportsUser?: number;
  /** @default 0 */
  pgReportsTrend?: number;
  /** @default 0 */
  pgStartupReports?: number;
  /** @default 0 */
  pgStartupGettingstarted?: number;
  /** @default 0 */
  pgDeal?: number;
  /** @default 0 */
  pgDealDelete?: number;
  /** @default 0 */
  pgDealReassign?: number;
  /** @default 0 */
  pgDealGroupAdd?: number;
  /** @default 0 */
  pgDealGroupEdit?: number;
  /** @default 0 */
  pgDealGroupDelete?: number;
  /** @default 0 */
  pgSavedResponsesManage?: number;
  sdate?: string;
  /** @default 0 */
  reqApproval?: number;
  /** @default 0 */
  reqApproval1St?: number;
  reqApprovalNotify?: string;
  socialdata?: string;
  links?: LinksGroup;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupGroupsResponseUpdateAGroupSchema: Schema<GroupGroupsResponseUpdateAGroup> =
  s.object<GroupGroupsResponseUpdateAGroup>(
    {
      title: s.optional(s.string()),
      descript: s.optional(s.string()),
      unsubscribelink: s.optional(s.string()),
      optinconfirm: s.optional(s.string()),
      pAdmin: s.optional(s.string()),
      pgListAdd: s.defaulted(s.int(), 0),
      pgListEdit: s.defaulted(s.int(), 0),
      pgListDelete: s.defaulted(s.int(), 0),
      pgListHeaders: s.defaulted(s.int(), 0),
      pgListEmailaccount: s.defaulted(s.int(), 0),
      pgListBounce: s.defaulted(s.int(), 0),
      pgMessageAdd: s.defaulted(s.int(), 0),
      pgMessageEdit: s.defaulted(s.int(), 0),
      pgMessageDelete: s.defaulted(s.int(), 0),
      pgMessageSend: s.defaulted(s.int(), 0),
      pgContactAdd: s.defaulted(s.int(), 0),
      pgContactEdit: s.defaulted(s.int(), 0),
      pgContactDelete: s.defaulted(s.int(), 0),
      pgContactMerge: s.defaulted(s.int(), 0),
      pgContactImport: s.defaulted(s.int(), 0),
      pgContactApprove: s.defaulted(s.int(), 0),
      pgContactExport: s.defaulted(s.int(), 0),
      pgContactSync: s.defaulted(s.int(), 0),
      pgContactFilters: s.defaulted(s.int(), 0),
      pgContactActions: s.defaulted(s.int(), 0),
      pgContactFields: s.defaulted(s.int(), 0),
      pgUserAdd: s.optional(s.string()),
      pgUserEdit: s.optional(s.string()),
      pgUserDelete: s.optional(s.string()),
      pgGroupAdd: s.defaulted(s.int(), 0),
      pgGroupEdit: s.defaulted(s.int(), 0),
      pgGroupDelete: s.defaulted(s.int(), 0),
      pgTemplateAdd: s.defaulted(s.int(), 0),
      pgTemplateEdit: s.defaulted(s.int(), 0),
      pgTemplateDelete: s.defaulted(s.int(), 0),
      pgPersonalizationAdd: s.defaulted(s.int(), 0),
      pgPersonalizationEdit: s.defaulted(s.int(), 0),
      pgPersonalizationDelete: s.defaulted(s.int(), 0),
      pgAutomationManage: s.defaulted(s.int(), 0),
      pgFormEdit: s.defaulted(s.int(), 0),
      pgReportsCampaign: s.defaulted(s.int(), 0),
      pgReportsList: s.defaulted(s.int(), 0),
      pgReportsUser: s.defaulted(s.int(), 0),
      pgReportsTrend: s.defaulted(s.int(), 0),
      pgStartupReports: s.defaulted(s.int(), 0),
      pgStartupGettingstarted: s.defaulted(s.int(), 0),
      pgDeal: s.defaulted(s.int(), 0),
      pgDealDelete: s.defaulted(s.int(), 0),
      pgDealReassign: s.defaulted(s.int(), 0),
      pgDealGroupAdd: s.defaulted(s.int(), 0),
      pgDealGroupEdit: s.defaulted(s.int(), 0),
      pgDealGroupDelete: s.defaulted(s.int(), 0),
      pgSavedResponsesManage: s.defaulted(s.int(), 0),
      sdate: s.optional(s.string()),
      reqApproval: s.defaulted(s.int(), 0),
      reqApproval1St: s.defaulted(s.int(), 0),
      reqApprovalNotify: s.optional(s.string()),
      socialdata: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksGroupSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        pAdmin: "p_admin",
        pgUserAdd: "pg_user_add",
        pgUserEdit: "pg_user_edit",
        pgUserDelete: "pg_user_delete",
        reqApproval1St: "reqApproval1st",
      },
    },
    { additionalProperties: s.json() },
  );
