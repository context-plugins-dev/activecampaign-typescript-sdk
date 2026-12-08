import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Your ActiveCampaign API token
   *
   * @remarks
   * Unset, it is read from `ACTIVECAMPAIGN_SEC0`.
   */
  readonly sec0?: SecretProvider | undefined;
  /**
   * Your ActiveCampaign API token found in account settings under Developer tab
   *
   * @remarks
   * Unset, it is read from `ACTIVECAMPAIGN_API_TOKEN`.
   */
  readonly apiToken?: SecretProvider | undefined;
  /**
   * API Token Authorization from Partner Portal
   *
   * @remarks
   * Unset, it is read from `ACTIVECAMPAIGN_PARTNER_API_KEY`.
   */
  readonly partnerApiKey?: SecretProvider | undefined;
  /**
   * JWT Authorization header using the Partner JWT token.
   *
   * @remarks
   * Unset, it is read from `ACTIVECAMPAIGN_PARTNER_JWT_BEARER_AUTH`.
   */
  readonly partnerJwtBearerAuth?: SecretProvider | undefined;
  /**
   * Token-based authentication with required prefix "Token"
   *
   * @remarks
   * Unset, it is read from `ACTIVECAMPAIGN_TOKEN_AUTH`.
   */
  readonly tokenAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** ActiveCampaign API server (account-specific) */
    default?: {
      baseUrl?: string;
      /** Your ActiveCampaign account name @default "yourAccountName" */
      yourAccountName?: string;
    };
    /** ActiveCampaign API server (account-specific) */
    defaultPartnersAiCustomizationDocumentsApi?: {
      baseUrl?: string;
    };
    /** ActiveCampaign API server (account-specific) */
    defaultWhatsAppConversationsApi?: {
      baseUrl?: string;
      /** @default "youraccountnameDefaultValue" */
      youraccountname?: string;
    };
    /** ActiveCampaign API server (account-specific) */
    defaultSegmentsCountHistoryApi?: {
      baseUrl?: string;
      /** @default "yourAccountName" */
      yourAccountName?: string;
    };
    /** ActiveCampaign API server (account-specific) */
    defaultTrackcmpEventApi?: {
      baseUrl?: string;
    };
    /** ActiveCampaign API server (account-specific) */
    defaultV2TemplateApi?: {
      baseUrl?: string;
      /** @default "youraccountname" */
      youraccountname?: string;
    };
  };
};
