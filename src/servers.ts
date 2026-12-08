import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultPartnersAiCustomizationDocumentsApi: (subPath: string) => UrlTemplate;
  defaultWhatsAppConversationsApi: (subPath: string) => UrlTemplate;
  defaultSegmentsCountHistoryApi: (subPath: string) => UrlTemplate;
  defaultTrackcmpEventApi: (subPath: string) => UrlTemplate;
  defaultV2TemplateApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{yourAccountName}.api-us1.com/api/3")),
    yourAccountName: s.of(s.defaulted(s.string(), "yourAccountName")),
  },
  defaultPartnersAiCustomizationDocumentsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://agency-partner-hub-web.global-aws-use1-p.app-us1.com/")),
  },
  defaultWhatsAppConversationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{youraccountname}.api-us1.com/api/3")),
    youraccountname: s.of(s.defaulted(s.string(), "youraccountnameDefaultValue")),
  },
  defaultSegmentsCountHistoryApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{yourAccountName}.api-us1.com")),
    yourAccountName: s.of(s.defaulted(s.string(), "yourAccountName")),
  },
  defaultTrackcmpEventApi: { baseUrl: s.of(s.defaulted(s.string(), "https://trackcmp.net")) },
  defaultV2TemplateApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{youraccountname}.api-us1.com/api/2")),
    youraccountname: s.of(s.defaulted(s.string(), "youraccountname")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultPartnersAiCustomizationDocumentsApi: resolveBaseUrl(
      defaultPartnersAiCustomizationDocumentsApiServer(options),
    ),
    defaultWhatsAppConversationsApi: resolveBaseUrl(defaultWhatsAppConversationsApiServer(options)),
    defaultSegmentsCountHistoryApi: resolveBaseUrl(defaultSegmentsCountHistoryApiServer(options)),
    defaultTrackcmpEventApi: resolveBaseUrl(defaultTrackcmpEventApiServer(options)),
    defaultV2TemplateApi: resolveBaseUrl(defaultV2TemplateApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultPartnersAiCustomizationDocumentsApi: (subPath) => ({
      baseUrl: base.defaultPartnersAiCustomizationDocumentsApi,
      subPath,
    }),
    defaultWhatsAppConversationsApi: (subPath) => ({
      baseUrl: base.defaultWhatsAppConversationsApi,
      subPath,
    }),
    defaultSegmentsCountHistoryApi: (subPath) => ({ baseUrl: base.defaultSegmentsCountHistoryApi, subPath }),
    defaultTrackcmpEventApi: (subPath) => ({ baseUrl: base.defaultTrackcmpEventApi, subPath }),
    defaultV2TemplateApi: (subPath) => ({ baseUrl: base.defaultV2TemplateApi, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: {
      yourAccountName: serverSchemas.default.yourAccountName.decode(
        options.serverOptions?.default?.yourAccountName,
      ),
    },
  };
}

function defaultPartnersAiCustomizationDocumentsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultPartnersAiCustomizationDocumentsApi.baseUrl.decode(
      options.serverOptions?.defaultPartnersAiCustomizationDocumentsApi?.baseUrl,
    ),
  };
}

function defaultWhatsAppConversationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultWhatsAppConversationsApi.baseUrl.decode(
      options.serverOptions?.defaultWhatsAppConversationsApi?.baseUrl,
    ),
    variables: {
      youraccountname: serverSchemas.defaultWhatsAppConversationsApi.youraccountname.decode(
        options.serverOptions?.defaultWhatsAppConversationsApi?.youraccountname,
      ),
    },
  };
}

function defaultSegmentsCountHistoryApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultSegmentsCountHistoryApi.baseUrl.decode(
      options.serverOptions?.defaultSegmentsCountHistoryApi?.baseUrl,
    ),
    variables: {
      yourAccountName: serverSchemas.defaultSegmentsCountHistoryApi.yourAccountName.decode(
        options.serverOptions?.defaultSegmentsCountHistoryApi?.yourAccountName,
      ),
    },
  };
}

function defaultTrackcmpEventApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTrackcmpEventApi.baseUrl.decode(
      options.serverOptions?.defaultTrackcmpEventApi?.baseUrl,
    ),
  };
}

function defaultV2TemplateApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultV2TemplateApi.baseUrl.decode(
      options.serverOptions?.defaultV2TemplateApi?.baseUrl,
    ),
    variables: {
      youraccountname: serverSchemas.defaultV2TemplateApi.youraccountname.decode(
        options.serverOptions?.defaultV2TemplateApi?.youraccountname,
      ),
    },
  };
}
