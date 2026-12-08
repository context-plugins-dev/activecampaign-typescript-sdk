import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Accounts } from "./resources/accounts.js";
import { Addresses } from "./resources/addresses.js";
import { AiCustomizationDocuments } from "./resources/ai-customization-documents.js";
import { AiCustomizationInstructions } from "./resources/ai-customization-instructions.js";
import { AiCustomizationProfiles } from "./resources/ai-customization-profiles.js";
import { Ai } from "./resources/ai.js";
import { Automations } from "./resources/automations.js";
import { BrandingApi } from "./resources/branding-api.js";
import { Broadcasts } from "./resources/broadcasts.js";
import { BulkImport } from "./resources/bulk-import.js";
import { Calendars } from "./resources/calendars.js";
import { Campaigns } from "./resources/campaigns.js";
import { ChildAccountSnapshots } from "./resources/child-account-snapshots.js";
import { ChildAccounts } from "./resources/child-accounts.js";
import { Contacts } from "./resources/contacts.js";
import { Conversations } from "./resources/conversations.js";
import { CountHistory } from "./resources/count-history.js";
import { Credits } from "./resources/credits.js";
import { CrmReporting } from "./resources/crm-reporting.js";
import { CrmSyncSettings } from "./resources/crm-sync-settings.js";
import { CrmSync } from "./resources/crm-sync.js";
import { CustomObjects } from "./resources/custom-objects.js";
import { Deals } from "./resources/deals.js";
import { Ecommerce } from "./resources/ecommerce.js";
import { EventTrackingApi } from "./resources/event-tracking-api.js";
import { Event } from "./resources/event.js";
import { Failures } from "./resources/failures.js";
import { Fields } from "./resources/fields.js";
import { Files } from "./resources/files.js";
import { Flows } from "./resources/flows.js";
import { Forms } from "./resources/forms.js";
import { Groups } from "./resources/groups.js";
import { InsightCards } from "./resources/insight-cards.js";
import { Lists } from "./resources/lists.js";
import { Locales } from "./resources/locales.js";
import { MatchAll } from "./resources/match-all.js";
import { MatchOne } from "./resources/match-one.js";
import { Messages } from "./resources/messages.js";
import { Metrics } from "./resources/metrics.js";
import { MostRecentCountHistory } from "./resources/most-recent-count-history.js";
import { Notes } from "./resources/notes.js";
import { Other } from "./resources/other.js";
import { Personalizations } from "./resources/personalizations.js";
import { Recipients } from "./resources/recipients.js";
import { SavedResponses } from "./resources/saved-responses.js";
import { SavedSegmentSummaries } from "./resources/saved-segment-summaries.js";
import { Scores } from "./resources/scores.js";
import { Segments } from "./resources/segments.js";
import { SiteTrackingApi } from "./resources/site-tracking-api.js";
import { Tags } from "./resources/tags.js";
import { Tasks } from "./resources/tasks.js";
import { TemplateApi } from "./resources/template-api.js";
import { Templates } from "./resources/templates.js";
import { Users } from "./resources/users.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The primary REST API for ActiveCampaign, organized around resources such as contacts, deals,
 * accounts, automations, campaigns, messages, lists, tags, webhooks, custom objects, and ecommerce
 * entities.
 */
