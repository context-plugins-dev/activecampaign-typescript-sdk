import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Group = {
  /** Title of the group to be created */
  title: string;
  /** Group description */
  descript?: string;
  /** Permission for adding messages @default false */
  pgMessageAdd?: boolean;
  /** Whether or not to force unsubscribe links @default false */
  unsubscribelink?: boolean;
  /** Whether or not to force optin confirm for this group @default false */
  optinconfirm?: boolean;
  /** Permission for adding lists @default false */
  pgListAdd?: boolean;
  /** Permission for editing lists @default false */
  pgListEdit?: boolean;
  /** Permission for deleting lists @default false */
  pgListDelete?: boolean;
  /** Permission for managing custom email headers @default false */
  pgListHeaders?: boolean;
  /** Permission for managing Unsubscribe By Email @default false */
  pgListEmailaccount?: boolean;
  /** Permission for accessing list bounce settings @default false */
  pgListBounce?: boolean;
  /** Permission for editing messages @default false */
  pgMessageEdit?: boolean;
  /** Permission for deleting messages @default false */
  pgMessageDelete?: boolean;
  /** Permission for sending messages @default false */
  pgMessageSend?: boolean;
  /** Permission for adding contacts @default false */
  pgContactAdd?: boolean;
  /** Permission for editing contacts @default false */
  pgContactEdit?: boolean;
  /** Permission for deleting contacts @default false */
  pgContactDelete?: boolean;
  /** Permission for merging contacts @default false */
  pgContactMerge?: boolean;
  /** Permission for importing contacts @default false */
  pgContactImport?: boolean;
  /** Permission for approving contacts @default false */
  pgContactApprove?: boolean;
  /** Permission for exporting contacts @default false */
  pgContactExport?: boolean;
  /** Permission for syncing contacts @default false */
  pgContactSync?: boolean;
  /** Permission for managing contact list segments @default false */
  pgContactFilters?: boolean;
  /** Permission for managing contact actions @default false */
  pgContactActions?: boolean;
  /** Permission for managing contact custom fields @default false */
  pgContactFields?: boolean;
  /** Permission for adding users @default false */
  pgUserAdd?: boolean;
  /** Permission for editing users @default false */
  pgUserEdit?: boolean;
  /** Permission for deleting users @default false */
  pgUserDelete?: boolean;
  /** Permission for adding groups @default false */
  pgGroupAdd?: boolean;
  /** Permission for editing groups @default false */
  pgGroupEdit?: boolean;
  /** Permission for deleting groups @default false */
  pgGroupDelete?: boolean;
  /** Permission for adding templates @default false */
  pgTemplateAdd?: boolean;
  /** Permission for editing templates @default false */
  pgTemplateEdit?: boolean;
  /** Permission for deleting templates @default false */
  pgTemplateDelete?: boolean;
  /** Permission for adding personalization tags @default false */
  pgPersonalizationAdd?: boolean;
  /** Permission for editing personalization tags @default false */
  pgPersonalizationEdit?: boolean;
  /** Permission for deleting personalization tags @default false */
  pgPersonalizationDelete?: boolean;
  /** @default false */
  pgAutomationManage?: boolean;
  /** Permission for editing subscription forms @default false */
  pgFormEdit?: boolean;
  /** Permission for viewing campaign reports @default false */
  pgReportsCampaign?: boolean;
  /** Permission for viewing list reports @default false */
  pgReportsList?: boolean;
  /** Permission for viewing user reports @default false */
  pgReportsUser?: boolean;
  /**
   * Campaign ID of last campaign report viewed to decide whether to show link on startup
   *
   * @default false
   */
  pgStartupReports?: boolean;
  /** Permission for viewing trend reports @default false */
  pgReportsTrend?: boolean;
  /** Whether or not to show the "getting started" tutorial on overview page @default false */
  pgStartupGettingstarted?: boolean;
  /** Permission for viewing deals @default false */
  pgDeal?: boolean;
  /** Permission for deleting deals @default false */
  pgDealDelete?: boolean;
  /** Permission for reassigning deals @default false */
  pgDealReassign?: boolean;
  /** Permission for adding deal groups @default false */
  pgDealGroupAdd?: boolean;
  /** Permission for editing deal groups @default false */
  pgDealGroupEdit?: boolean;
  /** Permission for deleting deals groups @default false */
  pgDealGroupDelete?: boolean;
  /** Permission for managing saved responses @default false */
  pgSavedResponsesManage?: boolean;
  /** Permission for managing tags @default false */
  pgTagManage?: boolean;
  /** Whether or not this group requires all campaigns to be approved @default false */
  reqApproval?: boolean;
  /** Whether or not this group requires first campaign to be approved @default false */
  reqApproval1St?: boolean;
  /** Who to notify for approval related issues (email) */
  reqApprovalNotify?: string;
  /** Whether or not to show social links in campaigns sent from this group @default false */
  socialdata?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    title: s.string(),
    descript: s.optional(s.string()),
    pgMessageAdd: s.defaulted(s.boolean(), false),
    unsubscribelink: s.defaulted(s.boolean(), false),
    optinconfirm: s.defaulted(s.boolean(), false),
    pgListAdd: s.defaulted(s.boolean(), false),
    pgListEdit: s.defaulted(s.boolean(), false),
    pgListDelete: s.defaulted(s.boolean(), false),
    pgListHeaders: s.defaulted(s.boolean(), false),
    pgListEmailaccount: s.defaulted(s.boolean(), false),
    pgListBounce: s.defaulted(s.boolean(), false),
    pgMessageEdit: s.defaulted(s.boolean(), false),
    pgMessageDelete: s.defaulted(s.boolean(), false),
    pgMessageSend: s.defaulted(s.boolean(), false),
    pgContactAdd: s.defaulted(s.boolean(), false),
    pgContactEdit: s.defaulted(s.boolean(), false),
    pgContactDelete: s.defaulted(s.boolean(), false),
    pgContactMerge: s.defaulted(s.boolean(), false),
    pgContactImport: s.defaulted(s.boolean(), false),
    pgContactApprove: s.defaulted(s.boolean(), false),
    pgContactExport: s.defaulted(s.boolean(), false),
    pgContactSync: s.defaulted(s.boolean(), false),
    pgContactFilters: s.defaulted(s.boolean(), false),
    pgContactActions: s.defaulted(s.boolean(), false),
    pgContactFields: s.defaulted(s.boolean(), false),
    pgUserAdd: s.defaulted(s.boolean(), false),
    pgUserEdit: s.defaulted(s.boolean(), false),
    pgUserDelete: s.defaulted(s.boolean(), false),
    pgGroupAdd: s.defaulted(s.boolean(), false),
    pgGroupEdit: s.defaulted(s.boolean(), false),
    pgGroupDelete: s.defaulted(s.boolean(), false),
    pgTemplateAdd: s.defaulted(s.boolean(), false),
    pgTemplateEdit: s.defaulted(s.boolean(), false),
    pgTemplateDelete: s.defaulted(s.boolean(), false),
    pgPersonalizationAdd: s.defaulted(s.boolean(), false),
    pgPersonalizationEdit: s.defaulted(s.boolean(), false),
    pgPersonalizationDelete: s.defaulted(s.boolean(), false),
    pgAutomationManage: s.defaulted(s.boolean(), false),
    pgFormEdit: s.defaulted(s.boolean(), false),
    pgReportsCampaign: s.defaulted(s.boolean(), false),
    pgReportsList: s.defaulted(s.boolean(), false),
    pgReportsUser: s.defaulted(s.boolean(), false),
    pgStartupReports: s.defaulted(s.boolean(), false),
    pgReportsTrend: s.defaulted(s.boolean(), false),
    pgStartupGettingstarted: s.defaulted(s.boolean(), false),
    pgDeal: s.defaulted(s.boolean(), false),
    pgDealDelete: s.defaulted(s.boolean(), false),
    pgDealReassign: s.defaulted(s.boolean(), false),
    pgDealGroupAdd: s.defaulted(s.boolean(), false),
    pgDealGroupEdit: s.defaulted(s.boolean(), false),
    pgDealGroupDelete: s.defaulted(s.boolean(), false),
    pgSavedResponsesManage: s.defaulted(s.boolean(), false),
    pgTagManage: s.defaulted(s.boolean(), false),
    reqApproval: s.defaulted(s.boolean(), false),
    reqApproval1St: s.defaulted(s.boolean(), false),
    reqApprovalNotify: s.optional(s.string()),
    socialdata: s.defaulted(s.boolean(), false),
    _keysMap: {
      pgUserAdd: "pg_user_add",
      pgUserEdit: "pg_user_edit",
      pgUserDelete: "pg_user_delete",
      reqApproval1St: "reqApproval1st",
    },
  },
  { additionalProperties: s.json() },
);
