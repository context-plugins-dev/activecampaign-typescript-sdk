import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly sec0: AuthScheme;
  readonly apiToken: AuthScheme;
  readonly partnerApiKey: AuthScheme;
  readonly partnerJwtBearerAuth: AuthScheme;
  readonly tokenAuth: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    sec0: apiKeyHeaderAuth("sec0", {
      name: "Api-Token",
      secret: options.sec0 ?? environmentVariable("ACTIVECAMPAIGN_SEC0"),
    }),
    apiToken: apiKeyHeaderAuth("apiToken", {
      name: "Api-Token",
      secret: options.apiToken ?? environmentVariable("ACTIVECAMPAIGN_API_TOKEN"),
    }),
    partnerApiKey: apiKeyHeaderAuth("partnerApiKey", {
      name: "api-key",
      secret: options.partnerApiKey ?? environmentVariable("ACTIVECAMPAIGN_PARTNER_API_KEY"),
    }),
    partnerJwtBearerAuth: bearerAuth(
      "partnerJwtBearerAuth",
      options.partnerJwtBearerAuth ?? environmentVariable("ACTIVECAMPAIGN_PARTNER_JWT_BEARER_AUTH"),
    ),
    tokenAuth: apiKeyHeaderAuth("tokenAuth", {
      name: "Token",
      secret: options.tokenAuth ?? environmentVariable("ACTIVECAMPAIGN_TOKEN_AUTH"),
    }),
  };
}