export class ActivecampaignClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accounts?: Accounts;
  #addresses?: Addresses;
  #ai?: Ai;
  #aiCustomizationDocuments?: AiCustomizationDocuments;
  #aiCustomizationInstructions?: AiCustomizationInstructions;
  #aiCustomizationProfiles?: AiCustomizationProfiles;
  #automations?: Automations;
  #brandingApi?: BrandingApi;
  #broadcasts?: Broadcasts;
  #bulkImport?: BulkImport;
  #calendars?: Calendars;
  #campaigns?: Campaigns;
  #childAccountSnapshots?: ChildAccountSnapshots;
  #childAccounts?: ChildAccounts;
  #contacts?: Contacts;
  #conversations?: Conversations;
  #countHistory?: CountHistory;
  #credits?: Credits;
  #crmReporting?: CrmReporting;
  #crmSync?: CrmSync;
  #crmSyncSettings?: CrmSyncSettings;
  #customObjects?: CustomObjects;
  #deals?: Deals;
  #ecommerce?: Ecommerce;
  #event?: Event;
  #eventTrackingApi?: EventTrackingApi;
  #failures?: Failures;
  #fields?: Fields;
  #files?: Files;
  #flows?: Flows;
  #forms?: Forms;
  #groups?: Groups;
  #insightCards?: InsightCards;
  #lists?: Lists;
  #locales?: Locales;
  #matchAll?: MatchAll;
  #matchOne?: MatchOne;
  #messages?: Messages;
  #metrics?: Metrics;
  #mostRecentCountHistory?: MostRecentCountHistory;
  #notes?: Notes;
  #other?: Other;
  #personalizations?: Personalizations;
  #recipients?: Recipients;
  #savedResponses?: SavedResponses;
  #savedSegmentSummaries?: SavedSegmentSummaries;
  #scores?: Scores;
  #segments?: Segments;
  #siteTrackingApi?: SiteTrackingApi;
  #tags?: Tags;
  #tasks?: Tasks;
  #templateApi?: TemplateApi;
  #templates?: Templates;
  #users?: Users;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ACTIVECAMPAIGN_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "ActivecampaignClient/3.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "3.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accounts(): Accounts {
    return (this.#accounts ??= new Accounts(this.#rawClient, this.#servers, this.#auth));
  }

  get addresses(): Addresses {
    return (this.#addresses ??= new Addresses(this.#rawClient, this.#servers, this.#auth));
  }

  get ai(): Ai {
    return (this.#ai ??= new Ai(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage documents attached to AI customization profiles.
   */
  get aiCustomizationDocuments(): AiCustomizationDocuments {
    return (this.#aiCustomizationDocuments ??= new AiCustomizationDocuments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Manage custom instructions for AI customization profiles.
   */
  get aiCustomizationInstructions(): AiCustomizationInstructions {
    return (this.#aiCustomizationInstructions ??= new AiCustomizationInstructions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Manage AI customization profiles.
   */
  get aiCustomizationProfiles(): AiCustomizationProfiles {
    return (this.#aiCustomizationProfiles ??= new AiCustomizationProfiles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get automations(): Automations {
    return (this.#automations ??= new Automations(this.#rawClient, this.#servers, this.#auth));
  }

  get brandingApi(): BrandingApi {
    return (this.#brandingApi ??= new BrandingApi(this.#rawClient, this.#servers, this.#auth));
  }

  get broadcasts(): Broadcasts {
    return (this.#broadcasts ??= new Broadcasts(this.#rawClient, this.#servers, this.#auth));
  }

  get bulkImport(): BulkImport {
    return (this.#bulkImport ??= new BulkImport(this.#rawClient, this.#servers, this.#auth));
  }

  get calendars(): Calendars {
    return (this.#calendars ??= new Calendars(this.#rawClient, this.#servers, this.#auth));
  }

  get campaigns(): Campaigns {
    return (this.#campaigns ??= new Campaigns(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Create and manage snapshots of reseller child accounts.
   */
  get childAccountSnapshots(): ChildAccountSnapshots {
    return (this.#childAccountSnapshots ??= new ChildAccountSnapshots(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Manage reseller child accounts.
   */
  get childAccounts(): ChildAccounts {
    return (this.#childAccounts ??= new ChildAccounts(this.#rawClient, this.#servers, this.#auth));
  }

  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers, this.#auth));
  }

  get conversations(): Conversations {
    return (this.#conversations ??= new Conversations(this.#rawClient, this.#servers, this.#auth));
  }

  get countHistory(): CountHistory {
    return (this.#countHistory ??= new CountHistory(this.#rawClient, this.#servers));
  }

  get credits(): Credits {
    return (this.#credits ??= new Credits(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Read-only CRM pipeline reporting and metrics.
   */
  get crmReporting(): CrmReporting {
    return (this.#crmReporting ??= new CrmReporting(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Configure CRM synchronization for HQ pipelines.
   */
  get crmSync(): CrmSync {
    return (this.#crmSync ??= new CrmSync(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage CRM synchronization settings.
   */
  get crmSyncSettings(): CrmSyncSettings {
    return (this.#crmSyncSettings ??= new CrmSyncSettings(this.#rawClient, this.#servers, this.#auth));
  }

  get customObjects(): CustomObjects {
    return (this.#customObjects ??= new CustomObjects(this.#rawClient, this.#servers, this.#auth));
  }

  get deals(): Deals {
    return (this.#deals ??= new Deals(this.#rawClient, this.#servers, this.#auth));
  }

  get ecommerce(): Ecommerce {
    return (this.#ecommerce ??= new Ecommerce(this.#rawClient, this.#servers, this.#auth));
  }

  get event(): Event {
    return (this.#event ??= new Event(this.#rawClient, this.#servers));
  }

  get eventTrackingApi(): EventTrackingApi {
    return (this.#eventTrackingApi ??= new EventTrackingApi(this.#rawClient, this.#servers, this.#auth));
  }

  get failures(): Failures {
    return (this.#failures ??= new Failures(this.#rawClient, this.#servers, this.#auth));
  }

  get fields(): Fields {
    return (this.#fields ??= new Fields(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Storage quota information for the partner.
   */
  get files(): Files {
    return (this.#files ??= new Files(this.#rawClient, this.#servers, this.#auth));
  }

  get flows(): Flows {
    return (this.#flows ??= new Flows(this.#rawClient, this.#servers, this.#auth));
  }

  get forms(): Forms {
    return (this.#forms ??= new Forms(this.#rawClient, this.#servers, this.#auth));
  }

  get groups(): Groups {
    return (this.#groups ??= new Groups(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve and update partner insight cards.
   */
  get insightCards(): InsightCards {
    return (this.#insightCards ??= new InsightCards(this.#rawClient, this.#servers, this.#auth));
  }

  get lists(): Lists {
    return (this.#lists ??= new Lists(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Supported language and timezone catalogs.
   */
  get locales(): Locales {
    return (this.#locales ??= new Locales(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Return all Contact id's that match the given Segment and provided Additional Criteria
   */
  get matchAll(): MatchAll {
    return (this.#matchAll ??= new MatchAll(this.#rawClient, this.#servers));
  }

  /**
   * Evaluate Contact Id against the provided SegmentId. Returns `true` if Contact matches the given
   * Segment
   */
  get matchOne(): MatchOne {
    return (this.#matchOne ??= new MatchOne(this.#rawClient, this.#servers, this.#auth));
  }

  get messages(): Messages {
    return (this.#messages ??= new Messages(this.#rawClient, this.#servers, this.#auth));
  }

  get metrics(): Metrics {
    return (this.#metrics ??= new Metrics(this.#rawClient, this.#servers, this.#auth));
  }

  get mostRecentCountHistory(): MostRecentCountHistory {
    return (this.#mostRecentCountHistory ??= new MostRecentCountHistory(this.#rawClient, this.#servers));
  }

  get notes(): Notes {
    return (this.#notes ??= new Notes(this.#rawClient, this.#servers, this.#auth));
  }

  get other(): Other {
    return (this.#other ??= new Other(this.#rawClient, this.#servers, this.#auth));
  }

  get personalizations(): Personalizations {
    return (this.#personalizations ??= new Personalizations(this.#rawClient, this.#servers, this.#auth));
  }

  get recipients(): Recipients {
    return (this.#recipients ??= new Recipients(this.#rawClient, this.#servers, this.#auth));
  }

  get savedResponses(): SavedResponses {
    return (this.#savedResponses ??= new SavedResponses(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Saved Segments have a name and are visible on the app/segments page. Saved Segments have
   * Summaries
   */
  get savedSegmentSummaries(): SavedSegmentSummaries {
    return (this.#savedSegmentSummaries ??= new SavedSegmentSummaries(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get scores(): Scores {
    return (this.#scores ??= new Scores(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Segment JSON structure is extremely flexible. Only segments that are supported by the
   * segment-builder are guaranteed to work as expected. Specific Conditions types only support a
   * subset of FieldDO and AggregateDO options. Please refer to your account's
   * /app/segments/segment-builder page to verify what Segment JSON configurations are possible.
   */
  get segments(): Segments {
    return (this.#segments ??= new Segments(this.#rawClient, this.#servers, this.#auth));
  }

  get siteTrackingApi(): SiteTrackingApi {
    return (this.#siteTrackingApi ??= new SiteTrackingApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }

  get templateApi(): TemplateApi {
    return (this.#templateApi ??= new TemplateApi(this.#rawClient, this.#servers));
  }

  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }

  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
