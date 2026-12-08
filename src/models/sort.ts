import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sort = {
  Id: "id",
  Id2: "-id",
  Email: "email",
  Email2: "-email",
  Phone: "phone",
  Phone2: "-phone",
  FirstName: "first_name",
  FirstName2: "-first_name",
  LastName: "last_name",
  LastName2: "-last_name",
  FullName: "full_name",
  FullName2: "-full_name",
  Cdate: "cdate",
  Cdate2: "-cdate",
  Udate: "udate",
  Udate2: "-udate",
  AccountName: "account_name",
  AccountName2: "-account_name",
  Score: "score",
  Score2: "-score",
  ScoreScoreId: "score<score-id>",
  ScoreScoreId2: "-score<score-id>",
  FieldCustomFieldId: "field<custom-field-id>",
  FieldCustomFieldId2: "-field<custom-field-id>",
} as const;
export type Sort = (typeof Sort)[keyof typeof Sort] | (string & {});

export const sortSchema: EnumSchema<Sort> = s.enumOf<Sort>(Sort);
