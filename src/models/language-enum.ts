import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `af` - Afrikaans
 * * `sq` - Albanian
 * * `ar` - Arabic
 * * `az` - Azerbaijani
 * * `bn` - Bengali
 * * `bg` - Bulgarian
 * * `ca` - Catalan
 * * `zh_CN` - Chinese (CHN)
 * * `zh_HK` - Chinese (HKG)
 * * `zh_TW` - Chinese (TAI)
 * * `hr` - Croatian
 * * `cs` - Czech
 * * `da` - Danish
 * * `nl` - Dutch
 * * `en` - English
 * * `en_GB` - English (UK)
 * * `en_US` - English (US)
 * * `et` - Estonian
 * * `fil` - Filipino
 * * `fi` - Finnish
 * * `fr` - French
 * * `ka` - Georgian
 * * `de` - German
 * * `el` - Greek
 * * `gu` - Gujarati
 * * `ha` - Hausa
 * * `he` - Hebrew
 * * `hi` - Hindi
 * * `hu` - Hungarian
 * * `id` - Indonesian
 * * `ga` - Irish
 * * `it` - Italian
 * * `ja` - Japanese
 * * `kn` - Kannada
 * * `kk` - Kazakh
 * * `rw_RW` - Kinyarwanda
 * * `ko` - Korean
 * * `ky_KG` - Kyrgyz (Kyrgyzstan)
 * * `lo` - Lao
 * * `lv` - Latvian
 * * `lt` - Lithuanian
 * * `mk` - Macedonian
 * * `ms` - Malay
 * * `ml` - Malayalam
 * * `mr` - Marathi
 * * `nb` - Norwegian
 * * `fa` - Persian
 * * `pl` - Polish
 * * `pt_BR` - Portuguese (BR)
 * * `pt_PT` - Portuguese (POR)
 * * `pa` - Punjabi
 * * `ro` - Romanian
 * * `ru` - Russian
 * * `sr` - Serbian
 * * `sk` - Slovak
 * * `sl` - Slovenian
 * * `es` - Spanish
 * * `es_AR` - Spanish (ARG)
 * * `es_ES` - Spanish (SPA)
 * * `es_MX` - Spanish (MEX)
 * * `sw` - Swahili
 * * `sv` - Swedish
 * * `ta` - Tamil
 * * `te` - Telugu
 * * `th` - Thai
 * * `tr` - Turkish
 * * `uk` - Ukrainian
 * * `ur` - Urdu
 * * `uz` - Uzbek
 * * `vi` - Vietnamese
 * * `zu` - Zulu
 */
export const LanguageEnum = {
  Af: "af",
  Sq: "sq",
  Ar: "ar",
  Az: "az",
  Bn: "bn",
  Bg: "bg",
  Ca: "ca",
  ZhCn: "zh_CN",
  ZhHk: "zh_HK",
  ZhTw: "zh_TW",
  Hr: "hr",
  Cs: "cs",
  Da: "da",
  Nl: "nl",
  En: "en",
  EnGb: "en_GB",
  EnUs: "en_US",
  Et: "et",
  Fil: "fil",
  Fi: "fi",
  Fr: "fr",
  Ka: "ka",
  De: "de",
  El: "el",
  Gu: "gu",
  Ha: "ha",
  He: "he",
  Hi: "hi",
  Hu: "hu",
  Id: "id",
  Ga: "ga",
  It: "it",
  Ja: "ja",
  Kn: "kn",
  Kk: "kk",
  RwRw: "rw_RW",
  Ko: "ko",
  KyKg: "ky_KG",
  Lo: "lo",
  Lv: "lv",
  Lt: "lt",
  Mk: "mk",
  Ms: "ms",
  Ml: "ml",
  Mr: "mr",
  Nb: "nb",
  Fa: "fa",
  Pl: "pl",
  PtBr: "pt_BR",
  PtPt: "pt_PT",
  Pa: "pa",
  Ro: "ro",
  Ru: "ru",
  Sr: "sr",
  Sk: "sk",
  Sl: "sl",
  Es: "es",
  EsAr: "es_AR",
  EsEs: "es_ES",
  EsMx: "es_MX",
  Sw: "sw",
  Sv: "sv",
  Ta: "ta",
  Te: "te",
  Th: "th",
  Tr: "tr",
  Uk: "uk",
  Ur: "ur",
  Uz: "uz",
  Vi: "vi",
  Zu: "zu",
} as const;
export type LanguageEnum = (typeof LanguageEnum)[keyof typeof LanguageEnum] | (string & {});

export const languageEnumSchema: EnumSchema<LanguageEnum> = s.enumOf<LanguageEnum>(LanguageEnum);
