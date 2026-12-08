import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGroupSchema, type LinksGroup } from "./links-group.js";

export type GroupWithPAdmin = {
  title?: string;
  descript?: string;
  unsubscribelink?: string;
  optinconfirm?: string;
  pAdmin?: string;
  pgListAdd?: string;
  pgListEdit?: string;
  pgListDelete?: string;
  pgListHeaders?: string;
  pgListEmailaccount?: string;
  pgListBounce?: string;
  pgMessageAdd?: string;
  pgMessageEdit?: string;
  pgMessageDelete?: string;
  pgMessageSend?: string;
  pgContactAdd?: string;
  pgContactEdit?: string;
  pgContactDelete?: string;
  pgContactMerge?: string;
  pgContactImport?: string;
  pgContactApprove?: string;
  pgContactExport?: string;
  pgContactSync?: string;
  pgContactFilters?: string;
  pgContactActions?: string;
  pgContactFields?: string;
  pgUserAdd?: string;
  pgUserEdit?: string;
  pgUserDelete?: string;
  pgGroupAdd?: string;
  pgGroupEdit?: string;
  pgGroupDelete?: string;
  pgTemplateAdd?: string;
  pgTemplateEdit?: string;
  pgTemplateDelete?: string;
  pgPersonalizationAdd?: string;
  pgPersonalizationEdit?: string;
  pgPersonalizationDelete?: string;
  pgAutomationManage?: string;
  pgFormEdit?: string;
  pgReportsCampaign?: string;
  pgReportsList?: string;
  pgReportsUser?: string;
  pgReportsTrend?: string;
  pgStartupReports?: string;
  pgStartupGettingstarted?: string;
  pgDeal?: string;
  pgDealDelete?: string;
  pgDealReassign?: string;
  pgDealGroupAdd?: string;
  pgDealGroupEdit?: string;
  pgDealGroupDelete?: string;
  pgSavedResponsesManage?: string;
  sdate?: string;
  reqApproval?: string;
  reqApproval1St?: string;
  reqApprovalNotify?: string;
  socialdata?: string;
  links?: LinksGroup;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupWithPAdminSchema: Schema<GroupWithPAdmin> = s.object<GroupWithPAdmin>(
  {
    title: s.optional(s.string()),
    descript: s.optional(s.string()),
    unsubscribelink: s.optional(s.string()),
    optinconfirm: s.optional(s.string()),
    pAdmin: s.optional(s.string()),
    pgListAdd: s.optional(s.string()),
    pgListEdit: s.optional(s.string()),
    pgListDelete: s.optional(s.string()),
    pgListHeaders: s.optional(s.string()),
    pgListEmailaccount: s.optional(s.string()),
    pgListBounce: s.optional(s.string()),
    pgMessageAdd: s.optional(s.string()),
    pgMessageEdit: s.optional(s.string()),
    pgMessageDelete: s.optional(s.string()),
    pgMessageSend: s.optional(s.string()),
    pgContactAdd: s.optional(s.string()),
    pgContactEdit: s.optional(s.string()),
    pgContactDelete: s.optional(s.string()),
    pgContactMerge: s.optional(s.string()),
    pgContactImport: s.optional(s.string()),
    pgContactApprove: s.optional(s.string()),
    pgContactExport: s.optional(s.string()),
    pgContactSync: s.optional(s.string()),
    pgContactFilters: s.optional(s.string()),
    pgContactActions: s.optional(s.string()),
    pgContactFields: s.optional(s.string()),
    pgUserAdd: s.optional(s.string()),
    pgUserEdit: s.optional(s.string()),
    pgUserDelete: s.optional(s.string()),
    pgGroupAdd: s.optional(s.string()),
    pgGroupEdit: s.optional(s.string()),
    pgGroupDelete: s.optional(s.string()),
    pgTemplateAdd: s.optional(s.string()),
    pgTemplateEdit: s.optional(s.string()),
    pgTemplateDelete: s.optional(s.string()),
    pgPersonalizationAdd: s.optional(s.string()),
    pgPersonalizationEdit: s.optional(s.string()),
    pgPersonalizationDelete: s.optional(s.string()),
    pgAutomationManage: s.optional(s.string()),
    pgFormEdit: s.optional(s.string()),
    pgReportsCampaign: s.optional(s.string()),
    pgReportsList: s.optional(s.string()),
    pgReportsUser: s.optional(s.string()),
    pgReportsTrend: s.optional(s.string()),
    pgStartupReports: s.optional(s.string()),
    pgStartupGettingstarted: s.optional(s.string()),
    pgDeal: s.optional(s.string()),
    pgDealDelete: s.optional(s.string()),
    pgDealReassign: s.optional(s.string()),
    pgDealGroupAdd: s.optional(s.string()),
    pgDealGroupEdit: s.optional(s.string()),
    pgDealGroupDelete: s.optional(s.string()),
    pgSavedResponsesManage: s.optional(s.string()),
    sdate: s.optional(s.string()),
    reqApproval: s.optional(s.string()),
    reqApproval1St: s.optional(s.string()),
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
