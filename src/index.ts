export { ActivecampaignClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Accounts } from "./resources/accounts.js";
export { Addresses } from "./resources/addresses.js";
export { Ai } from "./resources/ai.js";
export { AiCustomizationDocuments } from "./resources/ai-customization-documents.js";
export { AiCustomizationInstructions } from "./resources/ai-customization-instructions.js";
export { AiCustomizationProfiles } from "./resources/ai-customization-profiles.js";
export { Automations } from "./resources/automations.js";
export { BrandingApi } from "./resources/branding-api.js";
export { Broadcasts } from "./resources/broadcasts.js";
export { BulkImport } from "./resources/bulk-import.js";
export { Calendars } from "./resources/calendars.js";
export { Campaigns } from "./resources/campaigns.js";
export { ChildAccountSnapshots } from "./resources/child-account-snapshots.js";
export { ChildAccounts } from "./resources/child-accounts.js";
export { Contacts } from "./resources/contacts.js";
export { Conversations } from "./resources/conversations.js";
export { CountHistory } from "./resources/count-history.js";
export { Credits } from "./resources/credits.js";
export { CrmReporting } from "./resources/crm-reporting.js";
export { CrmSync } from "./resources/crm-sync.js";
export { CrmSyncSettings } from "./resources/crm-sync-settings.js";
export { CustomObjects } from "./resources/custom-objects.js";
export { Deals } from "./resources/deals.js";
export { Ecommerce } from "./resources/ecommerce.js";
export { Event } from "./resources/event.js";
export { EventTrackingApi } from "./resources/event-tracking-api.js";
export { Failures } from "./resources/failures.js";
export { Fields } from "./resources/fields.js";
export { Files } from "./resources/files.js";
export { Flows } from "./resources/flows.js";
export { Forms } from "./resources/forms.js";
export { Groups } from "./resources/groups.js";
export { InsightCards } from "./resources/insight-cards.js";
export { Lists } from "./resources/lists.js";
export { Locales } from "./resources/locales.js";
export { MatchAll } from "./resources/match-all.js";
export { MatchOne } from "./resources/match-one.js";
export { Messages } from "./resources/messages.js";
export { Metrics } from "./resources/metrics.js";
export { MostRecentCountHistory } from "./resources/most-recent-count-history.js";
export { Notes } from "./resources/notes.js";
export { Other } from "./resources/other.js";
export { Personalizations } from "./resources/personalizations.js";
export { Recipients } from "./resources/recipients.js";
export { SavedResponses } from "./resources/saved-responses.js";
export { SavedSegmentSummaries } from "./resources/saved-segment-summaries.js";
export { Scores } from "./resources/scores.js";
export { Segments } from "./resources/segments.js";
export { SiteTrackingApi } from "./resources/site-tracking-api.js";
export { Tags } from "./resources/tags.js";
export { Tasks } from "./resources/tasks.js";
export { TemplateApi } from "./resources/template-api.js";
export { Templates } from "./resources/templates.js";
export { Users } from "./resources/users.js";
export { Webhooks } from "./resources/webhooks.js";

export { aiBroadcastRequestSchema, type AiBroadcastRequest } from "./models/ai-broadcast-request.js";
export { aiBroadcastResponseSchema, type AiBroadcastResponse } from "./models/ai-broadcast-response.js";
export { aiBroadcastStatusSchema, type AiBroadcastStatus } from "./models/ai-broadcast-status.js";
export {
  aiBroadcastUpdateRequestSchema,
  type AiBroadcastUpdateRequest,
} from "./models/ai-broadcast-update-request.js";
export {
  aiCustomizationsPaginationMetadataSchema,
  type AiCustomizationsPaginationMetadata,
} from "./models/ai-customizations-pagination-metadata.js";
export {
  am2CreateSnapshotRequestSchema,
  type Am2CreateSnapshotRequest,
} from "./models/am2-create-snapshot-request.js";
export {
  am2GetSnapshotsResponseSchema,
  type Am2GetSnapshotsResponse,
} from "./models/am2-get-snapshots-response.js";
export { am2SnapshotResponseSchema, type Am2SnapshotResponse } from "./models/am2-snapshot-response.js";
export { acceptedSchema, type Accepted } from "./models/accepted.js";
export { accountSchema, type Account } from "./models/account.js";
export {
  accountCloningStatusListPaginationSchema,
  type AccountCloningStatusListPagination,
} from "./models/account-cloning-status-list-pagination.js";
export {
  accountCloningStatusListResponseSchema,
  type AccountCloningStatusListResponse,
} from "./models/account-cloning-status-list-response.js";
export {
  accountCloningStatusResponseSchema,
  type AccountCloningStatusResponse,
} from "./models/account-cloning-status-response.js";
export { accountContactSchema, type AccountContact } from "./models/account-contact.js";
export {
  accountContactAccountContactsResponseSchema,
  type AccountContactAccountContactsResponse,
} from "./models/account-contact-account-contacts-response.js";
export {
  accountContactWithCreatedTimestampSchema,
  type AccountContactWithCreatedTimestamp,
} from "./models/account-contact-with-created-timestamp.js";
export {
  accountContacts404ErrorSchema,
  type AccountContacts404Error,
} from "./models/account-contacts404-error.js";
export {
  accountContacts404ErrorModelSchema,
  type AccountContacts404ErrorModel,
} from "./models/account-contacts404-error-model.js";
export {
  accountContacts422ErrorSchema,
  type AccountContacts422Error,
} from "./models/account-contacts422-error.js";
export {
  accountContacts422ErrorCreateAnAccount1Schema,
  type AccountContacts422ErrorCreateAnAccount1,
} from "./models/account-contacts422-error-create-an-account1.js";
export {
  accountContactsRequestSchema,
  type AccountContactsRequest,
} from "./models/account-contacts-request.js";
export {
  accountContactsResponseSchema,
  type AccountContactsResponse,
} from "./models/account-contacts-response.js";
export {
  accountContactsResponseCreateAnAccount1Schema,
  type AccountContactsResponseCreateAnAccount1,
} from "./models/account-contacts-response-create-an-account1.js";
export {
  accountContactsResponseListAllAssociations1Schema,
  type AccountContactsResponseListAllAssociations1,
} from "./models/account-contacts-response-list-all-associations1.js";
export {
  accountContactsResponseRetrieveAnAssociationSchema,
  type AccountContactsResponseRetrieveAnAssociation,
} from "./models/account-contacts-response-retrieve-an-association.js";
export {
  accountContactsResponseUpdateAnAssociation1Schema,
  type AccountContactsResponseUpdateAnAssociation1,
} from "./models/account-contacts-response-update-an-association1.js";
export {
  accountCustomFieldData404ErrorSchema,
  type AccountCustomFieldData404Error,
} from "./models/account-custom-field-data404-error.js";
export {
  accountCustomFieldData404ErrorModelSchema,
  type AccountCustomFieldData404ErrorModel,
} from "./models/account-custom-field-data404-error-model.js";
export {
  accountCustomFieldDataBulkCreateRequestSchema,
  type AccountCustomFieldDataBulkCreateRequest,
} from "./models/account-custom-field-data-bulk-create-request.js";
export {
  accountCustomFieldDataBulkCreateResponseSchema,
  type AccountCustomFieldDataBulkCreateResponse,
} from "./models/account-custom-field-data-bulk-create-response.js";
export {
  accountCustomFieldDataBulkUpdateRequestSchema,
  type AccountCustomFieldDataBulkUpdateRequest,
} from "./models/account-custom-field-data-bulk-update-request.js";
export {
  accountCustomFieldDataBulkUpdateResponseSchema,
  type AccountCustomFieldDataBulkUpdateResponse,
} from "./models/account-custom-field-data-bulk-update-response.js";
export {
  accountCustomFieldDataRequestSchema,
  type AccountCustomFieldDataRequest,
} from "./models/account-custom-field-data-request.js";
export {
  accountCustomFieldDataRequestUpdateACustomFieldValueSchema,
  type AccountCustomFieldDataRequestUpdateACustomFieldValue,
} from "./models/account-custom-field-data-request-update-acustom-field-value.js";
export {
  accountCustomFieldDataResponseSchema,
  type AccountCustomFieldDataResponse,
} from "./models/account-custom-field-data-response.js";
export {
  accountCustomFieldDataResponseDeleteACustomFieldValueSchema,
  type AccountCustomFieldDataResponseDeleteACustomFieldValue,
} from "./models/account-custom-field-data-response-delete-acustom-field-value.js";
export {
  accountCustomFieldDataResponseListAllCustomFieldValues2Schema,
  type AccountCustomFieldDataResponseListAllCustomFieldValues2,
} from "./models/account-custom-field-data-response-list-all-custom-field-values2.js";
export {
  accountCustomFieldDataResponseRetrieveACustomFieldValueSchema,
  type AccountCustomFieldDataResponseRetrieveACustomFieldValue,
} from "./models/account-custom-field-data-response-retrieve-acustom-field-value.js";
export {
  accountCustomFieldDataResponseUpdateACustomFieldValueSchema,
  type AccountCustomFieldDataResponseUpdateACustomFieldValue,
} from "./models/account-custom-field-data-response-update-acustom-field-value.js";
export {
  accountCustomFieldDatumSchema,
  type AccountCustomFieldDatum,
} from "./models/account-custom-field-datum.js";
export {
  accountCustomFieldDatumAccountCustomFieldDataRequestSchema,
  type AccountCustomFieldDatumAccountCustomFieldDataRequest,
} from "./models/account-custom-field-datum-account-custom-field-data-request.js";
export {
  accountCustomFieldDatumAccountCustomFieldDataResponseSchema,
  type AccountCustomFieldDatumAccountCustomFieldDataResponse,
} from "./models/account-custom-field-datum-account-custom-field-data-response.js";
export {
  accountCustomFieldDatumWithIdSchema,
  type AccountCustomFieldDatumWithId,
} from "./models/account-custom-field-datum-with-id.js";
export {
  accountCustomFieldMeta404ErrorSchema,
  type AccountCustomFieldMeta404Error,
} from "./models/account-custom-field-meta404-error.js";
export {
  accountCustomFieldMeta404ErrorModelSchema,
  type AccountCustomFieldMeta404ErrorModel,
} from "./models/account-custom-field-meta404-error-model.js";
export {
  accountCustomFieldMetaRequestSchema,
  type AccountCustomFieldMetaRequest,
} from "./models/account-custom-field-meta-request.js";
export {
  accountCustomFieldMetaRequestUpdateACustomFieldSchema,
  type AccountCustomFieldMetaRequestUpdateACustomField,
} from "./models/account-custom-field-meta-request-update-acustom-field.js";
export {
  accountCustomFieldMetaResponseSchema,
  type AccountCustomFieldMetaResponse,
} from "./models/account-custom-field-meta-response.js";
export {
  accountCustomFieldMetaResponseDeleteACustomFieldSchema,
  type AccountCustomFieldMetaResponseDeleteACustomField,
} from "./models/account-custom-field-meta-response-delete-acustom-field.js";
export {
  accountCustomFieldMetaResponseListAllCustomFieldsMetaSchema,
  type AccountCustomFieldMetaResponseListAllCustomFieldsMeta,
} from "./models/account-custom-field-meta-response-list-all-custom-fields-meta.js";
export {
  accountCustomFieldMetumSchema,
  type AccountCustomFieldMetum,
} from "./models/account-custom-field-metum.js";
export {
  accountCustomFieldMetumAccountCustomFieldMetaRequestSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaRequest,
} from "./models/account-custom-field-metum-account-custom-field-meta-request.js";
export {
  accountCustomFieldMetumAccountCustomFieldMetaResponseSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaResponse,
} from "./models/account-custom-field-metum-account-custom-field-meta-response.js";
export {
  accountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMetaSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta,
} from "./models/account-custom-field-metum-account-custom-field-meta-response-list-all-custom-fields-meta.js";
export {
  accountForSnapshotResponseSchema,
  type AccountForSnapshotResponse,
} from "./models/account-for-snapshot-response.js";
export {
  accountAccountsNotesResponseSchema,
  type AccountAccountsNotesResponse,
} from "./models/account-accounts-notes-response.js";
export {
  accountAccountsNotesResponseUpdateAAccountNoteSchema,
  type AccountAccountsNotesResponseUpdateAAccountNote,
} from "./models/account-accounts-notes-response-update-aaccount-note.js";
export {
  accountAccountsRequestSchema,
  type AccountAccountsRequest,
} from "./models/account-accounts-request.js";
export {
  accountAccountsResponseSchema,
  type AccountAccountsResponse,
} from "./models/account-accounts-response.js";
export {
  accountAccountsResponseRetrieveAnAccountSchema,
  type AccountAccountsResponseRetrieveAnAccount,
} from "./models/account-accounts-response-retrieve-an-account.js";
export { accounts422ErrorSchema, type Accounts422Error } from "./models/accounts422-error.js";
export {
  accounts422ErrorCreateAnAccountNewSchema,
  type Accounts422ErrorCreateAnAccountNew,
} from "./models/accounts422-error-create-an-account-new.js";
export {
  accountsBulkDeleteResponseSchema,
  type AccountsBulkDeleteResponse,
} from "./models/accounts-bulk-delete-response.js";
export { accountsNotesRequestSchema, type AccountsNotesRequest } from "./models/accounts-notes-request.js";
export { accountsNotesResponseSchema, type AccountsNotesResponse } from "./models/accounts-notes-response.js";
export {
  accountsNotesResponseUpdateAAccountNoteSchema,
  type AccountsNotesResponseUpdateAAccountNote,
} from "./models/accounts-notes-response-update-aaccount-note.js";
export { accountsRequestSchema, type AccountsRequest } from "./models/accounts-request.js";
export {
  accountsRequestUpdateAnAccountNewSchema,
  type AccountsRequestUpdateAnAccountNew,
} from "./models/accounts-request-update-an-account-new.js";
export { accountsResponseSchema, type AccountsResponse } from "./models/accounts-response.js";
export {
  accountsResponseCreateAnAccountNewSchema,
  type AccountsResponseCreateAnAccountNew,
} from "./models/accounts-response-create-an-account-new.js";
export {
  accountsResponseRetrieveAnAccountSchema,
  type AccountsResponseRetrieveAnAccount,
} from "./models/accounts-response-retrieve-an-account.js";
export { actionSchema, type Action } from "./models/action.js";
export {
  actionRequestMethodSchema,
  type ActionRequestMethod,
} from "./models/unions/action-request-method.js";
export {
  ActionRequestMethodEnum,
  actionRequestMethodEnumSchema,
} from "./models/action-request-method-enum.js";
export { actionActiondataSchema, type ActionActiondata } from "./models/action-actiondata.js";
export { actiondataSchema, type Actiondata } from "./models/actiondata.js";
export { actiondataFormSchema, type ActiondataForm } from "./models/actiondata-form.js";
export { additionalCriteriaDoSchema, type AdditionalCriteriaDo } from "./models/additional-criteria-do.js";
export {
  additionalCriteriaElementDoSchema,
  type AdditionalCriteriaElementDo,
} from "./models/additional-criteria-element-do.js";
export {
  additionalCriteriaRootDoSchema,
  type AdditionalCriteriaRootDo,
} from "./models/additional-criteria-root-do.js";
export { addressSchema, type Address } from "./models/address.js";
export { addressGroups404ErrorSchema, type AddressGroups404Error } from "./models/address-groups404-error.js";
export {
  addressGroups404ErrorDeleteAnAddressgroupSchema,
  type AddressGroups404ErrorDeleteAnAddressgroup,
} from "./models/address-groups404-error-delete-an-addressgroup.js";
export { addressLists404ErrorSchema, type AddressLists404Error } from "./models/address-lists404-error.js";
export {
  addressLists404ErrorDeleteAnAddresslistSchema,
  type AddressLists404ErrorDeleteAnAddresslist,
} from "./models/address-lists404-error-delete-an-addresslist.js";
export {
  addressAddressesResponseSchema,
  type AddressAddressesResponse,
} from "./models/address-addresses-response.js";
export {
  addressWithCompanyNameSchema,
  type AddressWithCompanyName,
} from "./models/address-with-company-name.js";
export { addresses404ErrorSchema, type Addresses404Error } from "./models/addresses404-error.js";
export {
  addresses404ErrorModelSchema,
  type Addresses404ErrorModel,
} from "./models/addresses404-error-model.js";
export { addressesRequestSchema, type AddressesRequest } from "./models/addresses-request.js";
export { addressesResponseSchema, type AddressesResponse } from "./models/addresses-response.js";
export {
  addressesResponseListAllAddressesSchema,
  type AddressesResponseListAllAddresses,
} from "./models/addresses-response-list-all-addresses.js";
export {
  addressesResponseRetrieveAnAddressSchema,
  type AddressesResponseRetrieveAnAddress,
} from "./models/addresses-response-retrieve-an-address.js";
export {
  addressesResponseUpdateAnAddressSchema,
  type AddressesResponseUpdateAnAddress,
} from "./models/addresses-response-update-an-address.js";
export { aggFieldDoSchema, type AggFieldDo } from "./models/agg-field-do.js";
export { aggregateDoSchema, type AggregateDo } from "./models/aggregate-do.js";
export { AggregateFieldOperator, aggregateFieldOperatorSchema } from "./models/aggregate-field-operator.js";
export {
  AggregateFieldTimeWithinUnit,
  aggregateFieldTimeWithinUnitSchema,
} from "./models/aggregate-field-time-within-unit.js";
export { allMessagesArrSchema, type AllMessagesArr } from "./models/all-messages-arr.js";
export {
  AnswerOptionsRenderEnum,
  answerOptionsRenderEnumSchema,
} from "./models/answer-options-render-enum.js";
export {
  answerPhoneDefaultCountrySchema,
  type AnswerPhoneDefaultCountry,
} from "./models/unions/answer-phone-default-country.js";
export {
  AnswerPhoneDefaultCountryEnum,
  answerPhoneDefaultCountryEnumSchema,
} from "./models/answer-phone-default-country-enum.js";
export { answerTypeSchema, type AnswerType } from "./models/unions/answer-type.js";
export { AnswerTypeEnum, answerTypeEnumSchema } from "./models/answer-type-enum.js";
export {
  apiAiCustomizationsV1ProfilesChildAccountsResponseSchema,
  type ApiAiCustomizationsV1ProfilesChildAccountsResponse,
} from "./models/api-ai-customizations-v1-profiles-child-accounts-response.js";
export { apiErrorResponseSchema, type ApiErrorResponse } from "./models/api-error-response.js";
export {
  apiErrorResponseErrorSchema,
  type ApiErrorResponseError,
} from "./models/api-error-response-error.js";
export { apiViolationSchema, type ApiViolation } from "./models/api-violation.js";
export { arraySchema, type Array } from "./models/array.js";
export {
  arrayAccountCustomFieldDataBulkUpdateRequestSchema,
  type ArrayAccountCustomFieldDataBulkUpdateRequest,
} from "./models/array-account-custom-field-data-bulk-update-request.js";
export {
  arrayActiveCampaignApiV3DealsApiSchema,
  type ArrayActiveCampaignApiV3DealsApi,
} from "./models/array-active-campaign-api-v3-deals-api.js";
export {
  arrayDealCustomFieldDataBulkUpdateRequestSchema,
  type ArrayDealCustomFieldDataBulkUpdateRequest,
} from "./models/array-deal-custom-field-data-bulk-update-request.js";
export {
  assignAccountsToProfileRequestSchema,
  type AssignAccountsToProfileRequest,
} from "./models/assign-accounts-to-profile-request.js";
export {
  assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsSchema,
  type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccounts,
} from "./models/assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts.js";
export {
  assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfSchema,
  type AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf,
} from "./models/unions/assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts-one-of.js";
export { assignedAccountsSchema, type AssignedAccounts } from "./models/unions/assigned-accounts.js";
export { attributesSchema, type Attributes } from "./models/attributes.js";
export { automationSchema, type Automation } from "./models/automation.js";
export { automationEntryCountSchema, type AutomationEntryCount } from "./models/automation-entry-count.js";
export {
  automationAutomationsResponseSchema,
  type AutomationAutomationsResponse,
} from "./models/automation-automations-response.js";
export { automationsResponseSchema, type AutomationsResponse } from "./models/automations-response.js";
export {
  automationsResponseGetAutomationsByIdSchema,
  type AutomationsResponseGetAutomationsById,
} from "./models/automations-response-get-automations-by-id.js";
export { BlankEnum, blankEnumSchema } from "./models/blank-enum.js";
export { bodyFileTypeSchema, type BodyFileType } from "./models/unions/body-file-type.js";
export { BodyFileTypeEnum, bodyFileTypeEnumSchema } from "./models/body-file-type-enum.js";
export { bodyTypeSchema, type BodyType } from "./models/unions/body-type.js";
export { borderSchema, type Border } from "./models/border.js";
export { bounceLogSchema, type BounceLog } from "./models/bounce-log.js";
export { brandingSchema, type Branding } from "./models/branding.js";
export {
  brandingBrandingsRequestSchema,
  type BrandingBrandingsRequest,
} from "./models/branding-brandings-request.js";
export { brandingsRequestSchema, type BrandingsRequest } from "./models/brandings-request.js";
export { brandingsResponseSchema, type BrandingsResponse } from "./models/brandings-response.js";
export {
  brandingsResponseBrandingsSchema,
  type BrandingsResponseBrandings,
} from "./models/brandings-response-brandings.js";
export {
  broadcastCreateRequestSchema,
  type BroadcastCreateRequest,
} from "./models/broadcast-create-request.js";
export { broadcastListSchema, type BroadcastList } from "./models/broadcast-list.js";
export { broadcastListResponseSchema, type BroadcastListResponse } from "./models/broadcast-list-response.js";
export {
  broadcastListsResponseSchema,
  type BroadcastListsResponse,
} from "./models/broadcast-lists-response.js";
export { broadcastMessageSchema, type BroadcastMessage } from "./models/broadcast-message.js";
export { broadcastMetricsSchema, type BroadcastMetrics } from "./models/broadcast-metrics.js";
export {
  broadcastMetricsResponseSchema,
  type BroadcastMetricsResponse,
} from "./models/broadcast-metrics-response.js";
export {
  broadcastUpdateRequestSchema,
  type BroadcastUpdateRequest,
} from "./models/broadcast-update-request.js";
export { buttonSchema, type Button } from "./models/button.js";
export { byTimeSchema, type ByTime } from "./models/by-time.js";
export { calendarSchema, type Calendar } from "./models/calendar.js";
export {
  calendarCalendarsRequestSchema,
  type CalendarCalendarsRequest,
} from "./models/calendar-calendars-request.js";
export {
  calendarCalendarsResponseSchema,
  type CalendarCalendarsResponse,
} from "./models/calendar-calendars-response.js";
export { calendarWithUseridSchema, type CalendarWithUserid } from "./models/calendar-with-userid.js";
export { calendars404ErrorSchema, type Calendars404Error } from "./models/calendars404-error.js";
export {
  calendars404ErrorListAllCalendarFeeds1Schema,
  type Calendars404ErrorListAllCalendarFeeds1,
} from "./models/calendars404-error-list-all-calendar-feeds1.js";
export { calendarsRequestSchema, type CalendarsRequest } from "./models/calendars-request.js";
export {
  calendarsRequestUpdateACalendarFeedSchema,
  type CalendarsRequestUpdateACalendarFeed,
} from "./models/calendars-request-update-acalendar-feed.js";
export { calendarsResponseSchema, type CalendarsResponse } from "./models/calendars-response.js";
export {
  calendarsResponseListAllCalendarFeedsSchema,
  type CalendarsResponseListAllCalendarFeeds,
} from "./models/calendars-response-list-all-calendar-feeds.js";
export {
  calendarsResponseListAllCalendarFeeds1Schema,
  type CalendarsResponseListAllCalendarFeeds1,
} from "./models/calendars-response-list-all-calendar-feeds1.js";
export { callbackSchema, type Callback } from "./models/callback.js";
export { campaignSchema, type Campaign } from "./models/campaign.js";
export { campaign400ErrorSchema, type Campaign400Error } from "./models/campaign400-error.js";
export {
  campaign400ErrorCreateCampaignSchema,
  type Campaign400ErrorCreateCampaign,
} from "./models/campaign400-error-create-campaign.js";
export { campaignRequestSchema, type CampaignRequest } from "./models/campaign-request.js";
export { campaignResponseSchema, type CampaignResponse } from "./models/campaign-response.js";
export {
  campaignCampaignsResponseSchema,
  type CampaignCampaignsResponse,
} from "./models/campaign-campaigns-response.js";
export { campaignsCopyResponseSchema, type CampaignsCopyResponse } from "./models/campaigns-copy-response.js";
export { campaignsEditRequestSchema, type CampaignsEditRequest } from "./models/campaigns-edit-request.js";
export {
  campaignsLinksResponseSchema,
  type CampaignsLinksResponse,
} from "./models/campaigns-links-response.js";
export { campaignsResponseSchema, type CampaignsResponse } from "./models/campaigns-response.js";
export {
  campaignsResponseRetrieveACampaignSchema,
  type CampaignsResponseRetrieveACampaign,
} from "./models/campaigns-response-retrieve-acampaign.js";
export { Category, categorySchema } from "./models/category.js";
export { CategoryEnum, categoryEnumSchema } from "./models/category-enum.js";
export {
  CategorySegmentsSavedSegmentSummariesApi,
  categorySegmentsSavedSegmentSummariesApiSchema,
} from "./models/category-segments-saved-segment-summaries-api.js";
export { cfieldSchema, type Cfield } from "./models/cfield.js";
export { cfieldFormSchema, type CfieldForm } from "./models/cfield-form.js";
export { Channel, channelSchema } from "./models/channel.js";
export { ChannelProviderEnum, channelProviderEnumSchema } from "./models/channel-provider-enum.js";
export { ChannelStatusEnum, channelStatusEnumSchema } from "./models/channel-status-enum.js";
export { ChannelTypeEnum, channelTypeEnumSchema } from "./models/channel-type-enum.js";
export { childAccountDataSchema, type ChildAccountData } from "./models/child-account-data.js";
export {
  childAccountListResponseSchema,
  type ChildAccountListResponse,
} from "./models/child-account-list-response.js";
export {
  childAccountProfileResponseSchema,
  type ChildAccountProfileResponse,
} from "./models/child-account-profile-response.js";
export { childAccountResponseSchema, type ChildAccountResponse } from "./models/child-account-response.js";
export {
  childAccountsPaginationMetadataSchema,
  type ChildAccountsPaginationMetadata,
} from "./models/child-accounts-pagination-metadata.js";
export { childAccountsProductSchema, type ChildAccountsProduct } from "./models/child-accounts-product.js";
export { colorPickerBrandKitSchema, type ColorPickerBrandKit } from "./models/color-picker-brand-kit.js";
export { colorsSchema, type Colors } from "./models/colors.js";
export { companyLocationSchema, type CompanyLocation } from "./models/company-location.js";
export { ComparisonEnum, comparisonEnumSchema } from "./models/comparison-enum.js";
export { conditionDoSchema, type ConditionDo } from "./models/condition-do.js";
export { conditionGroupDoSchema, type ConditionGroupDo } from "./models/condition-group-do.js";
export {
  conditionGroupDoSegmentsApiSchema,
  type ConditionGroupDoSegmentsApi,
} from "./models/condition-group-do-segments-api.js";
export {
  conditionGroupFieldDoSchema,
  type ConditionGroupFieldDo,
} from "./models/condition-group-field-do.js";
export { configSchema, type Config } from "./models/config.js";
export { configs404ErrorSchema, type Configs404Error } from "./models/configs404-error.js";
export {
  configs404ErrorSetConfigSchema,
  type Configs404ErrorSetConfig,
} from "./models/configs404-error-set-config.js";
export { configsResponseSchema, type ConfigsResponse } from "./models/configs-response.js";
export { connectionSchema, type Connection } from "./models/connection.js";
export {
  connectionActiveCampaignApiV3OtherApiSchema,
  type ConnectionActiveCampaignApiV3OtherApi,
} from "./models/connection-active-campaign-api-v3-other-api.js";
export {
  connectionConnectionsRequestSchema,
  type ConnectionConnectionsRequest,
} from "./models/connection-connections-request.js";
export {
  connectionConnectionsResponseSchema,
  type ConnectionConnectionsResponse,
} from "./models/connection-connections-response.js";
export {
  connectionConnectionsResponseListAllConnectionsSchema,
  type ConnectionConnectionsResponseListAllConnections,
} from "./models/connection-connections-response-list-all-connections.js";
export {
  connectionConnectionsResponseUpdateConnectionSchema,
  type ConnectionConnectionsResponseUpdateConnection,
} from "./models/connection-connections-response-update-connection.js";
export { connectionsRequestSchema, type ConnectionsRequest } from "./models/connections-request.js";
export {
  connectionsRequestUpdateConnectionSchema,
  type ConnectionsRequestUpdateConnection,
} from "./models/connections-request-update-connection.js";
export { connectionsResponseSchema, type ConnectionsResponse } from "./models/connections-response.js";
export {
  connectionsResponseListAllConnectionsSchema,
  type ConnectionsResponseListAllConnections,
} from "./models/connections-response-list-all-connections.js";
export {
  connectionsResponseUpdateConnectionSchema,
  type ConnectionsResponseUpdateConnection,
} from "./models/connections-response-update-connection.js";
export { contactSchema, type Contact } from "./models/contact.js";
export { contactCreateFailSchema, type ContactCreateFail } from "./models/contact-create-fail.js";
export { contactSyncRequestSchema, type ContactSyncRequest } from "./models/contact-sync-request.js";
export { contactSyncResponseSchema, type ContactSyncResponse } from "./models/contact-sync-response.js";
export { contactAutomationSchema, type ContactAutomation } from "./models/contact-automation.js";
export {
  contactAutomationContactAutomationsRequestSchema,
  type ContactAutomationContactAutomationsRequest,
} from "./models/contact-automation-contact-automations-request.js";
export {
  contactAutomationContactAutomationsResponseSchema,
  type ContactAutomationContactAutomationsResponse,
} from "./models/contact-automation-contact-automations-response.js";
export {
  contactAutomationContactAutomationsResponseListAllContactAutomationsSchema,
  type ContactAutomationContactAutomationsResponseListAllContactAutomations,
} from "./models/contact-automation-contact-automations-response-list-all-contact-automations.js";
export {
  contactAutomationContactAutomationsResponseRetrieveAContactautomationSchema,
  type ContactAutomationContactAutomationsResponseRetrieveAContactautomation,
} from "./models/contact-automation-contact-automations-response-retrieve-acontactautomation.js";
export {
  contactAutomationContactsContactAutomationsResponseSchema,
  type ContactAutomationContactsContactAutomationsResponse,
} from "./models/contact-automation-contacts-contact-automations-response.js";
export {
  contactAutomations403ErrorSchema,
  type ContactAutomations403Error,
} from "./models/contact-automations403-error.js";
export {
  contactAutomations403ErrorModelSchema,
  type ContactAutomations403ErrorModel,
} from "./models/contact-automations403-error-model.js";
export {
  contactAutomations404ErrorSchema,
  type ContactAutomations404Error,
} from "./models/contact-automations404-error.js";
export {
  contactAutomations404ErrorRetrieveAContactautomationSchema,
  type ContactAutomations404ErrorRetrieveAContactautomation,
} from "./models/contact-automations404-error-retrieve-acontactautomation.js";
export {
  contactAutomationsRequestSchema,
  type ContactAutomationsRequest,
} from "./models/contact-automations-request.js";
export {
  contactAutomationsResponseSchema,
  type ContactAutomationsResponse,
} from "./models/contact-automations-response.js";
export {
  contactAutomationsResponseListAllContactAutomationsSchema,
  type ContactAutomationsResponseListAllContactAutomations,
} from "./models/contact-automations-response-list-all-contact-automations.js";
export {
  contactAutomationsResponseRetrieveAContactautomationSchema,
  type ContactAutomationsResponseRetrieveAContactautomation,
} from "./models/contact-automations-response-retrieve-acontactautomation.js";
export { contactDatumSchema, type ContactDatum } from "./models/contact-datum.js";
export { contactDealSchema, type ContactDeal } from "./models/contact-deal.js";
export {
  contactDealContactDealsRequestSchema,
  type ContactDealContactDealsRequest,
} from "./models/contact-deal-contact-deals-request.js";
export {
  contactDealContactDealsRequestUpdateASecondaryContactSchema,
  type ContactDealContactDealsRequestUpdateASecondaryContact,
} from "./models/contact-deal-contact-deals-request-update-asecondary-contact.js";
export {
  contactDealContactDealsResponseSchema,
  type ContactDealContactDealsResponse,
} from "./models/contact-deal-contact-deals-response.js";
export {
  contactDealContactDealsResponseListAllSecondaryContactsSchema,
  type ContactDealContactDealsResponseListAllSecondaryContacts,
} from "./models/contact-deal-contact-deals-response-list-all-secondary-contacts.js";
export {
  contactDealContactDealsResponseRetrieveASecondaryContactSchema,
  type ContactDealContactDealsResponseRetrieveASecondaryContact,
} from "./models/contact-deal-contact-deals-response-retrieve-asecondary-contact.js";
export {
  contactDealContactDealsResponseUpdateASecondaryContactWithDealsSchema,
  type ContactDealContactDealsResponseUpdateASecondaryContactWithDeals,
} from "./models/contact-deal-contact-deals-response-update-asecondary-contact-with-deals.js";
export { contactDeals404ErrorSchema, type ContactDeals404Error } from "./models/contact-deals404-error.js";
export {
  contactDeals404ErrorModelSchema,
  type ContactDeals404ErrorModel,
} from "./models/contact-deals404-error-model.js";
export { contactDeals422ErrorSchema, type ContactDeals422Error } from "./models/contact-deals422-error.js";
export {
  contactDeals422ErrorModelSchema,
  type ContactDeals422ErrorModel,
} from "./models/contact-deals422-error-model.js";
export { contactDealsRequestSchema, type ContactDealsRequest } from "./models/contact-deals-request.js";
export {
  contactDealsRequestUpdateASecondaryContactSchema,
  type ContactDealsRequestUpdateASecondaryContact,
} from "./models/contact-deals-request-update-asecondary-contact.js";
export { contactDealsResponseSchema, type ContactDealsResponse } from "./models/contact-deals-response.js";
export {
  contactDealsResponseWithErrorsSchema,
  type ContactDealsResponseWithErrors,
} from "./models/contact-deals-response-with-errors.js";
export {
  contactDealsResponseListAllSecondaryContactsSchema,
  type ContactDealsResponseListAllSecondaryContacts,
} from "./models/contact-deals-response-list-all-secondary-contacts.js";
export {
  contactDealsResponseRetrieveASecondaryContactSchema,
  type ContactDealsResponseRetrieveASecondaryContact,
} from "./models/contact-deals-response-retrieve-asecondary-contact.js";
export {
  contactDealsResponseUpdateASecondaryContactWithDealsSchema,
  type ContactDealsResponseUpdateASecondaryContactWithDeals,
} from "./models/contact-deals-response-update-asecondary-contact-with-deals.js";
export { contactGoalSchema, type ContactGoal } from "./models/contact-goal.js";
export { contactListSchema, type ContactList } from "./models/contact-list.js";
export {
  contactListContactListsRequestSchema,
  type ContactListContactListsRequest,
} from "./models/contact-list-contact-lists-request.js";
export {
  contactListContactListsResponseSchema,
  type ContactListContactListsResponse,
} from "./models/contact-list-contact-lists-response.js";
export {
  contactListContactsContactListsResponseSchema,
  type ContactListContactsContactListsResponse,
} from "./models/contact-list-contacts-contact-lists-response.js";
export { contactListsRequestSchema, type ContactListsRequest } from "./models/contact-lists-request.js";
export { contactListsResponseSchema, type ContactListsResponse } from "./models/contact-lists-response.js";
export { contactMessageSchema, type ContactMessage } from "./models/contact-message.js";
export { contactNoteSchema, type ContactNote } from "./models/contact-note.js";
export { contactReadSimpleSchema, type ContactReadSimple } from "./models/contact-read-simple.js";
export { contactTagSchema, type ContactTag } from "./models/contact-tag.js";
export {
  contactTagContactTagsResponseSchema,
  type ContactTagContactTagsResponse,
} from "./models/contact-tag-contact-tags-response.js";
export {
  contactTagWhatsAppFlowsApiSchema,
  type ContactTagWhatsAppFlowsApi,
} from "./models/contact-tag-whats-app-flows-api.js";
export { contactTags404ErrorSchema, type ContactTags404Error } from "./models/contact-tags404-error.js";
export {
  contactTags404ErrorCreateContactTagSchema,
  type ContactTags404ErrorCreateContactTag,
} from "./models/contact-tags404-error-create-contact-tag.js";
export {
  contactTags404ErrorRemoveAContactsTagSchema,
  type ContactTags404ErrorRemoveAContactsTag,
} from "./models/contact-tags404-error-remove-acontacts-tag.js";
export {
  contactTags404ErrorRemoveAContactsTagModelSchema,
  type ContactTags404ErrorRemoveAContactsTagModel,
} from "./models/contact-tags404-error-remove-acontacts-tag-model.js";
export { contactTags422ErrorSchema, type ContactTags422Error } from "./models/contact-tags422-error.js";
export {
  contactTags422ErrorCreateContactTagSchema,
  type ContactTags422ErrorCreateContactTag,
} from "./models/contact-tags422-error-create-contact-tag.js";
export { contactTagsRequestSchema, type ContactTagsRequest } from "./models/contact-tags-request.js";
export { contactTagsResponseSchema, type ContactTagsResponse } from "./models/contact-tags-response.js";
export {
  contactActiveCampaignApiV3ContactsApiSchema,
  type ContactActiveCampaignApiV3ContactsApi,
} from "./models/contact-active-campaign-api-v3-contacts-api.js";
export {
  contactActiveCampaignApiV3FieldsApiSchema,
  type ContactActiveCampaignApiV3FieldsApi,
} from "./models/contact-active-campaign-api-v3-fields-api.js";
export {
  contactActiveCampaignApiV3OtherApiSchema,
  type ContactActiveCampaignApiV3OtherApi,
} from "./models/contact-active-campaign-api-v3-other-api.js";
export {
  contactContactSyncRequestSchema,
  type ContactContactSyncRequest,
} from "./models/contact-contact-sync-request.js";
export {
  contactContactSyncResponseSchema,
  type ContactContactSyncResponse,
} from "./models/contact-contact-sync-response.js";
export {
  contactContactAutomationsResponseSchema,
  type ContactContactAutomationsResponse,
} from "./models/contact-contact-automations-response.js";
export {
  contactContactListsResponseSchema,
  type ContactContactListsResponse,
} from "./models/contact-contact-lists-response.js";
export {
  contactContactsContactDealsResponseSchema,
  type ContactContactsContactDealsResponse,
} from "./models/contact-contacts-contact-deals-response.js";
export {
  contactContactsRequestSchema,
  type ContactContactsRequest,
} from "./models/contact-contacts-request.js";
export {
  contactContactsResponseSchema,
  type ContactContactsResponse,
} from "./models/contact-contacts-response.js";
export {
  contactContactsResponseGetContactSchema,
  type ContactContactsResponseGetContact,
} from "./models/contact-contacts-response-get-contact.js";
export {
  contactContactsResponseListAllContactsSchema,
  type ContactContactsResponseListAllContacts,
} from "./models/contact-contacts-response-list-all-contacts.js";
export {
  contactContactsResponseListAllContactsWithScoreValuesSchema,
  type ContactContactsResponseListAllContactsWithScoreValues,
} from "./models/contact-contacts-response-list-all-contacts-with-score-values.js";
export {
  contactContactsResponseUpdateAContactNewSchema,
  type ContactContactsResponseUpdateAContactNew,
} from "./models/contact-contacts-response-update-acontact-new.js";
export {
  contactFieldValuesResponseSchema,
  type ContactFieldValuesResponse,
} from "./models/contact-field-values-response.js";
export { contacts404ErrorSchema, type Contacts404Error } from "./models/contacts404-error.js";
export { contacts404ErrorModelSchema, type Contacts404ErrorModel } from "./models/contacts404-error-model.js";
export { contacts422ErrorSchema, type Contacts422Error } from "./models/contacts422-error.js";
export {
  contacts422ErrorCreateANewContactSchema,
  type Contacts422ErrorCreateANewContact,
} from "./models/contacts422-error-create-anew-contact.js";
export {
  contactsAccountContacts404ErrorSchema,
  type ContactsAccountContacts404Error,
} from "./models/contacts-account-contacts404-error.js";
export {
  contactsAccountContacts404ErrorRetrieveContactAccountContactsSchema,
  type ContactsAccountContacts404ErrorRetrieveContactAccountContacts,
} from "./models/contacts-account-contacts404-error-retrieve-contact-account-contacts.js";
export {
  contactsAccountContactsResponseSchema,
  type ContactsAccountContactsResponse,
} from "./models/contacts-account-contacts-response.js";
export {
  contactsAutomationEntryCounts404ErrorSchema,
  type ContactsAutomationEntryCounts404Error,
} from "./models/contacts-automation-entry-counts404-error.js";
export {
  contactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCountsSchema,
  type ContactsAutomationEntryCounts404ErrorRetrieveContactAutomationEntryCounts,
} from "./models/contacts-automation-entry-counts404-error-retrieve-contact-automation-entry-counts.js";
export {
  contactsAutomationEntryCountsResponseSchema,
  type ContactsAutomationEntryCountsResponse,
} from "./models/contacts-automation-entry-counts-response.js";
export {
  contactsBounceLogs404ErrorSchema,
  type ContactsBounceLogs404Error,
} from "./models/contacts-bounce-logs404-error.js";
export {
  contactsBounceLogs404ErrorRetrieveContactBounceLogsSchema,
  type ContactsBounceLogs404ErrorRetrieveContactBounceLogs,
} from "./models/contacts-bounce-logs404-error-retrieve-contact-bounce-logs.js";
export {
  contactsBounceLogsResponseSchema,
  type ContactsBounceLogsResponse,
} from "./models/contacts-bounce-logs-response.js";
export {
  contactsContactAutomations404ErrorSchema,
  type ContactsContactAutomations404Error,
} from "./models/contacts-contact-automations404-error.js";
export {
  contactsContactAutomations404ErrorListAllContactautomationsForContactSchema,
  type ContactsContactAutomations404ErrorListAllContactautomationsForContact,
} from "./models/contacts-contact-automations404-error-list-all-contactautomations-for-contact.js";
export {
  contactsContactAutomationsResponseSchema,
  type ContactsContactAutomationsResponse,
} from "./models/contacts-contact-automations-response.js";
export {
  contactsContactData404ErrorSchema,
  type ContactsContactData404Error,
} from "./models/contacts-contact-data404-error.js";
export {
  contactsContactData404ErrorRetrieveContactDataSchema,
  type ContactsContactData404ErrorRetrieveContactData,
} from "./models/contacts-contact-data404-error-retrieve-contact-data.js";
export {
  contactsContactDataResponseSchema,
  type ContactsContactDataResponse,
} from "./models/contacts-contact-data-response.js";
export {
  contactsContactDeals404ErrorSchema,
  type ContactsContactDeals404Error,
} from "./models/contacts-contact-deals404-error.js";
export {
  contactsContactDeals404ErrorRetrieveContactDealsListSchema,
  type ContactsContactDeals404ErrorRetrieveContactDealsList,
} from "./models/contacts-contact-deals404-error-retrieve-contact-deals-list.js";
export {
  contactsContactDealsResponseSchema,
  type ContactsContactDealsResponse,
} from "./models/contacts-contact-deals-response.js";
export {
  contactsContactGoals404ErrorSchema,
  type ContactsContactGoals404Error,
} from "./models/contacts-contact-goals404-error.js";
export {
  contactsContactGoals404ErrorRetrieveContactGoalsSchema,
  type ContactsContactGoals404ErrorRetrieveContactGoals,
} from "./models/contacts-contact-goals404-error-retrieve-contact-goals.js";
export {
  contactsContactGoalsResponseSchema,
  type ContactsContactGoalsResponse,
} from "./models/contacts-contact-goals-response.js";
export {
  contactsContactLists404ErrorSchema,
  type ContactsContactLists404Error,
} from "./models/contacts-contact-lists404-error.js";
export {
  contactsContactLists404ErrorRetrieveContactListMembershipsSchema,
  type ContactsContactLists404ErrorRetrieveContactListMemberships,
} from "./models/contacts-contact-lists404-error-retrieve-contact-list-memberships.js";
export {
  contactsContactListsResponseSchema,
  type ContactsContactListsResponse,
} from "./models/contacts-contact-lists-response.js";
export {
  contactsContactLogs404ErrorSchema,
  type ContactsContactLogs404Error,
} from "./models/contacts-contact-logs404-error.js";
export {
  contactsContactLogs404ErrorRetrieveContactLogsSchema,
  type ContactsContactLogs404ErrorRetrieveContactLogs,
} from "./models/contacts-contact-logs404-error-retrieve-contact-logs.js";
export {
  contactsContactLogsResponseSchema,
  type ContactsContactLogsResponse,
} from "./models/contacts-contact-logs-response.js";
export { contactsDeals404ErrorSchema, type ContactsDeals404Error } from "./models/contacts-deals404-error.js";
export {
  contactsDeals404ErrorRetrieveContactDealsSchema,
  type ContactsDeals404ErrorRetrieveContactDeals,
} from "./models/contacts-deals404-error-retrieve-contact-deals.js";
export { contactsDealsResponseSchema, type ContactsDealsResponse } from "./models/contacts-deals-response.js";
export {
  contactsFieldValues404ErrorSchema,
  type ContactsFieldValues404Error,
} from "./models/contacts-field-values404-error.js";
export {
  contactsFieldValues404ErrorRetrieveContactFieldValuesSchema,
  type ContactsFieldValues404ErrorRetrieveContactFieldValues,
} from "./models/contacts-field-values404-error-retrieve-contact-field-values.js";
export {
  contactsFieldValuesResponseSchema,
  type ContactsFieldValuesResponse,
} from "./models/contacts-field-values-response.js";
export {
  contactsGeoIps404ErrorSchema,
  type ContactsGeoIps404Error,
} from "./models/contacts-geo-ips404-error.js";
export {
  contactsGeoIps404ErrorRetrieveContactGeoIpsSchema,
  type ContactsGeoIps404ErrorRetrieveContactGeoIps,
} from "./models/contacts-geo-ips404-error-retrieve-contact-geo-ips.js";
export {
  contactsGeoIpsResponseSchema,
  type ContactsGeoIpsResponse,
} from "./models/contacts-geo-ips-response.js";
export { contactsNotes404ErrorSchema, type ContactsNotes404Error } from "./models/contacts-notes404-error.js";
export {
  contactsNotes404ErrorRetrieveContactNotesSchema,
  type ContactsNotes404ErrorRetrieveContactNotes,
} from "./models/contacts-notes404-error-retrieve-contact-notes.js";
export { contactsNotesResponseSchema, type ContactsNotesResponse } from "./models/contacts-notes-response.js";
export {
  contactsOrganization404ErrorSchema,
  type ContactsOrganization404Error,
} from "./models/contacts-organization404-error.js";
export {
  contactsOrganization404ErrorRetrieveContactOrganizationSchema,
  type ContactsOrganization404ErrorRetrieveContactOrganization,
} from "./models/contacts-organization404-error-retrieve-contact-organization.js";
export {
  contactsOrganizationResponseSchema,
  type ContactsOrganizationResponse,
} from "./models/contacts-organization-response.js";
export {
  contactsPlusAppend404ErrorSchema,
  type ContactsPlusAppend404Error,
} from "./models/contacts-plus-append404-error.js";
export {
  contactsPlusAppend404ErrorRetrieveContactPlusAppendSchema,
  type ContactsPlusAppend404ErrorRetrieveContactPlusAppend,
} from "./models/contacts-plus-append404-error-retrieve-contact-plus-append.js";
export {
  contactsPlusAppendResponseSchema,
  type ContactsPlusAppendResponse,
} from "./models/contacts-plus-append-response.js";
export { contactsRequestSchema, type ContactsRequest } from "./models/contacts-request.js";
export {
  contactsRequestUpdateAContactNewSchema,
  type ContactsRequestUpdateAContactNew,
} from "./models/contacts-request-update-acontact-new.js";
export { contactsResponseSchema, type ContactsResponse } from "./models/contacts-response.js";
export {
  contactsResponseGetContactSchema,
  type ContactsResponseGetContact,
} from "./models/contacts-response-get-contact.js";
export {
  contactsResponseListAllContactsSchema,
  type ContactsResponseListAllContacts,
} from "./models/contacts-response-list-all-contacts.js";
export {
  contactsResponseListAllContactsOneOfSchema,
  type ContactsResponseListAllContactsOneOf,
} from "./models/unions/contacts-response-list-all-contacts-one-of.js";
export {
  contactsResponseListAllContactsWithScoreValuesSchema,
  type ContactsResponseListAllContactsWithScoreValues,
} from "./models/contacts-response-list-all-contacts-with-score-values.js";
export {
  contactsResponseUpdateAContactNewSchema,
  type ContactsResponseUpdateAContactNew,
} from "./models/contacts-response-update-acontact-new.js";
export {
  contactsScoreValues404ErrorSchema,
  type ContactsScoreValues404Error,
} from "./models/contacts-score-values404-error.js";
export {
  contactsScoreValues404ErrorRetrieveAContactsScoreValueSchema,
  type ContactsScoreValues404ErrorRetrieveAContactsScoreValue,
} from "./models/contacts-score-values404-error-retrieve-acontacts-score-value.js";
export {
  contactsScoreValuesResponseSchema,
  type ContactsScoreValuesResponse,
} from "./models/contacts-score-values-response.js";
export {
  contactsTrackingLogs404ErrorSchema,
  type ContactsTrackingLogs404Error,
} from "./models/contacts-tracking-logs404-error.js";
export {
  contactsTrackingLogs404ErrorRetrieveContactTrackingLogsSchema,
  type ContactsTrackingLogs404ErrorRetrieveContactTrackingLogs,
} from "./models/contacts-tracking-logs404-error-retrieve-contact-tracking-logs.js";
export {
  contactsTrackingLogsResponseSchema,
  type ContactsTrackingLogsResponse,
} from "./models/contacts-tracking-logs-response.js";
export {
  contactsTrackingLogsResponseGetContactsTrackingLogseventsSchema,
  type ContactsTrackingLogsResponseGetContactsTrackingLogsevents,
} from "./models/contacts-tracking-logs-response-get-contacts-tracking-logsevents.js";
export {
  contentEditorMarkup404ErrorSchema,
  type ContentEditorMarkup404Error,
} from "./models/content-editor-markup404-error.js";
export {
  contentEditorMarkup404ErrorGetEditorMarkupSchema,
  type ContentEditorMarkup404ErrorGetEditorMarkup,
} from "./models/content-editor-markup404-error-get-editor-markup.js";
export {
  contentEditorMarkupResponseSchema,
  type ContentEditorMarkupResponse,
} from "./models/content-editor-markup-response.js";
export { conversationEditSchema, type ConversationEdit } from "./models/conversation-edit.js";
export {
  conversationReadSimpleSchema,
  type ConversationReadSimple,
} from "./models/conversation-read-simple.js";
export { ConversationSourceEnum, conversationSourceEnumSchema } from "./models/conversation-source-enum.js";
export { ConversationStatusEnum, conversationStatusEnumSchema } from "./models/conversation-status-enum.js";
export { conversationTagSchema, type ConversationTag } from "./models/conversation-tag.js";
export { createAccountRequestSchema, type CreateAccountRequest } from "./models/create-account-request.js";
export {
  createCustomInstructionRequestSchema,
  type CreateCustomInstructionRequest,
} from "./models/create-custom-instruction-request.js";
export {
  createCustomInstructionResponseSchema,
  type CreateCustomInstructionResponse,
} from "./models/create-custom-instruction-response.js";
export { createProfileRequestSchema, type CreateProfileRequest } from "./models/create-profile-request.js";
export { createProfileResponseSchema, type CreateProfileResponse } from "./models/create-profile-response.js";
export { CreationStatus, creationStatusSchema } from "./models/creation-status.js";
export { creditsResponseSchema, type CreditsResponse } from "./models/credits-response.js";
export { currenciesSchema, type Currencies } from "./models/currencies.js";
export {
  customInstructionListResponseSchema,
  type CustomInstructionListResponse,
} from "./models/custom-instruction-list-response.js";
export {
  customInstructionResponseSchema,
  type CustomInstructionResponse,
} from "./models/custom-instruction-response.js";
export {
  customObjectsRecords400ErrorSchema,
  type CustomObjectsRecords400Error,
} from "./models/custom-objects-records400-error.js";
export {
  customObjectsRecords400ErrorModelSchema,
  type CustomObjectsRecords400ErrorModel,
} from "./models/custom-objects-records400-error-model.js";
export {
  customObjectsRecords404ErrorSchema,
  type CustomObjectsRecords404Error,
} from "./models/custom-objects-records404-error.js";
export {
  customObjectsRecords404ErrorListRecordsCreatedFromASchemaSchema,
  type CustomObjectsRecords404ErrorListRecordsCreatedFromASchema,
} from "./models/custom-objects-records404-error-list-records-created-from-aschema.js";
export {
  customObjectsRecords422ErrorSchema,
  type CustomObjectsRecords422Error,
} from "./models/custom-objects-records422-error.js";
export {
  customObjectsRecords422ErrorCreateOrUpdateRecordSchema,
  type CustomObjectsRecords422ErrorCreateOrUpdateRecord,
} from "./models/custom-objects-records422-error-create-or-update-record.js";
export {
  customObjectsRecordsExternal400ErrorSchema,
  type CustomObjectsRecordsExternal400Error,
} from "./models/custom-objects-records-external400-error.js";
export {
  customObjectsRecordsExternal400ErrorDeleteARecordByExternalIdSchema,
  type CustomObjectsRecordsExternal400ErrorDeleteARecordByExternalId,
} from "./models/custom-objects-records-external400-error-delete-arecord-by-external-id.js";
export {
  customObjectsRecordsRequestSchema,
  type CustomObjectsRecordsRequest,
} from "./models/custom-objects-records-request.js";
export {
  customObjectsRecordsResponseSchema,
  type CustomObjectsRecordsResponse,
} from "./models/custom-objects-records-response.js";
export {
  customObjectsRecordsResponseCreateOrUpdateRecordSchema,
  type CustomObjectsRecordsResponseCreateOrUpdateRecord,
} from "./models/custom-objects-records-response-create-or-update-record.js";
export {
  customObjectsRecordsResponseGetASingleRecordSchema,
  type CustomObjectsRecordsResponseGetASingleRecord,
} from "./models/custom-objects-records-response-get-asingle-record.js";
export {
  customObjectsSchemas404ErrorSchema,
  type CustomObjectsSchemas404Error,
} from "./models/custom-objects-schemas404-error.js";
export {
  customObjectsSchemas404ErrorModelSchema,
  type CustomObjectsSchemas404ErrorModel,
} from "./models/custom-objects-schemas404-error-model.js";
export {
  customObjectsSchemas422ErrorSchema,
  type CustomObjectsSchemas422Error,
} from "./models/custom-objects-schemas422-error.js";
export {
  customObjectsSchemas422ErrorUpdateASchemaSchema,
  type CustomObjectsSchemas422ErrorUpdateASchema,
} from "./models/custom-objects-schemas422-error-update-aschema.js";
export {
  customObjectsSchemasChildResponseSchema,
  type CustomObjectsSchemasChildResponse,
} from "./models/custom-objects-schemas-child-response.js";
export {
  customObjectsSchemasFieldsResponseSchema,
  type CustomObjectsSchemasFieldsResponse,
} from "./models/custom-objects-schemas-fields-response.js";
export {
  customObjectsSchemasFieldsResponseDeleteAField1Schema,
  type CustomObjectsSchemasFieldsResponseDeleteAField1,
} from "./models/unions/custom-objects-schemas-fields-response-delete-afield1.js";
export {
  customObjectsSchemasPublicRequestSchema,
  type CustomObjectsSchemasPublicRequest,
} from "./models/custom-objects-schemas-public-request.js";
export {
  customObjectsSchemasPublicResponseSchema,
  type CustomObjectsSchemasPublicResponse,
} from "./models/custom-objects-schemas-public-response.js";
export {
  customObjectsSchemasRequestSchema,
  type CustomObjectsSchemasRequest,
} from "./models/custom-objects-schemas-request.js";
export {
  customObjectsSchemasRequestUpdateASchemaSchema,
  type CustomObjectsSchemasRequestUpdateASchema,
} from "./models/custom-objects-schemas-request-update-aschema.js";
export {
  customObjectsSchemasResponseSchema,
  type CustomObjectsSchemasResponse,
} from "./models/custom-objects-schemas-response.js";
export {
  customObjectsSchemasResponseWithSchemaSchema,
  type CustomObjectsSchemasResponseWithSchema,
} from "./models/custom-objects-schemas-response-with-schema.js";
export {
  customObjectsSchemasResponseCreateASchemaSchema,
  type CustomObjectsSchemasResponseCreateASchema,
} from "./models/unions/custom-objects-schemas-response-create-aschema.js";
export {
  customObjectsSchemasResponseUpdateASchemaSchema,
  type CustomObjectsSchemasResponseUpdateASchema,
} from "./models/custom-objects-schemas-response-update-aschema.js";
export { dataSchema, type Data } from "./models/data.js";
export { DataType, dataTypeSchema } from "./models/data-type.js";
export {
  dataActiveCampaignApiV3AccountsApiSchema,
  type DataActiveCampaignApiV3AccountsApi,
} from "./models/unions/data-active-campaign-api-v3-accounts-api.js";
export { dealSchema, type Deal } from "./models/deal.js";
export {
  dealCustomFieldData404ErrorSchema,
  type DealCustomFieldData404Error,
} from "./models/deal-custom-field-data404-error.js";
export {
  dealCustomFieldData404ErrorModelSchema,
  type DealCustomFieldData404ErrorModel,
} from "./models/deal-custom-field-data404-error-model.js";
export {
  dealCustomFieldData422ErrorSchema,
  type DealCustomFieldData422Error,
} from "./models/deal-custom-field-data422-error.js";
export {
  dealCustomFieldData422ErrorUpdateACustomDealFieldValueSchema,
  type DealCustomFieldData422ErrorUpdateACustomDealFieldValue,
} from "./models/deal-custom-field-data422-error-update-acustom-deal-field-value.js";
export {
  dealCustomFieldDataBulkCreateRequestSchema,
  type DealCustomFieldDataBulkCreateRequest,
} from "./models/deal-custom-field-data-bulk-create-request.js";
export {
  dealCustomFieldDataBulkCreateResponseSchema,
  type DealCustomFieldDataBulkCreateResponse,
} from "./models/deal-custom-field-data-bulk-create-response.js";
export {
  dealCustomFieldDataBulkUpdateRequestSchema,
  type DealCustomFieldDataBulkUpdateRequest,
} from "./models/deal-custom-field-data-bulk-update-request.js";
export {
  dealCustomFieldDataBulkUpdateResponseSchema,
  type DealCustomFieldDataBulkUpdateResponse,
} from "./models/deal-custom-field-data-bulk-update-response.js";
export {
  dealCustomFieldDataRequestSchema,
  type DealCustomFieldDataRequest,
} from "./models/deal-custom-field-data-request.js";
export {
  dealCustomFieldDataRequestUpdateACustomDealFieldValueSchema,
  type DealCustomFieldDataRequestUpdateACustomDealFieldValue,
} from "./models/deal-custom-field-data-request-update-acustom-deal-field-value.js";
export {
  dealCustomFieldDataResponseSchema,
  type DealCustomFieldDataResponse,
} from "./models/deal-custom-field-data-response.js";
export {
  dealCustomFieldDataResponseCreateCustomDealFieldValueSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValue,
} from "./models/deal-custom-field-data-response-create-custom-deal-field-value.js";
export {
  dealCustomFieldDataResponseCreateCustomDealFieldValueOneOfSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf,
} from "./models/unions/deal-custom-field-data-response-create-custom-deal-field-value-one-of.js";
export {
  dealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorListSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorList,
} from "./models/deal-custom-field-data-response-create-custom-deal-field-value-with-errors-as-error-list.js";
export {
  dealCustomFieldDataResponseDeleteACustomDealFieldDataSchema,
  type DealCustomFieldDataResponseDeleteACustomDealFieldData,
} from "./models/deal-custom-field-data-response-delete-acustom-deal-field-data.js";
export {
  dealCustomFieldDataResponseListAllCustomFielddataFieldValuesSchema,
  type DealCustomFieldDataResponseListAllCustomFielddataFieldValues,
} from "./models/deal-custom-field-data-response-list-all-custom-fielddata-field-values.js";
export { dealCustomFieldDatumSchema, type DealCustomFieldDatum } from "./models/deal-custom-field-datum.js";
export {
  dealCustomFieldDatumDealCustomFieldDataRequestSchema,
  type DealCustomFieldDatumDealCustomFieldDataRequest,
} from "./models/deal-custom-field-datum-deal-custom-field-data-request.js";
export {
  dealCustomFieldDatumDealCustomFieldDataResponseSchema,
  type DealCustomFieldDatumDealCustomFieldDataResponse,
} from "./models/deal-custom-field-datum-deal-custom-field-data-response.js";
export {
  dealCustomFieldMeta404ErrorSchema,
  type DealCustomFieldMeta404Error,
} from "./models/deal-custom-field-meta404-error.js";
export {
  dealCustomFieldMeta404ErrorModelSchema,
  type DealCustomFieldMeta404ErrorModel,
} from "./models/deal-custom-field-meta404-error-model.js";
export {
  dealCustomFieldMetaRequestSchema,
  type DealCustomFieldMetaRequest,
} from "./models/deal-custom-field-meta-request.js";
export {
  dealCustomFieldMetaRequestUpdateACustomDealFieldMetaSchema,
  type DealCustomFieldMetaRequestUpdateACustomDealFieldMeta,
} from "./models/deal-custom-field-meta-request-update-acustom-deal-field-meta.js";
export {
  dealCustomFieldMetaResponseSchema,
  type DealCustomFieldMetaResponse,
} from "./models/deal-custom-field-meta-response.js";
export {
  dealCustomFieldMetaResponseDeleteACustomDealFieldMetaSchema,
  type DealCustomFieldMetaResponseDeleteACustomDealFieldMeta,
} from "./models/deal-custom-field-meta-response-delete-acustom-deal-field-meta.js";
export {
  dealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema,
  type DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta,
} from "./models/deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.js";
export { dealCustomFieldMetumSchema, type DealCustomFieldMetum } from "./models/deal-custom-field-metum.js";
export {
  dealCustomFieldMetumDealCustomFieldMetaRequestSchema,
  type DealCustomFieldMetumDealCustomFieldMetaRequest,
} from "./models/deal-custom-field-metum-deal-custom-field-meta-request.js";
export {
  dealCustomFieldMetumDealCustomFieldMetaResponseSchema,
  type DealCustomFieldMetumDealCustomFieldMetaResponse,
} from "./models/deal-custom-field-metum-deal-custom-field-meta-response.js";
export {
  dealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema,
  type DealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta,
} from "./models/deal-custom-field-metum-deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.js";
export { dealGroupSchema, type DealGroup } from "./models/deal-group.js";
export {
  dealGroupGetInaccessibleDealGroups422ErrorSchema,
  type DealGroupGetInaccessibleDealGroups422Error,
} from "./models/deal-group-get-inaccessible-deal-groups422-error.js";
export {
  dealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUserSchema,
  type DealGroupGetInaccessibleDealGroups422ErrorRetrieveInaccessiblePipelinesByUser,
} from "./models/deal-group-get-inaccessible-deal-groups422-error-retrieve-inaccessible-pipelines-by-user.js";
export {
  dealGroupGetInaccessibleDealGroupsResponseSchema,
  type DealGroupGetInaccessibleDealGroupsResponse,
} from "./models/deal-group-get-inaccessible-deal-groups-response.js";
export {
  dealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUserSchema,
  type DealGroupGetInaccessibleDealGroupsResponseRetrieveInaccessiblePipelinesByUser,
} from "./models/unions/deal-group-get-inaccessible-deal-groups-response-retrieve-inaccessible-pipelines-by-user.js";
export { dealGroupUserSchema, type DealGroupUser } from "./models/deal-group-user.js";
export {
  dealGroupDealGroupGetInaccessibleDealGroupsResponseSchema,
  type DealGroupDealGroupGetInaccessibleDealGroupsResponse,
} from "./models/deal-group-deal-group-get-inaccessible-deal-groups-response.js";
export {
  dealGroupDealGroupsRequestSchema,
  type DealGroupDealGroupsRequest,
} from "./models/deal-group-deal-groups-request.js";
export {
  dealGroupDealGroupsResponseSchema,
  type DealGroupDealGroupsResponse,
} from "./models/deal-group-deal-groups-response.js";
export {
  dealGroupDealGroupsResponseUpdateAPipelineSchema,
  type DealGroupDealGroupsResponseUpdateAPipeline,
} from "./models/deal-group-deal-groups-response-update-apipeline.js";
export { dealGroupWithCdateSchema, type DealGroupWithCdate } from "./models/deal-group-with-cdate.js";
export { dealGroupsRequestSchema, type DealGroupsRequest } from "./models/deal-groups-request.js";
export {
  dealGroupsRequestUpdateAPipelineSchema,
  type DealGroupsRequestUpdateAPipeline,
} from "./models/deal-groups-request-update-apipeline.js";
export { dealGroupsResponseSchema, type DealGroupsResponse } from "./models/deal-groups-response.js";
export {
  dealGroupsResponseListAllPipelinesSchema,
  type DealGroupsResponseListAllPipelines,
} from "./models/deal-groups-response-list-all-pipelines.js";
export {
  dealGroupsResponseRetrieveAPipelineSchema,
  type DealGroupsResponseRetrieveAPipeline,
} from "./models/deal-groups-response-retrieve-apipeline.js";
export {
  dealGroupsResponseUpdateAPipelineSchema,
  type DealGroupsResponseUpdateAPipeline,
} from "./models/deal-groups-response-update-apipeline.js";
export { dealRoleSchema, type DealRole } from "./models/deal-role.js";
export { dealRolesRequestSchema, type DealRolesRequest } from "./models/deal-roles-request.js";
export { dealRolesResponseSchema, type DealRolesResponse } from "./models/deal-roles-response.js";
export {
  dealRolesResponseCreateADealRoleSchema,
  type DealRolesResponseCreateADealRole,
} from "./models/deal-roles-response-create-adeal-role.js";
export { dealStageSchema, type DealStage } from "./models/deal-stage.js";
export {
  dealStageDealStagesRequestSchema,
  type DealStageDealStagesRequest,
} from "./models/deal-stage-deal-stages-request.js";
export {
  dealStageDealStagesRequestUpdateADealStageSchema,
  type DealStageDealStagesRequestUpdateADealStage,
} from "./models/deal-stage-deal-stages-request-update-adeal-stage.js";
export {
  dealStageDealStagesResponseSchema,
  type DealStageDealStagesResponse,
} from "./models/deal-stage-deal-stages-response.js";
export {
  dealStageWithCdateAsStringSchema,
  type DealStageWithCdateAsString,
} from "./models/deal-stage-with-cdate-as-string.js";
export {
  dealStagesDeals422ErrorSchema,
  type DealStagesDeals422Error,
} from "./models/deal-stages-deals422-error.js";
export {
  dealStagesDeals422ErrorMoveDealsToAnotherDealStageSchema,
  type DealStagesDeals422ErrorMoveDealsToAnotherDealStage,
} from "./models/deal-stages-deals422-error-move-deals-to-another-deal-stage.js";
export {
  dealStagesDealsRequestSchema,
  type DealStagesDealsRequest,
} from "./models/deal-stages-deals-request.js";
export {
  dealStagesDealsResponseSchema,
  type DealStagesDealsResponse,
} from "./models/deal-stages-deals-response.js";
export { dealStagesRequestSchema, type DealStagesRequest } from "./models/deal-stages-request.js";
export {
  dealStagesRequestUpdateADealStageSchema,
  type DealStagesRequestUpdateADealStage,
} from "./models/deal-stages-request-update-adeal-stage.js";
export { dealStagesResponseSchema, type DealStagesResponse } from "./models/deal-stages-response.js";
export {
  dealStagesResponseListAllDealStagesSchema,
  type DealStagesResponseListAllDealStages,
} from "./models/deal-stages-response-list-all-deal-stages.js";
export {
  dealStagesResponseRetrieveADealStageSchema,
  type DealStagesResponseRetrieveADealStage,
} from "./models/deal-stages-response-retrieve-adeal-stage.js";
export { dealTaskSchema, type DealTask } from "./models/deal-task.js";
export {
  dealTaskDealTasksRequestSchema,
  type DealTaskDealTasksRequest,
} from "./models/deal-task-deal-tasks-request.js";
export {
  dealTaskDealTasksResponseSchema,
  type DealTaskDealTasksResponse,
} from "./models/deal-task-deal-tasks-response.js";
export {
  dealTaskDealTasksResponseGetTaskSchema,
  type DealTaskDealTasksResponseGetTask,
} from "./models/deal-task-deal-tasks-response-get-task.js";
export {
  dealTaskDealTasktypesDealTasksRequestSchema,
  type DealTaskDealTasktypesDealTasksRequest,
} from "./models/deal-task-deal-tasktypes-deal-tasks-request.js";
export {
  dealTaskDealTasktypesDealTasksResponseSchema,
  type DealTaskDealTasktypesDealTasksResponse,
} from "./models/deal-task-deal-tasktypes-deal-tasks-response.js";
export { dealTasksRequestSchema, type DealTasksRequest } from "./models/deal-tasks-request.js";
export {
  dealTasksRequestUpdateTaskSchema,
  type DealTasksRequestUpdateTask,
} from "./models/deal-tasks-request-update-task.js";
export { dealTasksResponseSchema, type DealTasksResponse } from "./models/deal-tasks-response.js";
export {
  dealTasksResponseGetTaskSchema,
  type DealTasksResponseGetTask,
} from "./models/deal-tasks-response-get-task.js";
export { dealTasktypeSchema, type DealTasktype } from "./models/deal-tasktype.js";
export {
  dealTasktypeActiveCampaignApiV3TasksApiSchema,
  type DealTasktypeActiveCampaignApiV3TasksApi,
} from "./models/deal-tasktype-active-campaign-api-v3-tasks-api.js";
export {
  dealTasktypeDealTasktypesRequestSchema,
  type DealTasktypeDealTasktypesRequest,
} from "./models/deal-tasktype-deal-tasktypes-request.js";
export {
  dealTasktypeDealTasktypesResponseSchema,
  type DealTasktypeDealTasktypesResponse,
} from "./models/deal-tasktype-deal-tasktypes-response.js";
export {
  dealTasktypeDealTasktypesResponseListAllDealTaskTypesSchema,
  type DealTasktypeDealTasktypesResponseListAllDealTaskTypes,
} from "./models/deal-tasktype-deal-tasktypes-response-list-all-deal-task-types.js";
export {
  dealTasktypesDealTasksRequestSchema,
  type DealTasktypesDealTasksRequest,
} from "./models/deal-tasktypes-deal-tasks-request.js";
export {
  dealTasktypesDealTasksResponseSchema,
  type DealTasktypesDealTasksResponse,
} from "./models/deal-tasktypes-deal-tasks-response.js";
export { dealTasktypesRequestSchema, type DealTasktypesRequest } from "./models/deal-tasktypes-request.js";
export {
  dealTasktypesRequestUpdateADealTaskTypeSchema,
  type DealTasktypesRequestUpdateADealTaskType,
} from "./models/deal-tasktypes-request-update-adeal-task-type.js";
export { dealTasktypesResponseSchema, type DealTasktypesResponse } from "./models/deal-tasktypes-response.js";
export {
  dealTasktypesResponseListAllDealTaskTypesSchema,
  type DealTasktypesResponseListAllDealTaskTypes,
} from "./models/deal-tasktypes-response-list-all-deal-task-types.js";
export {
  dealActiveCampaignApiV3DealsApiSchema,
  type DealActiveCampaignApiV3DealsApi,
} from "./models/deal-active-campaign-api-v3-deals-api.js";
export {
  dealContactDealsResponseSchema,
  type DealContactDealsResponse,
} from "./models/deal-contact-deals-response.js";
export {
  dealContactsContactDealsResponseSchema,
  type DealContactsContactDealsResponse,
} from "./models/deal-contacts-contact-deals-response.js";
export {
  dealContactsDealsResponseSchema,
  type DealContactsDealsResponse,
} from "./models/deal-contacts-deals-response.js";
export {
  dealDealStagesDealsRequestSchema,
  type DealDealStagesDealsRequest,
} from "./models/deal-deal-stages-deals-request.js";
export {
  dealDealStagesDealsResponseSchema,
  type DealDealStagesDealsResponse,
} from "./models/deal-deal-stages-deals-response.js";
export {
  dealDealTasktypesDealTasksResponseSchema,
  type DealDealTasktypesDealTasksResponse,
} from "./models/deal-deal-tasktypes-deal-tasks-response.js";
export {
  dealDealsBulkUpdateRequestSchema,
  type DealDealsBulkUpdateRequest,
} from "./models/deal-deals-bulk-update-request.js";
export {
  dealDealsNotesResponseSchema,
  type DealDealsNotesResponse,
} from "./models/deal-deals-notes-response.js";
export {
  dealDealsNotesResponseUpdateADealNoteSchema,
  type DealDealsNotesResponseUpdateADealNote,
} from "./models/deal-deals-notes-response-update-adeal-note.js";
export { dealDealsRequestSchema, type DealDealsRequest } from "./models/deal-deals-request.js";
export { dealDealsResponseSchema, type DealDealsResponse } from "./models/deal-deals-response.js";
export {
  dealDealsResponseRetrieveADealSchema,
  type DealDealsResponseRetrieveADeal,
} from "./models/deal-deals-response-retrieve-adeal.js";
export {
  dealsBulkUpdate422ErrorSchema,
  type DealsBulkUpdate422Error,
} from "./models/deals-bulk-update422-error.js";
export {
  dealsBulkUpdate422ErrorBulkUpdateDealOwnersSchema,
  type DealsBulkUpdate422ErrorBulkUpdateDealOwners,
} from "./models/deals-bulk-update422-error-bulk-update-deal-owners.js";
export {
  dealsBulkUpdateRequestSchema,
  type DealsBulkUpdateRequest,
} from "./models/deals-bulk-update-request.js";
export {
  dealsBulkUpdateResponseSchema,
  type DealsBulkUpdateResponse,
} from "./models/deals-bulk-update-response.js";
export {
  dealsBulkUpdateResponseBulkUpdateDealOwnersSchema,
  type DealsBulkUpdateResponseBulkUpdateDealOwners,
} from "./models/deals-bulk-update-response-bulk-update-deal-owners.js";
export { dealsNotesRequestSchema, type DealsNotesRequest } from "./models/deals-notes-request.js";
export {
  dealsNotesRequestUpdateADealNoteSchema,
  type DealsNotesRequestUpdateADealNote,
} from "./models/deals-notes-request-update-adeal-note.js";
export { dealsNotesResponseSchema, type DealsNotesResponse } from "./models/deals-notes-response.js";
export {
  dealsNotesResponseUpdateADealNoteSchema,
  type DealsNotesResponseUpdateADealNote,
} from "./models/deals-notes-response-update-adeal-note.js";
export { dealsRequestSchema, type DealsRequest } from "./models/deals-request.js";
export {
  dealsRequestUpdateADealNewSchema,
  type DealsRequestUpdateADealNew,
} from "./models/deals-request-update-adeal-new.js";
export { dealsResponseSchema, type DealsResponse } from "./models/deals-response.js";
export {
  dealsResponseRetrieveADealSchema,
  type DealsResponseRetrieveADeal,
} from "./models/deals-response-retrieve-adeal.js";
export { dealsBucketSchema, type DealsBucket } from "./models/deals-bucket.js";
export { Deliverability, deliverabilitySchema } from "./models/deliverability.js";
export { detailsSchema, type Details } from "./models/details.js";
export { Disabled, disabledSchema } from "./models/disabled.js";
export {
  documentDownloadUrlResponseSchema,
  type DocumentDownloadUrlResponse,
} from "./models/document-download-url-response.js";
export { ecomCustomerSchema, type EcomCustomer } from "./models/ecom-customer.js";
export {
  ecomCustomerEcomCustomersRequestSchema,
  type EcomCustomerEcomCustomersRequest,
} from "./models/ecom-customer-ecom-customers-request.js";
export {
  ecomCustomerEcomCustomersResponseSchema,
  type EcomCustomerEcomCustomersResponse,
} from "./models/ecom-customer-ecom-customers-response.js";
export {
  ecomCustomerEcomCustomersResponseGetCustomerSchema,
  type EcomCustomerEcomCustomersResponseGetCustomer,
} from "./models/ecom-customer-ecom-customers-response-get-customer.js";
export {
  ecomCustomerWithTotalRevenueSchema,
  type EcomCustomerWithTotalRevenue,
} from "./models/ecom-customer-with-total-revenue.js";
export { ecomCustomersRequestSchema, type EcomCustomersRequest } from "./models/ecom-customers-request.js";
export {
  ecomCustomersRequestUpdateCustomerSchema,
  type EcomCustomersRequestUpdateCustomer,
} from "./models/ecom-customers-request-update-customer.js";
export { ecomCustomersResponseSchema, type EcomCustomersResponse } from "./models/ecom-customers-response.js";
export {
  ecomCustomersResponseGetCustomerSchema,
  type EcomCustomersResponseGetCustomer,
} from "./models/ecom-customers-response-get-customer.js";
export {
  ecomCustomersResponseListAllCustomersSchema,
  type EcomCustomersResponseListAllCustomers,
} from "./models/ecom-customers-response-list-all-customers.js";
export {
  ecomCustomersResponseUpdateCustomerSchema,
  type EcomCustomersResponseUpdateCustomer,
} from "./models/ecom-customers-response-update-customer.js";
export { ecomOrderSchema, type EcomOrder } from "./models/ecom-order.js";
export { ecomOrderDiscountSchema, type EcomOrderDiscount } from "./models/ecom-order-discount.js";
export { ecomOrderProductSchema, type EcomOrderProduct } from "./models/ecom-order-product.js";
export {
  ecomOrderProductWithOrderidSchema,
  type EcomOrderProductWithOrderid,
} from "./models/ecom-order-product-with-orderid.js";
export {
  ecomOrderProducts404ErrorSchema,
  type EcomOrderProducts404Error,
} from "./models/ecom-order-products404-error.js";
export {
  ecomOrderProducts404ErrorRetrieveAnEcomorderproductSchema,
  type EcomOrderProducts404ErrorRetrieveAnEcomorderproduct,
} from "./models/ecom-order-products404-error-retrieve-an-ecomorderproduct.js";
export {
  ecomOrderProductsResponseSchema,
  type EcomOrderProductsResponse,
} from "./models/ecom-order-products-response.js";
export {
  ecomOrderProductsResponseRetrieveAnEcomorderproductSchema,
  type EcomOrderProductsResponseRetrieveAnEcomorderproduct,
} from "./models/ecom-order-products-response-retrieve-an-ecomorderproduct.js";
export {
  ecomOrderEcomOrdersRequestSchema,
  type EcomOrderEcomOrdersRequest,
} from "./models/ecom-order-ecom-orders-request.js";
export {
  ecomOrderEcomOrdersResponseSchema,
  type EcomOrderEcomOrdersResponse,
} from "./models/ecom-order-ecom-orders-response.js";
export {
  ecomOrderEcomOrdersResponseGetOrderSchema,
  type EcomOrderEcomOrdersResponseGetOrder,
} from "./models/ecom-order-ecom-orders-response-get-order.js";
export {
  ecomOrderEcomOrdersResponseUpdateOrderSchema,
  type EcomOrderEcomOrdersResponseUpdateOrder,
} from "./models/ecom-order-ecom-orders-response-update-order.js";
export {
  ecomOrdersOrderProductsResponseSchema,
  type EcomOrdersOrderProductsResponse,
} from "./models/ecom-orders-order-products-response.js";
export { ecomOrdersRequestSchema, type EcomOrdersRequest } from "./models/ecom-orders-request.js";
export {
  ecomOrdersRequestUpdateOrderSchema,
  type EcomOrdersRequestUpdateOrder,
} from "./models/ecom-orders-request-update-order.js";
export { ecomOrdersResponseSchema, type EcomOrdersResponse } from "./models/ecom-orders-response.js";
export {
  ecomOrdersResponseGetOrderSchema,
  type EcomOrdersResponseGetOrder,
} from "./models/ecom-orders-response-get-order.js";
export {
  ecomOrdersResponseUpdateOrderSchema,
  type EcomOrdersResponseUpdateOrder,
} from "./models/ecom-orders-response-update-order.js";
export { entitlementsSchema, type Entitlements } from "./models/unions/entitlements.js";
export { entryModelSchema, type EntryModel } from "./models/entry-model.js";
export { errorSchema, type Error } from "./models/error.js";
export { errorDetailSchema, type ErrorDetail } from "./models/error-detail.js";
export { errorDetailDoSchema, type ErrorDetailDo } from "./models/error-detail-do.js";
export {
  errorResponse400RootDoSchema,
  type ErrorResponse400RootDo,
} from "./models/error-response400-root-do.js";
export {
  errorResponse400RootDoErrorSchema,
  type ErrorResponse400RootDoError,
} from "./models/error-response400-root-do-error.js";
export {
  errorResponse404RootDoSchema,
  type ErrorResponse404RootDo,
} from "./models/error-response404-root-do.js";
export {
  errorResponse404RootDoErrorSchema,
  type ErrorResponse404RootDoError,
} from "./models/error-response404-root-do-error.js";
export { errorResponseRootDoSchema, type ErrorResponseRootDo } from "./models/error-response-root-do.js";
export {
  errorResponseRootDoErrorSchema,
  type ErrorResponseRootDoError,
} from "./models/error-response-root-do-error.js";
export {
  errorResponseRootDoErrorSegmentsMatchOneApiSchema,
  type ErrorResponseRootDoErrorSegmentsMatchOneApi,
} from "./models/error-response-root-do-error-segments-match-one-api.js";
export {
  errorResponseRootDoSegmentsMatchOneApiSchema,
  type ErrorResponseRootDoSegmentsMatchOneApi,
} from "./models/error-response-root-do-segments-match-one-api.js";
export { ErrorSource, errorSourceSchema } from "./models/error-source.js";
export { errorSourceDoSchema, type ErrorSourceDo } from "./models/error-source-do.js";
export {
  errorActiveCampaignApiV3CustomObjectsApiSchema,
  type ErrorActiveCampaignApiV3CustomObjectsApi,
} from "./models/error-active-campaign-api-v3-custom-objects-api.js";
export {
  errorActiveCampaignApiV3FieldsApiSchema,
  type ErrorActiveCampaignApiV3FieldsApi,
} from "./models/error-active-campaign-api-v3-fields-api.js";
export {
  errorActiveCampaignApiV3TasksApiSchema,
  type ErrorActiveCampaignApiV3TasksApi,
} from "./models/error-active-campaign-api-v3-tasks-api.js";
export {
  errorContactTags404ErrorSchema,
  type ErrorContactTags404Error,
} from "./models/error-contact-tags404-error.js";
export {
  errorContactTags422ErrorSchema,
  type ErrorContactTags422Error,
} from "./models/error-contact-tags422-error.js";
export {
  errorDealCustomFieldDataResponseSchema,
  type ErrorDealCustomFieldDataResponse,
} from "./models/error-deal-custom-field-data-response.js";
export {
  errorDealStagesDeals422ErrorSchema,
  type ErrorDealStagesDeals422Error,
} from "./models/error-deal-stages-deals422-error.js";
export {
  errorGroupMembers404ErrorSchema,
  type ErrorGroupMembers404Error,
} from "./models/error-group-members404-error.js";
export {
  errorListsExclusions422ErrorSchema,
  type ErrorListsExclusions422Error,
} from "./models/error-lists-exclusions422-error.js";
export {
  errorStripoConfig422ErrorSchema,
  type ErrorStripoConfig422Error,
} from "./models/error-stripo-config422-error.js";
export { errorWithDetailSchema, type ErrorWithDetail } from "./models/error-with-detail.js";
export {
  errorWithDetailWithoutStatusSchema,
  type ErrorWithDetailWithoutStatus,
} from "./models/error-with-detail-without-status.js";
export { errorWithStatusSchema, type ErrorWithStatus } from "./models/error-with-status.js";
export { eventRequestSchema, type EventRequest } from "./models/event-request.js";
export { eventResponseSchema, type EventResponse } from "./models/event-response.js";
export { eventTrackingSchema, type EventTracking } from "./models/event-tracking.js";
export { eventTrackingRequestSchema, type EventTrackingRequest } from "./models/event-tracking-request.js";
export { eventTrackingEventSchema, type EventTrackingEvent } from "./models/event-tracking-event.js";
export {
  eventTrackingEventEventTrackingEventsResponseSchema,
  type EventTrackingEventEventTrackingEventsResponse,
} from "./models/event-tracking-event-event-tracking-events-response.js";
export {
  eventTrackingEventsRequestSchema,
  type EventTrackingEventsRequest,
} from "./models/event-tracking-events-request.js";
export {
  eventTrackingEventsResponseSchema,
  type EventTrackingEventsResponse,
} from "./models/event-tracking-events-response.js";
export { exclusionSchema, type Exclusion } from "./models/exclusion.js";
export { failureDetailSchema, type FailureDetail } from "./models/failure-detail.js";
export {
  failureDetailsResponseSchema,
  type FailureDetailsResponse,
} from "./models/failure-details-response.js";
export { failureReasonSchema, type FailureReason } from "./models/failure-reason.js";
export { fieldSchema, type Field } from "./models/field.js";
export { fieldDoSchema, type FieldDo } from "./models/field-do.js";
export { fieldDoSegmentsApiSchema, type FieldDoSegmentsApi } from "./models/field-do-segments-api.js";
export { fieldOptionSchema, type FieldOption } from "./models/field-option.js";
export {
  fieldOptionBulk422ErrorSchema,
  type FieldOptionBulk422Error,
} from "./models/field-option-bulk422-error.js";
export {
  fieldOptionBulk422ErrorCreateCustomFieldOptionsSchema,
  type FieldOptionBulk422ErrorCreateCustomFieldOptions,
} from "./models/field-option-bulk422-error-create-custom-field-options.js";
export {
  fieldOptionBulkRequestSchema,
  type FieldOptionBulkRequest,
} from "./models/field-option-bulk-request.js";
export {
  fieldOptionBulkResponseSchema,
  type FieldOptionBulkResponse,
} from "./models/field-option-bulk-response.js";
export { fieldRelSchema, type FieldRel } from "./models/field-rel.js";
export {
  fieldRelFieldRelsRequestSchema,
  type FieldRelFieldRelsRequest,
} from "./models/field-rel-field-rels-request.js";
export {
  fieldRelFieldRelsResponseSchema,
  type FieldRelFieldRelsResponse,
} from "./models/field-rel-field-rels-response.js";
export { fieldRels403ErrorSchema, type FieldRels403Error } from "./models/field-rels403-error.js";
export {
  fieldRels403ErrorModelSchema,
  type FieldRels403ErrorModel,
} from "./models/field-rels403-error-model.js";
export { fieldRelsRequestSchema, type FieldRelsRequest } from "./models/field-rels-request.js";
export { fieldRelsResponseSchema, type FieldRelsResponse } from "./models/field-rels-response.js";
export { fieldValueSchema, type FieldValue } from "./models/field-value.js";
export {
  fieldValueActiveCampaignApiV3FieldsApiSchema,
  type FieldValueActiveCampaignApiV3FieldsApi,
} from "./models/field-value-active-campaign-api-v3-fields-api.js";
export {
  fieldValueContactSyncResponseSchema,
  type FieldValueContactSyncResponse,
} from "./models/field-value-contact-sync-response.js";
export {
  fieldValueContactsFieldValuesResponseSchema,
  type FieldValueContactsFieldValuesResponse,
} from "./models/field-value-contacts-field-values-response.js";
export {
  fieldValueContactsResponseSchema,
  type FieldValueContactsResponse,
} from "./models/field-value-contacts-response.js";
export {
  fieldValueFieldValuesRequestSchema,
  type FieldValueFieldValuesRequest,
} from "./models/field-value-field-values-request.js";
export {
  fieldValueFieldValuesResponseSchema,
  type FieldValueFieldValuesResponse,
} from "./models/field-value-field-values-response.js";
export {
  fieldValueFieldValuesResponseRetrieveAFieldvaluesSchema,
  type FieldValueFieldValuesResponseRetrieveAFieldvalues,
} from "./models/field-value-field-values-response-retrieve-afieldvalues.js";
export { fieldValueWithCdateSchema, type FieldValueWithCdate } from "./models/field-value-with-cdate.js";
export { fieldValues403ErrorSchema, type FieldValues403Error } from "./models/field-values403-error.js";
export {
  fieldValues403ErrorModelSchema,
  type FieldValues403ErrorModel,
} from "./models/field-values403-error-model.js";
export { fieldValuesRequestSchema, type FieldValuesRequest } from "./models/field-values-request.js";
export {
  fieldValuesRequestUpdateACustomFieldValueForContactSchema,
  type FieldValuesRequestUpdateACustomFieldValueForContact,
} from "./models/field-values-request-update-acustom-field-value-for-contact.js";
export { fieldValuesResponseSchema, type FieldValuesResponse } from "./models/field-values-response.js";
export {
  fieldValuesResponseListAllCustomFieldValuesSchema,
  type FieldValuesResponseListAllCustomFieldValues,
} from "./models/field-values-response-list-all-custom-field-values.js";
export {
  fieldValuesResponseRetrieveAFieldvaluesSchema,
  type FieldValuesResponseRetrieveAFieldvalues,
} from "./models/field-values-response-retrieve-afieldvalues.js";
export {
  fieldValuesResponseUpdateACustomFieldValueForContactSchema,
  type FieldValuesResponseUpdateACustomFieldValueForContact,
} from "./models/field-values-response-update-acustom-field-value-for-contact.js";
export { fieldAccountSchema, type FieldAccount } from "./models/field-account.js";
export {
  fieldActiveCampaignApiV3BulkImportApiSchema,
  type FieldActiveCampaignApiV3BulkImportApi,
} from "./models/field-active-campaign-api-v3-bulk-import-api.js";
export {
  fieldActiveCampaignApiV3CustomObjectsApiSchema,
  type FieldActiveCampaignApiV3CustomObjectsApi,
} from "./models/field-active-campaign-api-v3-custom-objects-api.js";
export {
  fieldActiveCampaignApiV3FieldsApiSchema,
  type FieldActiveCampaignApiV3FieldsApi,
} from "./models/field-active-campaign-api-v3-fields-api.js";
export { fieldFieldsRequestSchema, type FieldFieldsRequest } from "./models/field-fields-request.js";
export { fieldFieldsResponseSchema, type FieldFieldsResponse } from "./models/field-fields-response.js";
export {
  fieldFieldsResponseRetrieveACustomFieldContactSchema,
  type FieldFieldsResponseRetrieveACustomFieldContact,
} from "./models/field-fields-response-retrieve-acustom-field-contact.js";
export {
  fieldFieldsResponseUpdateAFieldSchema,
  type FieldFieldsResponseUpdateAField,
} from "./models/field-fields-response-update-afield.js";
export { fieldSchemaSchema, type FieldSchema } from "./models/field-schema.js";
export {
  fieldSchemaCustomObjectsSchemasChildResponseSchema,
  type FieldSchemaCustomObjectsSchemasChildResponse,
} from "./models/field-schema-custom-objects-schemas-child-response.js";
export {
  fieldSchemaCustomObjectsSchemasPublicResponseSchema,
  type FieldSchemaCustomObjectsSchemasPublicResponse,
} from "./models/field-schema-custom-objects-schemas-public-response.js";
export { fieldWithInheritedSchema, type FieldWithInherited } from "./models/field-with-inherited.js";
export { fieldWithSlugSchema, type FieldWithSlug } from "./models/field-with-slug.js";
export { fieldWithValueSchema, type FieldWithValue } from "./models/field-with-value.js";
export {
  fieldWithValueWithValueAsNumberSchema,
  type FieldWithValueWithValueAsNumber,
} from "./models/field-with-value-with-value-as-number.js";
export { fields403ErrorSchema, type Fields403Error } from "./models/fields403-error.js";
export { fields403ErrorModelSchema, type Fields403ErrorModel } from "./models/fields403-error-model.js";
export { fields404ErrorSchema, type Fields404Error } from "./models/fields404-error.js";
export {
  fields404ErrorDeleteAFieldSchema,
  type Fields404ErrorDeleteAField,
} from "./models/fields404-error-delete-afield.js";
export { fieldsRequestSchema, type FieldsRequest } from "./models/fields-request.js";
export {
  fieldsRequestUpdateAFieldSchema,
  type FieldsRequestUpdateAField,
} from "./models/fields-request-update-afield.js";
export { fieldsResponseSchema, type FieldsResponse } from "./models/fields-response.js";
export {
  fieldsResponseCreateAContactCustomFieldSchema,
  type FieldsResponseCreateAContactCustomField,
} from "./models/fields-response-create-acontact-custom-field.js";
export {
  fieldsResponseCreateAContactCustomFieldOneOfSchema,
  type FieldsResponseCreateAContactCustomFieldOneOf,
} from "./models/unions/fields-response-create-acontact-custom-field-one-of.js";
export {
  fieldsResponseRetrieveACustomFieldContactSchema,
  type FieldsResponseRetrieveACustomFieldContact,
} from "./models/fields-response-retrieve-acustom-field-contact.js";
export {
  fieldsResponseUpdateAFieldSchema,
  type FieldsResponseUpdateAField,
} from "./models/fields-response-update-afield.js";
export {
  flowExecutionContactFilterEditSchema,
  type FlowExecutionContactFilterEdit,
} from "./models/flow-execution-contact-filter-edit.js";
export {
  flowExecutionContactListSimpleSchema,
  type FlowExecutionContactListSimple,
} from "./models/flow-execution-contact-list-simple.js";
export {
  flowExecutionContactReadDetailSchema,
  type FlowExecutionContactReadDetail,
} from "./models/flow-execution-contact-read-detail.js";
export {
  FlowExecutionContactStatusEnum,
  flowExecutionContactStatusEnumSchema,
} from "./models/flow-execution-contact-status-enum.js";
export {
  flowExecutionCreateRequestSchema,
  type FlowExecutionCreateRequest,
} from "./models/flow-execution-create-request.js";
export {
  FlowExecutionCreateRequestExecuteForEnum,
  flowExecutionCreateRequestExecuteForEnumSchema,
} from "./models/flow-execution-create-request-execute-for-enum.js";
export { flowExecutionEditSchema, type FlowExecutionEdit } from "./models/flow-execution-edit.js";
export {
  FlowExecutionEditSourceEnum,
  flowExecutionEditSourceEnumSchema,
} from "./models/flow-execution-edit-source-enum.js";
export {
  FlowExecutionExecuteForEnum,
  flowExecutionExecuteForEnumSchema,
} from "./models/flow-execution-execute-for-enum.js";
export { flowExecutionListSchema, type FlowExecutionList } from "./models/flow-execution-list.js";
export {
  flowExecutionReadDetailSchema,
  type FlowExecutionReadDetail,
} from "./models/flow-execution-read-detail.js";
export {
  FlowExecutionStatusEnum,
  flowExecutionStatusEnumSchema,
} from "./models/flow-execution-status-enum.js";
export {
  flowExecutionStepReadDetailSchema,
  type FlowExecutionStepReadDetail,
} from "./models/flow-execution-step-read-detail.js";
export {
  FlowExecutionStepReadDetailStatusEnum,
  flowExecutionStepReadDetailStatusEnumSchema,
} from "./models/flow-execution-step-read-detail-status-enum.js";
export {
  flowExecutionStepWhatsAppMessageSchema,
  type FlowExecutionStepWhatsAppMessage,
} from "./models/flow-execution-step-whats-app-message.js";
export { flowListReadSchema, type FlowListRead } from "./models/flow-list-read.js";
export { flowSimpleReadSchema, type FlowSimpleRead } from "./models/flow-simple-read.js";
export { FlowStatusEnum, flowStatusEnumSchema } from "./models/flow-status-enum.js";
export {
  flowStepContactUpdateCustomPropertySchema,
  type FlowStepContactUpdateCustomProperty,
} from "./models/flow-step-contact-update-custom-property.js";
export { flowStepEditSchema, type FlowStepEdit } from "./models/flow-step-edit.js";
export { flowStepTimeWindowSchema, type FlowStepTimeWindow } from "./models/flow-step-time-window.js";
export {
  flowVersionSimpleListReadSchema,
  type FlowVersionSimpleListRead,
} from "./models/flow-version-simple-list-read.js";
export {
  flowVersionSimpleReadSchema,
  type FlowVersionSimpleRead,
} from "./models/flow-version-simple-read.js";
export { fontsSchema, type Fonts } from "./models/fonts.js";
export { formSchema, type Form } from "./models/form.js";
export { formFormsResponseSchema, type FormFormsResponse } from "./models/form-forms-response.js";
export { forms403ErrorSchema, type Forms403Error } from "./models/forms403-error.js";
export {
  forms403ErrorRetrieveFormsSchema,
  type Forms403ErrorRetrieveForms,
} from "./models/forms403-error-retrieve-forms.js";
export { formsResponseSchema, type FormsResponse } from "./models/forms-response.js";
export { formsResponseForms1Schema, type FormsResponseForms1 } from "./models/forms-response-forms1.js";
export { geoAddressSchema, type GeoAddress } from "./models/geo-address.js";
export { geoIpSchema, type GeoIp } from "./models/geo-ip.js";
export {
  geoIpsGeoAddress404ErrorSchema,
  type GeoIpsGeoAddress404Error,
} from "./models/geo-ips-geo-address404-error.js";
export {
  geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddressSchema,
  type GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress,
} from "./models/geo-ips-geo-address404-error-retrieve-acontacts-geo-ip-address.js";
export {
  geoIpsGeoAddressResponseSchema,
  type GeoIpsGeoAddressResponse,
} from "./models/geo-ips-geo-address-response.js";
export { groupSchema, type Group } from "./models/group.js";
export { groupDefinitionSchema, type GroupDefinition } from "./models/group-definition.js";
export {
  groupDefinitionGroupDefinitionsResponseSchema,
  type GroupDefinitionGroupDefinitionsResponse,
} from "./models/group-definition-group-definitions-response.js";
export {
  groupDefinitionsRequestSchema,
  type GroupDefinitionsRequest,
} from "./models/group-definitions-request.js";
export {
  groupDefinitionsResponseSchema,
  type GroupDefinitionsResponse,
} from "./models/group-definitions-response.js";
export { groupLimitSchema, type GroupLimit } from "./models/group-limit.js";
export { groupLimitsResponseSchema, type GroupLimitsResponse } from "./models/group-limits-response.js";
export { groupMemberSchema, type GroupMember } from "./models/group-member.js";
export {
  groupMemberGroupMembersResponseSchema,
  type GroupMemberGroupMembersResponse,
} from "./models/group-member-group-members-response.js";
export {
  groupMemberGroupMembersResponseGetCustomFieldToFieldGroupSchema,
  type GroupMemberGroupMembersResponseGetCustomFieldToFieldGroup,
} from "./models/group-member-group-members-response-get-custom-field-to-field-group.js";
export { groupMembers403ErrorSchema, type GroupMembers403Error } from "./models/group-members403-error.js";
export {
  groupMembers403ErrorModelSchema,
  type GroupMembers403ErrorModel,
} from "./models/group-members403-error-model.js";
export { groupMembers404ErrorSchema, type GroupMembers404Error } from "./models/group-members404-error.js";
export {
  groupMembers404ErrorModelSchema,
  type GroupMembers404ErrorModel,
} from "./models/group-members404-error-model.js";
export {
  groupMembers404ErrorWithErrorsSchema,
  type GroupMembers404ErrorWithErrors,
} from "./models/group-members404-error-with-errors.js";
export {
  groupMembers404ErrorWithErrorsModelSchema,
  type GroupMembers404ErrorWithErrorsModel,
} from "./models/group-members404-error-with-errors-model.js";
export { groupMembers422ErrorSchema, type GroupMembers422Error } from "./models/group-members422-error.js";
export {
  groupMembers422ErrorModelSchema,
  type GroupMembers422ErrorModel,
} from "./models/group-members422-error-model.js";
export { groupMembersRequestSchema, type GroupMembersRequest } from "./models/group-members-request.js";
export {
  groupMembersRequestUpdateCustomFieldFieldGroupSchema,
  type GroupMembersRequestUpdateCustomFieldFieldGroup,
} from "./models/group-members-request-update-custom-field-field-group.js";
export { groupMembersResponseSchema, type GroupMembersResponse } from "./models/group-members-response.js";
export {
  groupMembersResponseGetAllCustomFieldGroupsSchema,
  type GroupMembersResponseGetAllCustomFieldGroups,
} from "./models/group-members-response-get-all-custom-field-groups.js";
export {
  groupMembersResponseGetCustomFieldToFieldGroupSchema,
  type GroupMembersResponseGetCustomFieldToFieldGroup,
} from "./models/group-members-response-get-custom-field-to-field-group.js";
export { GroupOperator, groupOperatorSchema } from "./models/group-operator.js";
export { groupGroupsRequestSchema, type GroupGroupsRequest } from "./models/group-groups-request.js";
export { groupGroupsResponseSchema, type GroupGroupsResponse } from "./models/group-groups-response.js";
export {
  groupGroupsResponseUpdateAGroupSchema,
  type GroupGroupsResponseUpdateAGroup,
} from "./models/group-groups-response-update-agroup.js";
export { groupWithPAdminSchema, type GroupWithPAdmin } from "./models/group-with-padmin.js";
export { groups403ErrorSchema, type Groups403Error } from "./models/groups403-error.js";
export { groups403ErrorModelSchema, type Groups403ErrorModel } from "./models/groups403-error-model.js";
export { groupsRequestSchema, type GroupsRequest } from "./models/groups-request.js";
export {
  groupsRequestUpdateAGroupSchema,
  type GroupsRequestUpdateAGroup,
} from "./models/groups-request-update-agroup.js";
export { groupsResponseSchema, type GroupsResponse } from "./models/groups-response.js";
export {
  groupsResponseListAllGroupsSchema,
  type GroupsResponseListAllGroups,
} from "./models/groups-response-list-all-groups.js";
export {
  groupsResponseRetrieveAGroupSchema,
  type GroupsResponseRetrieveAGroup,
} from "./models/groups-response-retrieve-agroup.js";
export {
  groupsResponseUpdateAGroupSchema,
  type GroupsResponseUpdateAGroup,
} from "./models/groups-response-update-agroup.js";
export { headerSchema, type Header } from "./models/header.js";
export { hostedAccountsSchema, type HostedAccounts } from "./models/unions/hosted-accounts.js";
export { iconsSchema, type Icons } from "./models/icons.js";
export { iconsSchemaSchema, type IconsSchema } from "./models/icons-schema.js";
export {
  importBulkImportRequestSchema,
  type ImportBulkImportRequest,
} from "./models/import-bulk-import-request.js";
export {
  importBulkImportResponseSchema,
  type ImportBulkImportResponse,
} from "./models/import-bulk-import-response.js";
export {
  importBulkImportResponseBulkImportContactsSchema,
  type ImportBulkImportResponseBulkImportContacts,
} from "./models/unions/import-bulk-import-response-bulk-import-contacts.js";
export { importInfo400ErrorSchema, type ImportInfo400Error } from "./models/import-info400-error.js";
export {
  importInfo400ErrorBulkImportStatusInfoSchema,
  type ImportInfo400ErrorBulkImportStatusInfo,
} from "./models/import-info400-error-bulk-import-status-info.js";
export { importInfoResponseSchema, type ImportInfoResponse } from "./models/import-info-response.js";
export { insightCardMetadataSchema, type InsightCardMetadata } from "./models/insight-card-metadata.js";
export { insightCardResponseSchema, type InsightCardResponse } from "./models/insight-card-response.js";
export { invalidTemplateIdSchema, type InvalidTemplateId } from "./models/invalid-template-id.js";
export { labelsSchema, type Labels } from "./models/labels.js";
export { labelsSchemaSchema, type LabelsSchema } from "./models/labels-schema.js";
export { labelsVariantJltaybSchema, type LabelsVariantJltayb } from "./models/labels-variant-jltayb.js";
export { LanguageEnum, languageEnumSchema } from "./models/language-enum.js";
export { linksSchema, type Links } from "./models/links.js";
export { linksAccountSchema, type LinksAccount } from "./models/links-account.js";
export { linksAccountContactSchema, type LinksAccountContact } from "./models/links-account-contact.js";
export {
  linksAccountCustomFieldDatumSchema,
  type LinksAccountCustomFieldDatum,
} from "./models/links-account-custom-field-datum.js";
export {
  linksAccountCustomFieldMetumSchema,
  type LinksAccountCustomFieldMetum,
} from "./models/links-account-custom-field-metum.js";
export {
  linksActiveCampaignApiV3AddressesApiSchema,
  type LinksActiveCampaignApiV3AddressesApi,
} from "./models/links-active-campaign-api-v3-addresses-api.js";
export {
  linksActiveCampaignApiV3AutomationsApiSchema,
  type LinksActiveCampaignApiV3AutomationsApi,
} from "./models/links-active-campaign-api-v3-automations-api.js";
export {
  linksActiveCampaignApiV3CalendarsApiSchema,
  type LinksActiveCampaignApiV3CalendarsApi,
} from "./models/links-active-campaign-api-v3-calendars-api.js";
export {
  linksActiveCampaignApiV3CampaignsApiSchema,
  type LinksActiveCampaignApiV3CampaignsApi,
} from "./models/links-active-campaign-api-v3-campaigns-api.js";
export {
  linksActiveCampaignApiV3ContactsApiSchema,
  type LinksActiveCampaignApiV3ContactsApi,
} from "./models/links-active-campaign-api-v3-contacts-api.js";
export {
  linksActiveCampaignApiV3EcommerceApiSchema,
  type LinksActiveCampaignApiV3EcommerceApi,
} from "./models/links-active-campaign-api-v3-ecommerce-api.js";
export {
  linksActiveCampaignApiV3FieldsApiSchema,
  type LinksActiveCampaignApiV3FieldsApi,
} from "./models/links-active-campaign-api-v3-fields-api.js";
export {
  linksActiveCampaignApiV3FormsApiSchema,
  type LinksActiveCampaignApiV3FormsApi,
} from "./models/links-active-campaign-api-v3-forms-api.js";
export {
  linksActiveCampaignApiV3GroupsApiSchema,
  type LinksActiveCampaignApiV3GroupsApi,
} from "./models/links-active-campaign-api-v3-groups-api.js";
export {
  linksActiveCampaignApiV3ListsApiSchema,
  type LinksActiveCampaignApiV3ListsApi,
} from "./models/links-active-campaign-api-v3-lists-api.js";
export {
  linksActiveCampaignApiV3MessagesApiSchema,
  type LinksActiveCampaignApiV3MessagesApi,
} from "./models/links-active-campaign-api-v3-messages-api.js";
export {
  linksActiveCampaignApiV3OtherApiSchema,
  type LinksActiveCampaignApiV3OtherApi,
} from "./models/links-active-campaign-api-v3-other-api.js";
export {
  linksActiveCampaignApiV3SavedResponsesApiSchema,
  type LinksActiveCampaignApiV3SavedResponsesApi,
} from "./models/links-active-campaign-api-v3-saved-responses-api.js";
export {
  linksActiveCampaignApiV3TagsApiSchema,
  type LinksActiveCampaignApiV3TagsApi,
} from "./models/links-active-campaign-api-v3-tags-api.js";
export {
  linksActiveCampaignApiV3TasksApiSchema,
  type LinksActiveCampaignApiV3TasksApi,
} from "./models/links-active-campaign-api-v3-tasks-api.js";
export {
  linksActiveCampaignApiV3UsersApiSchema,
  type LinksActiveCampaignApiV3UsersApi,
} from "./models/links-active-campaign-api-v3-users-api.js";
export { linksAutomationSchema, type LinksAutomation } from "./models/links-automation.js";
export { linksBounceLogSchema, type LinksBounceLog } from "./models/links-bounce-log.js";
export { linksCampaignSchema, type LinksCampaign } from "./models/links-campaign.js";
export {
  linksCampaignsLinksResponseSchema,
  type LinksCampaignsLinksResponse,
} from "./models/links-campaigns-links-response.js";
export { linksConfigSchema, type LinksConfig } from "./models/links-config.js";
export { linksConnectionSchema, type LinksConnection } from "./models/links-connection.js";
export { linksContactSchema, type LinksContact } from "./models/links-contact.js";
export {
  linksContactAutomationSchema,
  type LinksContactAutomation,
} from "./models/links-contact-automation.js";
export { linksContactDealSchema, type LinksContactDeal } from "./models/links-contact-deal.js";
export { linksContactGoalSchema, type LinksContactGoal } from "./models/links-contact-goal.js";
export { linksContactListSchema, type LinksContactList } from "./models/links-contact-list.js";
export { linksContactTagSchema, type LinksContactTag } from "./models/links-contact-tag.js";
export {
  linksContactActiveCampaignApiV3FieldsApiSchema,
  type LinksContactActiveCampaignApiV3FieldsApi,
} from "./models/links-contact-active-campaign-api-v3-fields-api.js";
export { linksDealSchema, type LinksDeal } from "./models/links-deal.js";
export {
  linksDealCustomFieldDatumSchema,
  type LinksDealCustomFieldDatum,
} from "./models/links-deal-custom-field-datum.js";
export {
  linksDealCustomFieldMetumSchema,
  type LinksDealCustomFieldMetum,
} from "./models/links-deal-custom-field-metum.js";
export { linksDealGroupSchema, type LinksDealGroup } from "./models/links-deal-group.js";
export { linksDealGroupUserSchema, type LinksDealGroupUser } from "./models/links-deal-group-user.js";
export {
  linksDealGroupDealGroupGetInaccessibleDealGroupsResponseSchema,
  type LinksDealGroupDealGroupGetInaccessibleDealGroupsResponse,
} from "./models/links-deal-group-deal-group-get-inaccessible-deal-groups-response.js";
export { linksDealRoleSchema, type LinksDealRole } from "./models/links-deal-role.js";
export { linksDealStageSchema, type LinksDealStage } from "./models/links-deal-stage.js";
export { linksDealTaskSchema, type LinksDealTask } from "./models/links-deal-task.js";
export {
  linksDealTaskDealTasktypesDealTasksResponseSchema,
  type LinksDealTaskDealTasktypesDealTasksResponse,
} from "./models/links-deal-task-deal-tasktypes-deal-tasks-response.js";
export {
  linksDealActiveCampaignApiV3DealsApiSchema,
  type LinksDealActiveCampaignApiV3DealsApi,
} from "./models/links-deal-active-campaign-api-v3-deals-api.js";
export {
  linksDealContactDealsResponseSchema,
  type LinksDealContactDealsResponse,
} from "./models/links-deal-contact-deals-response.js";
export {
  linksDealDealTasktypesDealTasksResponseSchema,
  type LinksDealDealTasktypesDealTasksResponse,
} from "./models/links-deal-deal-tasktypes-deal-tasks-response.js";
export { linksEcomOrderSchema, type LinksEcomOrder } from "./models/links-ecom-order.js";
export {
  linksEcomOrderProductSchema,
  type LinksEcomOrderProduct,
} from "./models/links-ecom-order-product.js";
export { linksFieldOptionSchema, type LinksFieldOption } from "./models/links-field-option.js";
export { linksFieldValueSchema, type LinksFieldValue } from "./models/links-field-value.js";
export { linksGeoIpSchema, type LinksGeoIp } from "./models/links-geo-ip.js";
export { linksGroupSchema, type LinksGroup } from "./models/links-group.js";
export { linksGroupDefinitionSchema, type LinksGroupDefinition } from "./models/links-group-definition.js";
export { linksGroupLimitSchema, type LinksGroupLimit } from "./models/links-group-limit.js";
export {
  linksLinksCampaignsLinksResponseSchema,
  type LinksLinksCampaignsLinksResponse,
} from "./models/links-links-campaigns-links-response.js";
export { linksListGroupSchema, type LinksListGroup } from "./models/links-list-group.js";
export { linksMessageSchema, type LinksMessage } from "./models/links-message.js";
export { linksNoteSchema, type LinksNote } from "./models/links-note.js";
export { linksScoreValueSchema, type LinksScoreValue } from "./models/links-score-value.js";
export {
  linksTasktypeOutcomeRelSchema,
  type LinksTasktypeOutcomeRel,
} from "./models/links-tasktype-outcome-rel.js";
export { linksUserSchema, type LinksUser } from "./models/links-user.js";
export { linksUserGroupSchema, type LinksUserGroup } from "./models/links-user-group.js";
export { linksWithAutomationSchema, type LinksWithAutomation } from "./models/links-with-automation.js";
export { linksWithBounceLogsSchema, type LinksWithBounceLogs } from "./models/links-with-bounce-logs.js";
export { linksWithContactSchema, type LinksWithContact } from "./models/links-with-contact.js";
export { linksWithDealSchema, type LinksWithDeal } from "./models/links-with-deal.js";
export {
  linksWithDealActivitiesSchema,
  type LinksWithDealActivities,
} from "./models/links-with-deal-activities.js";
export { listSchema, type List } from "./models/list.js";
export {
  listAccountForSnapshotResponseSchema,
  type ListAccountForSnapshotResponse,
} from "./models/list-account-for-snapshot-response.js";
export { listGroupSchema, type ListGroup } from "./models/list-group.js";
export {
  listGroupListGroupsResponseSchema,
  type ListGroupListGroupsResponse,
} from "./models/list-group-list-groups-response.js";
export { listGroups403ErrorSchema, type ListGroups403Error } from "./models/list-groups403-error.js";
export {
  listGroups403ErrorCreateAListGroupPermissionSchema,
  type ListGroups403ErrorCreateAListGroupPermission,
} from "./models/list-groups403-error-create-alist-group-permission.js";
export { listGroupsRequestSchema, type ListGroupsRequest } from "./models/list-groups-request.js";
export { listGroupsResponseSchema, type ListGroupsResponse } from "./models/list-groups-response.js";
export { listListsResponseSchema, type ListListsResponse } from "./models/list-lists-response.js";
export { listWithUseridSchema, type ListWithUserid } from "./models/list-with-userid.js";
export { lists403ErrorSchema, type Lists403Error } from "./models/lists403-error.js";
export { lists403ErrorModelSchema, type Lists403ErrorModel } from "./models/lists403-error-model.js";
export {
  lists403ErrorDeleteAListSchema,
  type Lists403ErrorDeleteAList,
} from "./models/lists403-error-delete-alist.js";
export {
  lists403ErrorDeleteAListModelSchema,
  type Lists403ErrorDeleteAListModel,
} from "./models/lists403-error-delete-alist-model.js";
export { lists404ErrorSchema, type Lists404Error } from "./models/lists404-error.js";
export {
  lists404ErrorRetrieveAListSchema,
  type Lists404ErrorRetrieveAList,
} from "./models/lists404-error-retrieve-alist.js";
export {
  listsExclusions403ErrorSchema,
  type ListsExclusions403Error,
} from "./models/lists-exclusions403-error.js";
export {
  listsExclusions403ErrorUpdateAnExclusionSchema,
  type ListsExclusions403ErrorUpdateAnExclusion,
} from "./models/lists-exclusions403-error-update-an-exclusion.js";
export {
  listsExclusions404ErrorSchema,
  type ListsExclusions404Error,
} from "./models/lists-exclusions404-error.js";
export {
  listsExclusions404ErrorModelSchema,
  type ListsExclusions404ErrorModel,
} from "./models/lists-exclusions404-error-model.js";
export {
  listsExclusions422ErrorSchema,
  type ListsExclusions422Error,
} from "./models/lists-exclusions422-error.js";
export {
  listsExclusions422ErrorModelSchema,
  type ListsExclusions422ErrorModel,
} from "./models/lists-exclusions422-error-model.js";
export {
  listsExclusionsRequestSchema,
  type ListsExclusionsRequest,
} from "./models/lists-exclusions-request.js";
export {
  listsExclusionsResponseSchema,
  type ListsExclusionsResponse,
} from "./models/lists-exclusions-response.js";
export {
  listsExclusionsResponseExclusionsRetrieveAListSchema,
  type ListsExclusionsResponseExclusionsRetrieveAList,
} from "./models/lists-exclusions-response-exclusions-retrieve-alist.js";
export { listsRequestSchema, type ListsRequest } from "./models/lists-request.js";
export { listsResponseSchema, type ListsResponse } from "./models/lists-response.js";
export {
  listsResponseRetrieveAListSchema,
  type ListsResponseRetrieveAList,
} from "./models/lists-response-retrieve-alist.js";
export {
  listsResponseRetrieveAllListsSchema,
  type ListsResponseRetrieveAllLists,
} from "./models/lists-response-retrieve-all-lists.js";
export { localEventSchema, type LocalEvent } from "./models/local-event.js";
export {
  localeCatalogsResponseSchema,
  type LocaleCatalogsResponse,
} from "./models/locale-catalogs-response.js";
export { localevent403ErrorSchema, type Localevent403Error } from "./models/localevent403-error.js";
export {
  localevent403ErrorLocalEventsSchema,
  type Localevent403ErrorLocalEvents,
} from "./models/localevent403-error-local-events.js";
export { localeventRequestSchema, type LocaleventRequest } from "./models/localevent-request.js";
export { locationMessageSchema, type LocationMessage } from "./models/location-message.js";
export { matchAllAttributeDoSchema, type MatchAllAttributeDo } from "./models/match-all-attribute-do.js";
export { matchAllDataDoSchema, type MatchAllDataDo } from "./models/match-all-data-do.js";
export {
  matchAllResponseRootDoSchema,
  type MatchAllResponseRootDo,
} from "./models/match-all-response-root-do.js";
export { matchAttributeDoSchema, type MatchAttributeDo } from "./models/match-attribute-do.js";
export { matchDataDoSchema, type MatchDataDo } from "./models/match-data-do.js";
export { matchResponseRootDoSchema, type MatchResponseRootDo } from "./models/match-response-root-do.js";
export { MaxWaitTimeUnitEnum, maxWaitTimeUnitEnumSchema } from "./models/max-wait-time-unit-enum.js";
export { messageSchema, type Message } from "./models/message.js";
export { MessageSourceEnum, messageSourceEnumSchema } from "./models/message-source-enum.js";
export { MessageStatusEnum, messageStatusEnumSchema } from "./models/message-status-enum.js";
export { MessageTypeEnum, messageTypeEnumSchema } from "./models/message-type-enum.js";
export {
  messageMessagesRequestSchema,
  type MessageMessagesRequest,
} from "./models/message-messages-request.js";
export {
  messageMessagesResponseSchema,
  type MessageMessagesResponse,
} from "./models/message-messages-response.js";
export {
  messageMessagesResponseListAllMessagesSchema,
  type MessageMessagesResponseListAllMessages,
} from "./models/message-messages-response-list-all-messages.js";
export {
  messageMessagesResponseRetrieveAMessageSchema,
  type MessageMessagesResponseRetrieveAMessage,
} from "./models/message-messages-response-retrieve-amessage.js";
export {
  messageMessagesResponseUpdateAMessageSchema,
  type MessageMessagesResponseUpdateAMessage,
} from "./models/message-messages-response-update-amessage.js";
export { messages404ErrorSchema, type Messages404Error } from "./models/messages404-error.js";
export { messages404ErrorModelSchema, type Messages404ErrorModel } from "./models/messages404-error-model.js";
export { messagesRequestSchema, type MessagesRequest } from "./models/messages-request.js";
export {
  messagesRequestUpdateAMessageSchema,
  type MessagesRequestUpdateAMessage,
} from "./models/messages-request-update-amessage.js";
export { messagesResponseSchema, type MessagesResponse } from "./models/messages-response.js";
export {
  messagesResponseListAllMessagesSchema,
  type MessagesResponseListAllMessages,
} from "./models/messages-response-list-all-messages.js";
export {
  messagesResponseRetrieveAMessageSchema,
  type MessagesResponseRetrieveAMessage,
} from "./models/messages-response-retrieve-amessage.js";
export {
  messagesResponseUpdateAMessageSchema,
  type MessagesResponseUpdateAMessage,
} from "./models/messages-response-update-amessage.js";
export { metaSchema, type Meta } from "./models/meta.js";
export {
  metaAccountContactsResponseSchema,
  type MetaAccountContactsResponse,
} from "./models/meta-account-contacts-response.js";
export {
  metaAccountContactsResponseRetrieveAnAssociationSchema,
  type MetaAccountContactsResponseRetrieveAnAssociation,
} from "./models/meta-account-contacts-response-retrieve-an-association.js";
export {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./models/meta-active-campaign-api-v3-addresses-api.js";
export {
  metaActiveCampaignApiV3AutomationsApiSchema,
  type MetaActiveCampaignApiV3AutomationsApi,
} from "./models/meta-active-campaign-api-v3-automations-api.js";
export {
  metaActiveCampaignApiV3ContactsApiSchema,
  type MetaActiveCampaignApiV3ContactsApi,
} from "./models/meta-active-campaign-api-v3-contacts-api.js";
export {
  metaActiveCampaignApiV3CustomObjectsApiSchema,
  type MetaActiveCampaignApiV3CustomObjectsApi,
} from "./models/meta-active-campaign-api-v3-custom-objects-api.js";
export {
  metaActiveCampaignApiV3DealsApiSchema,
  type MetaActiveCampaignApiV3DealsApi,
} from "./models/meta-active-campaign-api-v3-deals-api.js";
export {
  metaActiveCampaignSmsBroadcastBroadcastsApiSchema,
  type MetaActiveCampaignSmsBroadcastBroadcastsApi,
} from "./models/meta-active-campaign-sms-broadcast-broadcasts-api.js";
export {
  metaActiveCampaignSmsBroadcastRecipientsApiSchema,
  type MetaActiveCampaignSmsBroadcastRecipientsApi,
} from "./models/meta-active-campaign-sms-broadcast-recipients-api.js";
export {
  metaBroadcastListResponseSchema,
  type MetaBroadcastListResponse,
} from "./models/meta-broadcast-list-response.js";
export {
  metaContactAutomationsResponseSchema,
  type MetaContactAutomationsResponse,
} from "./models/meta-contact-automations-response.js";
export {
  metaContactDealsResponseSchema,
  type MetaContactDealsResponse,
} from "./models/meta-contact-deals-response.js";
export { metaContactsResponseSchema, type MetaContactsResponse } from "./models/meta-contacts-response.js";
export {
  metaListsExclusionsResponseSchema,
  type MetaListsExclusionsResponse,
} from "./models/meta-lists-exclusions-response.js";
export {
  metaPrismUrlWhitelistingsResponseSchema,
  type MetaPrismUrlWhitelistingsResponse,
} from "./models/meta-prism-url-whitelistings-response.js";
export { metaWithoutCurrenciesSchema, type MetaWithoutCurrencies } from "./models/meta-without-currencies.js";
export {
  missingDealIdsParameterSchema,
  type MissingDealIdsParameter,
} from "./models/missing-deal-ids-parameter.js";
export { NextActionEnum, nextActionEnumSchema } from "./models/next-action-enum.js";
export { nonExistingUserSchema, type NonExistingUser } from "./models/non-existing-user.js";
export { noteSchema, type Note } from "./models/note.js";
export {
  noteAccountsNotesResponseSchema,
  type NoteAccountsNotesResponse,
} from "./models/note-accounts-notes-response.js";
export {
  noteActiveCampaignApiV3ContactsApiSchema,
  type NoteActiveCampaignApiV3ContactsApi,
} from "./models/note-active-campaign-api-v3-contacts-api.js";
export {
  noteActiveCampaignApiV3DealsApiSchema,
  type NoteActiveCampaignApiV3DealsApi,
} from "./models/note-active-campaign-api-v3-deals-api.js";
export {
  noteActiveCampaignApiV3NotesApiSchema,
  type NoteActiveCampaignApiV3NotesApi,
} from "./models/note-active-campaign-api-v3-notes-api.js";
export {
  noteDealsNotesRequestSchema,
  type NoteDealsNotesRequest,
} from "./models/note-deals-notes-request.js";
export {
  noteDealsNotesResponseSchema,
  type NoteDealsNotesResponse,
} from "./models/note-deals-notes-response.js";
export { noteNotesRequestSchema, type NoteNotesRequest } from "./models/note-notes-request.js";
export {
  noteNotesRequestUpdateANoteSchema,
  type NoteNotesRequestUpdateANote,
} from "./models/note-notes-request-update-anote.js";
export { noteNotesResponseSchema, type NoteNotesResponse } from "./models/note-notes-response.js";
export { noteWithoutIsDraftSchema, type NoteWithoutIsDraft } from "./models/note-without-is-draft.js";
export { notes403ErrorSchema, type Notes403Error } from "./models/notes403-error.js";
export { notes403ErrorModelSchema, type Notes403ErrorModel } from "./models/notes403-error-model.js";
export { notesRequestSchema, type NotesRequest } from "./models/notes-request.js";
export {
  notesRequestUpdateANoteSchema,
  type NotesRequestUpdateANote,
} from "./models/notes-request-update-anote.js";
export { notesResponseSchema, type NotesResponse } from "./models/notes-response.js";
export {
  notesResponseCreateANoteSchema,
  type NotesResponseCreateANote,
} from "./models/notes-response-create-anote.js";
export {
  notesResponseRetrieveANoteSchema,
  type NotesResponseRetrieveANote,
} from "./models/notes-response-retrieve-anote.js";
export {
  notesResponseUpdateANoteSchema,
  type NotesResponseUpdateANote,
} from "./models/notes-response-update-anote.js";
export { Operator, operatorSchema } from "./models/operator.js";
export { OperatorAggFieldDo, operatorAggFieldDoSchema } from "./models/operator-agg-field-do.js";
export { OperatorFieldDo, operatorFieldDoSchema } from "./models/operator-field-do.js";
export { OptOut, optOutSchema } from "./models/opt-out.js";
export { optionsSchema, type Options } from "./models/options.js";
export { optionsFormSchema, type OptionsForm } from "./models/options-form.js";
export { orderDiscountsSchema, type OrderDiscounts } from "./models/order-discounts.js";
export {
  orderDiscountsEcomOrderSchema,
  type OrderDiscountsEcomOrder,
} from "./models/order-discounts-ecom-order.js";
export { orderProductsSchema, type OrderProducts } from "./models/order-products.js";
export {
  orderProductsEcomOrderSchema,
  type OrderProductsEcomOrder,
} from "./models/order-products-ecom-order.js";
export { organizationSchema, type Organization } from "./models/organization.js";
export { otherErrorSchema, type OtherError } from "./models/other-error.js";
export { ownerSchema, type Owner } from "./models/owner.js";
export { ownerNoteSchema, type OwnerNote } from "./models/owner-note.js";
export { pageDoSchema, type PageDo } from "./models/page-do.js";
export { pageInputSchema, type PageInput } from "./models/page-input.js";
export { pageInputMetaSchema, type PageInputMeta } from "./models/page-input-meta.js";
export {
  paginatedConversationReadSimpleListSchema,
  type PaginatedConversationReadSimpleList,
} from "./models/paginated-conversation-read-simple-list.js";
export {
  paginatedFlowExecutionContactListSimpleListSchema,
  type PaginatedFlowExecutionContactListSimpleList,
} from "./models/paginated-flow-execution-contact-list-simple-list.js";
export {
  paginatedFlowExecutionListListSchema,
  type PaginatedFlowExecutionListList,
} from "./models/paginated-flow-execution-list-list.js";
export {
  paginatedWhatsAppTemplateSimpleReadListSchema,
  type PaginatedWhatsAppTemplateSimpleReadList,
} from "./models/paginated-whats-app-template-simple-read-list.js";
export { paginationSchema, type Pagination } from "./models/pagination.js";
export { paramModelSchema, type ParamModel } from "./models/param-model.js";
export { parametersSchema, type Parameters } from "./models/unions/parameters.js";
export {
  parametersApiViolationSchema,
  type ParametersApiViolation,
} from "./models/unions/parameters-api-violation.js";
export { patchedContactEditSchema, type PatchedContactEdit } from "./models/patched-contact-edit.js";
export {
  patchedConversationEditSchema,
  type PatchedConversationEdit,
} from "./models/patched-conversation-edit.js";
export { personalizationSchema, type Personalization } from "./models/personalization.js";
export {
  personalizationPersonalizationsRequestSchema,
  type PersonalizationPersonalizationsRequest,
} from "./models/personalization-personalizations-request.js";
export {
  personalizationPersonalizationsResponseSchema,
  type PersonalizationPersonalizationsResponse,
} from "./models/personalization-personalizations-response.js";
export {
  personalizationPersonalizationsResponseEditVariableSchema,
  type PersonalizationPersonalizationsResponseEditVariable,
} from "./models/personalization-personalizations-response-edit-variable.js";
export {
  personalizationPersonalizationsResponseRetrieveVariableSchema,
  type PersonalizationPersonalizationsResponseRetrieveVariable,
} from "./models/personalization-personalizations-response-retrieve-variable.js";
export {
  personalizations400ErrorSchema,
  type Personalizations400Error,
} from "./models/personalizations400-error.js";
export {
  personalizations400ErrorDeleteVariableSchema,
  type Personalizations400ErrorDeleteVariable,
} from "./models/personalizations400-error-delete-variable.js";
export {
  personalizations404ErrorSchema,
  type Personalizations404Error,
} from "./models/personalizations404-error.js";
export {
  personalizations404ErrorModelSchema,
  type Personalizations404ErrorModel,
} from "./models/personalizations404-error-model.js";
export {
  personalizationsLockResponseSchema,
  type PersonalizationsLockResponse,
} from "./models/personalizations-lock-response.js";
export {
  personalizationsRequestSchema,
  type PersonalizationsRequest,
} from "./models/personalizations-request.js";
export {
  personalizationsResponseSchema,
  type PersonalizationsResponse,
} from "./models/personalizations-response.js";
export {
  personalizationsResponseCreateVariableSchema,
  type PersonalizationsResponseCreateVariable,
} from "./models/personalizations-response-create-variable.js";
export {
  personalizationsResponseEditVariableSchema,
  type PersonalizationsResponseEditVariable,
} from "./models/personalizations-response-edit-variable.js";
export {
  personalizationsResponseRetrieveVariableSchema,
  type PersonalizationsResponseRetrieveVariable,
} from "./models/personalizations-response-retrieve-variable.js";
export {
  personalizationsUnlockResponseSchema,
  type PersonalizationsUnlockResponse,
} from "./models/personalizations-unlock-response.js";
export {
  pipelineListPaginationSchema,
  type PipelineListPagination,
} from "./models/pipeline-list-pagination.js";
export { pipelineListResponseSchema, type PipelineListResponse } from "./models/pipeline-list-response.js";
export { pipelineResponseSchema, type PipelineResponse } from "./models/pipeline-response.js";
export { pipelineSummarySchema, type PipelineSummary } from "./models/pipeline-summary.js";
export {
  pipelineSyncConfigResponseSchema,
  type PipelineSyncConfigResponse,
} from "./models/pipeline-sync-config-response.js";
export {
  pipelineSyncTargetResponseSchema,
  type PipelineSyncTargetResponse,
} from "./models/pipeline-sync-target-response.js";
export { pipelinesSchema, type Pipelines } from "./models/unions/pipelines.js";
export { pipelinesListResponseSchema, type PipelinesListResponse } from "./models/pipelines-list-response.js";
export { pipelinesSummarySchema, type PipelinesSummary } from "./models/pipelines-summary.js";
export {
  pipelinesSummaryResponseSchema,
  type PipelinesSummaryResponse,
} from "./models/pipelines-summary-response.js";
export { plusAppendSchema, type PlusAppend } from "./models/plus-append.js";
export {
  prismUrlWhitelistingsRequestSchema,
  type PrismUrlWhitelistingsRequest,
} from "./models/prism-url-whitelistings-request.js";
export {
  prismUrlWhitelistingsResponseSchema,
  type PrismUrlWhitelistingsResponse,
} from "./models/prism-url-whitelistings-response.js";
export { productEntitlementDtoSchema, type ProductEntitlementDto } from "./models/product-entitlement-dto.js";
export {
  productEntitlementLimitDtoSchema,
  type ProductEntitlementLimitDto,
} from "./models/product-entitlement-limit-dto.js";
export {
  productEntitlementPricingDtoSchema,
  type ProductEntitlementPricingDto,
} from "./models/product-entitlement-pricing-dto.js";
export {
  profileDocumentListResponseSchema,
  type ProfileDocumentListResponse,
} from "./models/profile-document-list-response.js";
export {
  profileDocumentResponseSchema,
  type ProfileDocumentResponse,
} from "./models/profile-document-response.js";
export { profileListResponseSchema, type ProfileListResponse } from "./models/profile-list-response.js";
export { profileResponseSchema, type ProfileResponse } from "./models/profile-response.js";
export { profilesSchema, type Profiles } from "./models/unions/profiles.js";
export { querySchema, type Query } from "./models/query.js";
export { queryLogSchema, type QueryLog } from "./models/query-log.js";
export { quotaStatusResponseSchema, type QuotaStatusResponse } from "./models/quota-status-response.js";
export { rangeInfoSchema, type RangeInfo } from "./models/range-info.js";
export { recipientSchema, type Recipient } from "./models/recipient.js";
export { recipientsResponseSchema, type RecipientsResponse } from "./models/recipients-response.js";
export { recordModelSchema, type RecordModel } from "./models/record-model.js";
export {
  recordCustomObjectsRecordsRequestSchema,
  type RecordCustomObjectsRecordsRequest,
} from "./models/record-custom-objects-records-request.js";
export {
  recordCustomObjectsRecordsResponseSchema,
  type RecordCustomObjectsRecordsResponse,
} from "./models/record-custom-objects-records-response.js";
export {
  recordsExternal400ErrorSchema,
  type RecordsExternal400Error,
} from "./models/records-external400-error.js";
export {
  recordsExternal400ErrorGetASingleRecordUsingExternalIdSchema,
  type RecordsExternal400ErrorGetASingleRecordUsingExternalId,
} from "./models/records-external400-error-get-asingle-record-using-external-id.js";
export {
  recordsExternalResponseSchema,
  type RecordsExternalResponse,
} from "./models/records-external-response.js";
export { relationshipSchema, type Relationship } from "./models/relationship.js";
export { relationshipSchemaSchema, type RelationshipSchema } from "./models/relationship-schema.js";
export { relationshipsSchema, type Relationships } from "./models/relationships.js";
export { relationshipsRecordSchema, type RelationshipsRecord } from "./models/relationships-record.js";
export {
  relationshipsRecordCustomObjectsRecordsRequestSchema,
  type RelationshipsRecordCustomObjectsRecordsRequest,
} from "./models/relationships-record-custom-objects-records-request.js";
export {
  relationshipsRecordCustomObjectsRecordsResponseSchema,
  type RelationshipsRecordCustomObjectsRecordsResponse,
} from "./models/relationships-record-custom-objects-records-response.js";
export { relationshipsSchemaSchema, type RelationshipsSchema } from "./models/relationships-schema.js";
export {
  relationshipsSchemaCustomObjectsSchemasChildResponseSchema,
  type RelationshipsSchemaCustomObjectsSchemasChildResponse,
} from "./models/relationships-schema-custom-objects-schemas-child-response.js";
export {
  relationshipsWithInheritedSchema,
  type RelationshipsWithInherited,
} from "./models/relationships-with-inherited.js";
export { replySchema, type Reply } from "./models/reply.js";
export { rootDoSchema, type RootDo } from "./models/root-do.js";
export { rootErrorDoSchema, type RootErrorDo } from "./models/root-error-do.js";
export { rootErrorDoErrorSchema, type RootErrorDoError } from "./models/root-error-do-error.js";
export { rootSuccessDoSchema, type RootSuccessDo } from "./models/root-success-do.js";
export { savedResponseSchema, type SavedResponse } from "./models/saved-response.js";
export {
  savedResponseSavedResponsesRequestSchema,
  type SavedResponseSavedResponsesRequest,
} from "./models/saved-response-saved-responses-request.js";
export {
  savedResponseSavedResponsesResponseSchema,
  type SavedResponseSavedResponsesResponse,
} from "./models/saved-response-saved-responses-response.js";
export {
  savedResponseSavedResponsesResponseUpdateASavedResponseSchema,
  type SavedResponseSavedResponsesResponseUpdateASavedResponse,
} from "./models/saved-response-saved-responses-response-update-asaved-response.js";
export {
  savedResponseWithLdateSchema,
  type SavedResponseWithLdate,
} from "./models/saved-response-with-ldate.js";
export {
  savedResponses404ErrorSchema,
  type SavedResponses404Error,
} from "./models/saved-responses404-error.js";
export {
  savedResponses404ErrorRetrieveASavedresponseSchema,
  type SavedResponses404ErrorRetrieveASavedresponse,
} from "./models/saved-responses404-error-retrieve-asavedresponse.js";
export {
  savedResponses422ErrorSchema,
  type SavedResponses422Error,
} from "./models/saved-responses422-error.js";
export {
  savedResponses422ErrorSavedResponsesSchema,
  type SavedResponses422ErrorSavedResponses,
} from "./models/saved-responses422-error-saved-responses.js";
export {
  savedResponses422ErrorUpdateASavedResponseSchema,
  type SavedResponses422ErrorUpdateASavedResponse,
} from "./models/saved-responses422-error-update-asaved-response.js";
export {
  savedResponses422ErrorUpdateASavedResponseModelSchema,
  type SavedResponses422ErrorUpdateASavedResponseModel,
} from "./models/saved-responses422-error-update-asaved-response-model.js";
export { savedResponsesRequestSchema, type SavedResponsesRequest } from "./models/saved-responses-request.js";
export {
  savedResponsesRequestUpdateASavedResponseSchema,
  type SavedResponsesRequestUpdateASavedResponse,
} from "./models/saved-responses-request-update-asaved-response.js";
export {
  savedResponsesResponseSchema,
  type SavedResponsesResponse,
} from "./models/saved-responses-response.js";
export {
  savedResponsesResponseGetASavedresponseSchema,
  type SavedResponsesResponseGetASavedresponse,
} from "./models/saved-responses-response-get-asavedresponse.js";
export {
  savedResponsesResponseListAllSavedResponsesSchema,
  type SavedResponsesResponseListAllSavedResponses,
} from "./models/saved-responses-response-list-all-saved-responses.js";
export {
  savedResponsesResponseUpdateASavedResponseSchema,
  type SavedResponsesResponseUpdateASavedResponse,
} from "./models/saved-responses-response-update-asaved-response.js";
export { schemaModelSchema, type SchemaModel } from "./models/schema-model.js";
export { schemaAcceptedSchema, type SchemaAccepted } from "./models/schema-accepted.js";
export {
  schemaCustomObjectsSchemasChildResponseSchema,
  type SchemaCustomObjectsSchemasChildResponse,
} from "./models/schema-custom-objects-schemas-child-response.js";
export {
  schemaCustomObjectsSchemasFieldsResponseSchema,
  type SchemaCustomObjectsSchemasFieldsResponse,
} from "./models/schema-custom-objects-schemas-fields-response.js";
export {
  schemaCustomObjectsSchemasPublicRequestSchema,
  type SchemaCustomObjectsSchemasPublicRequest,
} from "./models/schema-custom-objects-schemas-public-request.js";
export {
  schemaCustomObjectsSchemasPublicResponseSchema,
  type SchemaCustomObjectsSchemasPublicResponse,
} from "./models/schema-custom-objects-schemas-public-response.js";
export {
  schemaCustomObjectsSchemasRequestSchema,
  type SchemaCustomObjectsSchemasRequest,
} from "./models/schema-custom-objects-schemas-request.js";
export {
  schemaCustomObjectsSchemasRequestUpdateASchemaSchema,
  type SchemaCustomObjectsSchemasRequestUpdateASchema,
} from "./models/schema-custom-objects-schemas-request-update-aschema.js";
export {
  schemaCustomObjectsSchemasResponseSchema,
  type SchemaCustomObjectsSchemasResponse,
} from "./models/schema-custom-objects-schemas-response.js";
export { scoreSchema, type Score } from "./models/score.js";
export { scoreValueSchema, type ScoreValue } from "./models/score-value.js";
export { scores404ErrorSchema, type Scores404Error } from "./models/scores404-error.js";
export {
  scores404ErrorRetrieveAScoreSchema,
  type Scores404ErrorRetrieveAScore,
} from "./models/scores404-error-retrieve-ascore.js";
export { scoresResponseSchema, type ScoresResponse } from "./models/scores-response.js";
export {
  scoresResponseListAllScoresSchema,
  type ScoresResponseListAllScores,
} from "./models/scores-response-list-all-scores.js";
export { segmentSummaryDataDoSchema, type SegmentSummaryDataDo } from "./models/segment-summary-data-do.js";
export { segmentSummaryRootDoSchema, type SegmentSummaryRootDo } from "./models/segment-summary-root-do.js";
export {
  segmentSummaryRootDoErrorSchema,
  type SegmentSummaryRootDoError,
} from "./models/segment-summary-root-do-error.js";
export {
  segmentSummaryRootDoWithDataSchema,
  type SegmentSummaryRootDoWithData,
} from "./models/segment-summary-root-do-with-data.js";
export { segmentSummaryDoSchema, type SegmentSummaryDo } from "./models/segment-summary-do.js";
export {
  segmentCountsTotalsObjectSchema,
  type SegmentCountsTotalsObject,
} from "./models/segment-counts-totals-object.js";
export {
  segmentSummaryCountsObjectContainingAllCountsSchema,
  type SegmentSummaryCountsObjectContainingAllCounts,
} from "./models/segment-summary-counts-object-containing-all-counts.js";
export {
  SegmentConditionGroupOperator,
  segmentConditionGroupOperatorSchema,
} from "./models/segment-condition-group-operator.js";
export {
  segmentCountHistoryAttributeDoSchema,
  type SegmentCountHistoryAttributeDo,
} from "./models/segment-count-history-attribute-do.js";
export {
  segmentCountHistoryDataDoSchema,
  type SegmentCountHistoryDataDo,
} from "./models/segment-count-history-data-do.js";
export {
  segmentCountHistoryResponseRootDoSchema,
  type SegmentCountHistoryResponseRootDo,
} from "./models/segment-count-history-response-root-do.js";
export { segmentDoSchema, type SegmentDo } from "./models/segment-do.js";
export { segmentDoSegmentsApiSchema, type SegmentDoSegmentsApi } from "./models/segment-do-segments-api.js";
export { segmentDataDoSchema, type SegmentDataDo } from "./models/segment-data-do.js";
export { SegmentRelationship, segmentRelationshipSchema } from "./models/segment-relationship.js";
export { Sentiment, sentimentSchema } from "./models/sentiment.js";
export {
  SentimentTasktypeOutcomeRelsRequest,
  sentimentTasktypeOutcomeRelsRequestSchema,
} from "./models/sentiment-tasktype-outcome-rels-request.js";
export { settingsResponseSchema, type SettingsResponse } from "./models/settings-response.js";
export { simpleChannelSchema, type SimpleChannel } from "./models/simple-channel.js";
export { simpleUserSchema, type SimpleUser } from "./models/simple-user.js";
export { siteTrackingSchema, type SiteTracking } from "./models/site-tracking.js";
export { siteTrackingRequestSchema, type SiteTrackingRequest } from "./models/site-tracking-request.js";
export { siteTrackingResponseSchema, type SiteTrackingResponse } from "./models/site-tracking-response.js";
export { siteTrackingDomainSchema, type SiteTrackingDomain } from "./models/site-tracking-domain.js";
export {
  siteTrackingSiteTrackingRequestSchema,
  type SiteTrackingSiteTrackingRequest,
} from "./models/site-tracking-site-tracking-request.js";
export {
  smsBroadcastsExportRequestSchema,
  type SmsBroadcastsExportRequest,
} from "./models/sms-broadcasts-export-request.js";
export {
  smsBroadcastsMetricsRequestSchema,
  type SmsBroadcastsMetricsRequest,
} from "./models/sms-broadcasts-metrics-request.js";
export {
  smsBroadcastsMetricsSnapshotRequestSchema,
  type SmsBroadcastsMetricsSnapshotRequest,
} from "./models/sms-broadcasts-metrics-snapshot-request.js";
export {
  smsBroadcastsRecipientsExportRequestSchema,
  type SmsBroadcastsRecipientsExportRequest,
} from "./models/sms-broadcasts-recipients-export-request.js";
export { smsCreditsSchema, type SmsCredits } from "./models/sms-credits.js";
export { snapshotSchema, type Snapshot } from "./models/snapshot.js";
export { snapshotResponseSchema, type SnapshotResponse } from "./models/snapshot-response.js";
export { sourceSchema, type Source } from "./models/source.js";
export {
  sourceActiveCampaignApiV3CustomObjectsApiSchema,
  type SourceActiveCampaignApiV3CustomObjectsApi,
} from "./models/source-active-campaign-api-v3-custom-objects-api.js";
export {
  SourceActiveCampaignSmsBroadcastAiApi,
  sourceActiveCampaignSmsBroadcastAiApiSchema,
} from "./models/source-active-campaign-sms-broadcast-ai-api.js";
export { startSchema, type Start } from "./models/start.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAm2SnapshotResponse,
  statusAm2SnapshotResponseSchema,
} from "./models/status-am2-snapshot-response.js";
export {
  StatusActiveCampaignApiV3DealsApi,
  statusActiveCampaignApiV3DealsApiSchema,
} from "./models/status-active-campaign-api-v3-deals-api.js";
export {
  StatusActiveCampaignSmsBroadcastBroadcastsApi,
  statusActiveCampaignSmsBroadcastBroadcastsApiSchema,
} from "./models/status-active-campaign-sms-broadcast-broadcasts-api.js";
export {
  StatusBroadcastCreateRequest,
  statusBroadcastCreateRequestSchema,
} from "./models/status-broadcast-create-request.js";
export { StatusBroadcastMessage, statusBroadcastMessageSchema } from "./models/status-broadcast-message.js";
export {
  StatusPartnersChildAccountSnapshotsApi,
  statusPartnersChildAccountSnapshotsApiSchema,
} from "./models/status-partners-child-account-snapshots-api.js";
export {
  stepConditionalConditionSchema,
  type StepConditionalCondition,
} from "./models/step-conditional-condition.js";
export {
  stepConditionalMultilpePathSchema,
  type StepConditionalMultilpePath,
} from "./models/step-conditional-multilpe-path.js";
export { stripoConfig422ErrorSchema, type StripoConfig422Error } from "./models/stripo-config422-error.js";
export {
  stripoConfig422ErrorStripoConfigSchema,
  type StripoConfig422ErrorStripoConfig,
} from "./models/stripo-config422-error-stripo-config.js";
export { stripoConfigResponseSchema, type StripoConfigResponse } from "./models/stripo-config-response.js";
export {
  stripoPersonalizationTagsResponseSchema,
  type StripoPersonalizationTagsResponse,
} from "./models/stripo-personalization-tags-response.js";
export { styleSchema, type Style } from "./models/style.js";
export { styleFormSchema, type StyleForm } from "./models/style-form.js";
export { submitdataSchema, type Submitdata } from "./models/submitdata.js";
export { subscribeSchema, type Subscribe } from "./models/subscribe.js";
export { successSchema, type Success } from "./models/success.js";
export { SyncEvery, syncEverySchema } from "./models/sync-every.js";
export { Tag, tagSchema } from "./models/tag.js";
export {
  tagActiveCampaignApiV3TagsApiSchema,
  type TagActiveCampaignApiV3TagsApi,
} from "./models/tag-active-campaign-api-v3-tags-api.js";
export { tagTagsRequestSchema, type TagTagsRequest } from "./models/tag-tags-request.js";
export { tagTagsResponseSchema, type TagTagsResponse } from "./models/tag-tags-response.js";
export {
  tagTagsResponseRetrieveATagSchema,
  type TagTagsResponseRetrieveATag,
} from "./models/tag-tags-response-retrieve-atag.js";
export { tags404ErrorSchema, type Tags404Error } from "./models/tags404-error.js";
export { tags404ErrorModelSchema, type Tags404ErrorModel } from "./models/tags404-error-model.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export {
  tagsRequestUpdateATagSchema,
  type TagsRequestUpdateATag,
} from "./models/tags-request-update-atag.js";
export { tagsResponseSchema, type TagsResponse } from "./models/tags-response.js";
export {
  tagsResponseRetrieveATagSchema,
  type TagsResponseRetrieveATag,
} from "./models/tags-response-retrieve-atag.js";
export {
  tagsResponseRetrieveAllTagsSchema,
  type TagsResponseRetrieveAllTags,
} from "./models/tags-response-retrieve-all-tags.js";
export {
  taskNotificationsRequestSchema,
  type TaskNotificationsRequest,
} from "./models/task-notifications-request.js";
export { taskOutccomes404ErrorSchema, type TaskOutccomes404Error } from "./models/task-outccomes404-error.js";
export {
  taskOutccomes404ErrorDeleteATaskOutcomeSchema,
  type TaskOutccomes404ErrorDeleteATaskOutcome,
} from "./models/task-outccomes404-error-delete-atask-outcome.js";
export { taskOutccomes422ErrorSchema, type TaskOutccomes422Error } from "./models/task-outccomes422-error.js";
export {
  taskOutccomes422ErrorUpdateATaskOutcomeSchema,
  type TaskOutccomes422ErrorUpdateATaskOutcome,
} from "./models/task-outccomes422-error-update-atask-outcome.js";
export { taskOutccomesRequestSchema, type TaskOutccomesRequest } from "./models/task-outccomes-request.js";
export { taskOutccomesResponseSchema, type TaskOutccomesResponse } from "./models/task-outccomes-response.js";
export { taskOutcomeSchema, type TaskOutcome } from "./models/task-outcome.js";
export {
  taskOutcomeTaskOutcomesResponseSchema,
  type TaskOutcomeTaskOutcomesResponse,
} from "./models/task-outcome-task-outcomes-response.js";
export {
  taskOutcomeWithUpdatedBySchema,
  type TaskOutcomeWithUpdatedBy,
} from "./models/task-outcome-with-updated-by.js";
export { taskOutcomes404ErrorSchema, type TaskOutcomes404Error } from "./models/task-outcomes404-error.js";
export {
  taskOutcomes404ErrorRetrieveATaskOutcomeSchema,
  type TaskOutcomes404ErrorRetrieveATaskOutcome,
} from "./models/task-outcomes404-error-retrieve-atask-outcome.js";
export { taskOutcomes422ErrorSchema, type TaskOutcomes422Error } from "./models/task-outcomes422-error.js";
export {
  taskOutcomes422ErrorCreateATaskOutcomeSchema,
  type TaskOutcomes422ErrorCreateATaskOutcome,
} from "./models/task-outcomes422-error-create-atask-outcome.js";
export { taskOutcomesRequestSchema, type TaskOutcomesRequest } from "./models/task-outcomes-request.js";
export { taskOutcomesResponseSchema, type TaskOutcomesResponse } from "./models/task-outcomes-response.js";
export {
  taskOutcomesResponseCreateATaskOutcomeSchema,
  type TaskOutcomesResponseCreateATaskOutcome,
} from "./models/task-outcomes-response-create-atask-outcome.js";
export {
  taskOutcomesResponseListAllTaskOutcomesSchema,
  type TaskOutcomesResponseListAllTaskOutcomes,
} from "./models/task-outcomes-response-list-all-task-outcomes.js";
export {
  taskOutcomesResponseRetrieveATaskOutcomeSchema,
  type TaskOutcomesResponseRetrieveATaskOutcome,
} from "./models/task-outcomes-response-retrieve-atask-outcome.js";
export { tasktypeOutcomeRelSchema, type TasktypeOutcomeRel } from "./models/tasktype-outcome-rel.js";
export {
  tasktypeOutcomeRels404ErrorSchema,
  type TasktypeOutcomeRels404Error,
} from "./models/tasktype-outcome-rels404-error.js";
export {
  tasktypeOutcomeRels404ErrorModelSchema,
  type TasktypeOutcomeRels404ErrorModel,
} from "./models/tasktype-outcome-rels404-error-model.js";
export {
  tasktypeOutcomeRels422ErrorSchema,
  type TasktypeOutcomeRels422Error,
} from "./models/tasktype-outcome-rels422-error.js";
export {
  tasktypeOutcomeRels422ErrorCreateATaskOutcome1Schema,
  type TasktypeOutcomeRels422ErrorCreateATaskOutcome1,
} from "./models/tasktype-outcome-rels422-error-create-atask-outcome1.js";
export {
  tasktypeOutcomeRelsRequestSchema,
  type TasktypeOutcomeRelsRequest,
} from "./models/tasktype-outcome-rels-request.js";
export {
  tasktypeOutcomeRelsRequestUpdateATaskOutcome1Schema,
  type TasktypeOutcomeRelsRequestUpdateATaskOutcome1,
} from "./models/tasktype-outcome-rels-request-update-atask-outcome1.js";
export {
  tasktypeOutcomeRelsResponseSchema,
  type TasktypeOutcomeRelsResponse,
} from "./models/tasktype-outcome-rels-response.js";
export {
  tasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelationsSchema,
  type TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations,
} from "./models/tasktype-outcome-rels-response-list-all-task-type-outcome-relations.js";
export {
  tasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelationSchema,
  type TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation,
} from "./models/tasktype-outcome-rels-response-retrieve-atask-type-outcome-relation.js";
export {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1Schema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1,
} from "./models/tasktype-outcome-rels-response-update-atask-outcome1.js";
export {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOfSchema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1OneOf,
} from "./models/unions/tasktype-outcome-rels-response-update-atask-outcome1-one-of.js";
export {
  tasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrorsSchema,
  type TasktypeOutcomeRelsResponseUpdateATaskOutcome1WithErrors,
} from "./models/tasktype-outcome-rels-response-update-atask-outcome1-with-errors.js";
export { templateSchema, type Template } from "./models/template.js";
export {
  templateShareResponseSchema,
  type TemplateShareResponse,
} from "./models/unions/template-share-response.js";
export { templates404ErrorSchema, type Templates404Error } from "./models/templates404-error.js";
export {
  templates404ErrorRetrieveATemplateSchema,
  type Templates404ErrorRetrieveATemplate,
} from "./models/templates404-error-retrieve-atemplate.js";
export { templatesResponseSchema, type TemplatesResponse } from "./models/templates-response.js";
export { timeWindowTypeSchema, type TimeWindowType } from "./models/unions/time-window-type.js";
export { TimeWindowTypeEnum, timeWindowTypeEnumSchema } from "./models/time-window-type-enum.js";
export { topAccountSchema, type TopAccount } from "./models/top-account.js";
export { trackingLogSchema, type TrackingLog } from "./models/tracking-log.js";
export {
  trackingLogsContactResponseSchema,
  type TrackingLogsContactResponse,
} from "./models/tracking-logs-contact-response.js";
export { TriggerTypeEnum, triggerTypeEnumSchema } from "./models/trigger-type-enum.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeMatchAllDataDo, typeMatchAllDataDoSchema } from "./models/type-match-all-data-do.js";
export { TypePartnersCrmSyncApi, typePartnersCrmSyncApiSchema } from "./models/type-partners-crm-sync-api.js";
export {
  TypeSegmentsMatchAllApi,
  typeSegmentsMatchAllApiSchema,
} from "./models/type-segments-match-all-api.js";
export {
  TypeSegmentsMatchOneApi,
  typeSegmentsMatchOneApiSchema,
} from "./models/type-segments-match-one-api.js";
export { usdSchema, type Usd } from "./models/usd.js";
export { unsubscribeSchema, type Unsubscribe } from "./models/unsubscribe.js";
export {
  updateCustomInstructionRequestSchema,
  type UpdateCustomInstructionRequest,
} from "./models/update-custom-instruction-request.js";
export {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdate,
} from "./models/update-custom-instruction-request-patch-ai-customizations-instructions-update.js";
export {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf,
} from "./models/unions/update-custom-instruction-request-patch-ai-customizations-instructions-update-one-of.js";
export {
  updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstructionSchema,
  type UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateWithCustomInstruction,
} from "./models/update-custom-instruction-request-patch-ai-customizations-instructions-update-with-custom-instruction.js";
export { updateDocumentRequestSchema, type UpdateDocumentRequest } from "./models/update-document-request.js";
export { updateProfileRequestSchema, type UpdateProfileRequest } from "./models/update-profile-request.js";
export { updateSettingsRequestSchema, type UpdateSettingsRequest } from "./models/update-settings-request.js";
export {
  updateStateInsightCardRequestSchema,
  type UpdateStateInsightCardRequest,
} from "./models/update-state-insight-card-request.js";
export {
  updateStateMetadataInsightCardRequestSchema,
  type UpdateStateMetadataInsightCardRequest,
} from "./models/update-state-metadata-insight-card-request.js";
export { uploadedAccountFileSchema, type UploadedAccountFile } from "./models/uploaded-account-file.js";
export {
  upsertPipelineSyncRequestSchema,
  type UpsertPipelineSyncRequest,
} from "./models/upsert-pipeline-sync-request.js";
export {
  upsertPipelineSyncTargetRequestSchema,
  type UpsertPipelineSyncTargetRequest,
} from "./models/upsert-pipeline-sync-target-request.js";
export { userSchema, type User } from "./models/user.js";
export { userBasicEditSchema, type UserBasicEdit } from "./models/user-basic-edit.js";
export { userGroupSchema, type UserGroup } from "./models/user-group.js";
export { userSimpleSchema, type UserSimple } from "./models/user-simple.js";
export { userUsersRequestSchema, type UserUsersRequest } from "./models/user-users-request.js";
export { userUsersResponseSchema, type UserUsersResponse } from "./models/user-users-response.js";
export {
  userUsersResponseUpdateUserSchema,
  type UserUsersResponseUpdateUser,
} from "./models/user-users-response-update-user.js";
export { userWithPhoneSchema, type UserWithPhone } from "./models/user-with-phone.js";
export { usersEmailResponseSchema, type UsersEmailResponse } from "./models/users-email-response.js";
export { usersMeResponseSchema, type UsersMeResponse } from "./models/users-me-response.js";
export { usersRequestSchema, type UsersRequest } from "./models/users-request.js";
export {
  usersRequestUpdateUserSchema,
  type UsersRequestUpdateUser,
} from "./models/users-request-update-user.js";
export { usersResponseSchema, type UsersResponse } from "./models/users-response.js";
export { usersResponseGetUserSchema, type UsersResponseGetUser } from "./models/users-response-get-user.js";
export {
  usersResponseListAllUsersSchema,
  type UsersResponseListAllUsers,
} from "./models/users-response-list-all-users.js";
export {
  usersResponseUpdateUserSchema,
  type UsersResponseUpdateUser,
} from "./models/users-response-update-user.js";
export { usersUsernameResponseSchema, type UsersUsernameResponse } from "./models/users-username-response.js";
export { violationsSchema, type Violations } from "./models/unions/violations.js";
export { webhookSchema, type Webhook } from "./models/webhook.js";
export { webhookEventsResponseSchema, type WebhookEventsResponse } from "./models/webhook-events-response.js";
export {
  webhookWebhooksRequestSchema,
  type WebhookWebhooksRequest,
} from "./models/webhook-webhooks-request.js";
export {
  webhookWebhooksResponseSchema,
  type WebhookWebhooksResponse,
} from "./models/webhook-webhooks-response.js";
export { webhooksRequestSchema, type WebhooksRequest } from "./models/webhooks-request.js";
export {
  webhooksRequestUpdateWebhookSchema,
  type WebhooksRequestUpdateWebhook,
} from "./models/webhooks-request-update-webhook.js";
export { webhooksResponseSchema, type WebhooksResponse } from "./models/webhooks-response.js";
export { WeekdayEnum, weekdayEnumSchema } from "./models/weekday-enum.js";
export { whatsAppMessageSchema, type WhatsAppMessage } from "./models/whats-app-message.js";
export {
  whatsAppMessageSimpleSchema,
  type WhatsAppMessageSimple,
} from "./models/whats-app-message-simple.js";
export {
  whatsAppMessageWithoutContextSchema,
  type WhatsAppMessageWithoutContext,
} from "./models/whats-app-message-without-context.js";
export { whatsAppTemplateReadSchema, type WhatsAppTemplateRead } from "./models/whats-app-template-read.js";
export { whatsAppTemplateSendSchema, type WhatsAppTemplateSend } from "./models/whats-app-template-send.js";
export {
  whatsAppTemplateSendPublicResponseSchema,
  type WhatsAppTemplateSendPublicResponse,
} from "./models/whats-app-template-send-public-response.js";
export {
  whatsAppTemplateSimpleReadSchema,
  type WhatsAppTemplateSimpleRead,
} from "./models/whats-app-template-simple-read.js";
export {
  WhatsAppTemplateStatusEnum,
  whatsAppTemplateStatusEnumSchema,
} from "./models/whats-app-template-status-enum.js";
export {
  CategoryActivecampaignTemplatesApi,
  categoryActivecampaignTemplatesApiSchema,
} from "./models/category-activecampaign-templates-api.js";
export { FiltersDeliverability, filtersDeliverabilitySchema } from "./models/filters-deliverability.js";
export { FiltersEngagement, filtersEngagementSchema } from "./models/filters-engagement.js";
export { FiltersSentiment, filtersSentimentSchema } from "./models/filters-sentiment.js";
export { FiltersStatus, filtersStatusSchema } from "./models/filters-status.js";
export { ForceQuery, forceQuerySchema } from "./models/force-query.js";
export { Instant, instantSchema } from "./models/instant.js";
export { invalidFieldValueSchema, type InvalidFieldValue } from "./models/invalid-field-value.js";
export { OrderField, orderFieldSchema } from "./models/order-field.js";
export { OrdersCdate, ordersCdateSchema } from "./models/orders-cdate.js";
export { OrdersEmail, ordersEmailSchema } from "./models/orders-email.js";
export { OrdersField, ordersFieldSchema } from "./models/orders-field.js";
export { OrdersFirstName, ordersFirstNameSchema } from "./models/orders-first-name.js";
export { OrdersId, ordersIdSchema } from "./models/orders-id.js";
export { OrdersLastName, ordersLastNameSchema } from "./models/orders-last-name.js";
export { OrdersLists, ordersListsSchema } from "./models/orders-lists.js";
export { OrdersMatchPhrase, ordersMatchPhraseSchema } from "./models/orders-match-phrase.js";
export { OrdersName, ordersNameSchema } from "./models/orders-name.js";
export { OrdersScore, ordersScoreSchema } from "./models/orders-score.js";
export { OrdersSearch, ordersSearchSchema } from "./models/orders-search.js";
export { slugConflictSchema, type SlugConflict } from "./models/slug-conflict.js";
export { Sort, sortSchema } from "./models/sort.js";
export {
  SortSegmentsSavedSegmentSummariesApi,
  sortSegmentsSavedSegmentSummariesApiSchema,
} from "./models/sort-segments-saved-segment-summaries-api.js";
export { SortBy, sortBySchema } from "./models/sort-by.js";
export {
  SortByPartnersCrmSyncApi,
  sortByPartnersCrmSyncApiSchema,
} from "./models/sort-by-partners-crm-sync-api.js";
export { SortDirection, sortDirectionSchema } from "./models/sort-direction.js";
export {
  StatusActivecampaignTemplatesApi,
  statusActivecampaignTemplatesApiSchema,
} from "./models/status-activecampaign-templates-api.js";

export {
  CoreError as ActivecampaignError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
