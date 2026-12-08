# Reference

> Source: [ActivecampaignClient](src/client.ts)

## Accounts

> Source: [Accounts](src/resources/accounts.ts)

<details>
<summary><code>bulkCreateACustomAccountFieldValue(request?: Accounts.BulkCreateACustomAccountFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataBulkCreateResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.bulkCreateACustomAccountFieldValue();
  // TODO: Handle 'response' of type AccountCustomFieldDataBulkCreateResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.bulkCreateACustomAccountFieldValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataBulkCreateResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountCustomFieldDataBulkCreateRequest](src/models/account-custom-field-data-bulk-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.bulkCreateACustomAccountFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataBulkCreateResponse](src/models/account-custom-field-data-bulk-create-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.bulkCreateACustomAccountFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataBulkCreateResponse, ApiError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataBulkCreateResponse](src/models/account-custom-field-data-bulk-create-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkDeleteAccounts(request?: Accounts.BulkDeleteAccountsRequest, options?: RequestOptions): ApiPromise&lt;AccountsBulkDeleteResponse, Accounts.BulkDeleteAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.bulkDeleteAccounts();
  // TODO: Handle 'response' of type AccountsBulkDeleteResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.BulkDeleteAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.bulkDeleteAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsBulkDeleteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ids?</code> | <code>number</code> | An integer id of the account to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.bulkDeleteAccounts(request)`

- **OnSuccess**: <code>[AccountsBulkDeleteResponse](src/models/accounts-bulk-delete-response.ts)</code>
- **OnError**: throws <code>[Accounts.BulkDeleteAccountsError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.bulkDeleteAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsBulkDeleteResponse, Accounts.BulkDeleteAccountsError&gt;</code>, with `result.value` of type <code>[AccountsBulkDeleteResponse](src/models/accounts-bulk-delete-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkUpdateACustomAccountFieldValue(request?: Accounts.BulkUpdateACustomAccountFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataBulkUpdateResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.bulkUpdateACustomAccountFieldValue();
  // TODO: Handle 'response' of type AccountCustomFieldDataBulkUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.bulkUpdateACustomAccountFieldValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataBulkUpdateResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountCustomFieldDataBulkUpdateRequest](src/models/account-custom-field-data-bulk-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.bulkUpdateACustomAccountFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataBulkUpdateResponse](src/models/account-custom-field-data-bulk-update-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.bulkUpdateACustomAccountFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataBulkUpdateResponse, ApiError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataBulkUpdateResponse](src/models/account-custom-field-data-bulk-update-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createACustomFieldValue(request?: Accounts.CreateACustomFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createACustomFieldValue({
    body: {
      accountCustomFieldDatum: {
        customerAccountId: 2,
        customFieldId: 2,
        fieldValue: "||option 1||option 2||option 3||",
      },
    },
  });
  // TODO: Handle 'response' of type AccountCustomFieldDataResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .createACustomFieldValue({
    body: {
      accountCustomFieldDatum: {
        customerAccountId: 2,
        customFieldId: 2,
        fieldValue: "||option 1||option 2||option 3||",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountCustomFieldDataRequest](src/models/account-custom-field-data-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createACustomFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataResponse](src/models/account-custom-field-data-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.createACustomFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataResponse, ApiError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataResponse](src/models/account-custom-field-data-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createACustomfieldmeta(request?: Accounts.CreateACustomfieldmetaRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldMetaResponse, Accounts.CreateACustomfieldmetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createACustomfieldmeta();
  // TODO: Handle 'response' of type AccountCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.CreateACustomfieldmetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.createACustomfieldmeta().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountCustomFieldMetaRequest](src/models/account-custom-field-meta-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createACustomfieldmeta(request)`

- **OnSuccess**: <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Accounts.CreateACustomfieldmetaError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.createACustomfieldmeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldMetaResponse, Accounts.CreateACustomfieldmetaError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAnAccount1(request?: Accounts.CreateAnAccount1Request, options?: RequestOptions): ApiPromise&lt;AccountContactsResponse, Accounts.CreateAnAccount1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new account association

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createAnAccount1({
    body: { accountContact: { account: 1, contact: 2, jobTitle: "Product Manager" } },
  });
  // TODO: Handle 'response' of type AccountContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.CreateAnAccount1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .createAnAccount1({ body: { accountContact: { account: 1, contact: 2, jobTitle: "Product Manager" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountContactsRequest](src/models/account-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createAnAccount1(request)`

- **OnSuccess**: <code>[AccountContactsResponse](src/models/account-contacts-response.ts)</code>
- **OnError**: throws <code>[Accounts.CreateAnAccount1Error](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.createAnAccount1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountContactsResponse, Accounts.CreateAnAccount1Error&gt;</code>, with `result.value` of type <code>[AccountContactsResponse](src/models/account-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAnAccountNew(request?: Accounts.CreateAnAccountNewRequest, options?: RequestOptions): ApiPromise&lt;AccountsResponse, Accounts.CreateAnAccountNewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createAnAccountNew({
    body: {
      account: {
        name: "Example Account",
        accountUrl: "https://www.example.com",
        owner: 1,
        fields: [
          { customFieldId: 9, fieldValue: "500-1000" },
          { customFieldId: 20, fieldValue: "1234", fieldCurrency: "GBP" },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type AccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.CreateAnAccountNewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .createAnAccountNew({
    body: {
      account: {
        name: "Example Account",
        accountUrl: "https://www.example.com",
        owner: 1,
        fields: [
          { customFieldId: 9, fieldValue: "500-1000" },
          { customFieldId: 20, fieldValue: "1234", fieldCurrency: "GBP" },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountsRequest](src/models/accounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createAnAccountNew(request)`

- **OnSuccess**: <code>[AccountsResponse](src/models/accounts-response.ts)</code>
- **OnError**: throws <code>[Accounts.CreateAnAccountNewError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.createAnAccountNew(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsResponse, Accounts.CreateAnAccountNewError&gt;</code>, with `result.value` of type <code>[AccountsResponse](src/models/accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAnAccountNote(request: Accounts.CreateAnAccountNoteRequest, options?: RequestOptions): ApiPromise&lt;AccountsNotesResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new note for an account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createAnAccountNote({
    id: "some example string",
    body: { note: { note: "Note for the account" } },
  });
  // TODO: Handle 'response' of type AccountsNotesResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .createAnAccountNote({ id: "some example string", body: { note: { note: "Note for the account" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsNotesResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Account's id to assign new note to |
| <code>body?</code> | <code>[AccountsNotesRequest](src/models/accounts-notes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createAnAccountNote(request)`

- **OnSuccess**: <code>[AccountsNotesResponse](src/models/accounts-notes-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.createAnAccountNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsNotesResponse, ApiError&gt;</code>, with `result.value` of type <code>[AccountsNotesResponse](src/models/accounts-notes-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteACustomField(request: Accounts.DeleteACustomFieldRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldMetaResponseDeleteACustomField, Accounts.DeleteACustomFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.deleteACustomField({ id: 1 });
  // TODO: Handle 'response' of type AccountCustomFieldMetaResponseDeleteACustomField
} catch (err) {
  // TODO: Handle 'err' of type Accounts.DeleteACustomFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.deleteACustomField({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldMetaResponseDeleteACustomField
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.deleteACustomField(request)`

- **OnSuccess**: <code>[AccountCustomFieldMetaResponseDeleteACustomField](src/models/account-custom-field-meta-response-delete-acustom-field.ts)</code>
- **OnError**: throws <code>[Accounts.DeleteACustomFieldError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.deleteACustomField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldMetaResponseDeleteACustomField, Accounts.DeleteACustomFieldError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldMetaResponseDeleteACustomField](src/models/account-custom-field-meta-response-delete-acustom-field.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteACustomFieldValue(request: Accounts.DeleteACustomFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataResponseDeleteACustomFieldValue, Accounts.DeleteACustomFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.deleteACustomFieldValue({ id: 1 });
  // TODO: Handle 'response' of type AccountCustomFieldDataResponseDeleteACustomFieldValue
} catch (err) {
  // TODO: Handle 'err' of type Accounts.DeleteACustomFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.deleteACustomFieldValue({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataResponseDeleteACustomFieldValue
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the dealCustomFieldData to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.deleteACustomFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataResponseDeleteACustomFieldValue](src/models/account-custom-field-data-response-delete-acustom-field-value.ts)</code>
- **OnError**: throws <code>[Accounts.DeleteACustomFieldValueError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.deleteACustomFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataResponseDeleteACustomFieldValue, Accounts.DeleteACustomFieldValueError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataResponseDeleteACustomFieldValue](src/models/account-custom-field-data-response-delete-acustom-field-value.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnAccount(request: Accounts.DeleteAnAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Accounts.DeleteAnAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.deleteAnAccount({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Accounts.DeleteAnAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.deleteAnAccount({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Account's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.deleteAnAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Accounts.DeleteAnAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.deleteAnAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Accounts.DeleteAnAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnAssociation1(request: Accounts.DeleteAnAssociation1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Accounts.DeleteAnAssociation1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing account association

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.deleteAnAssociation1({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Accounts.DeleteAnAssociation1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.deleteAnAssociation1({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Association's ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.deleteAnAssociation1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Accounts.DeleteAnAssociation1Error](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.deleteAnAssociation1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Accounts.DeleteAnAssociation1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllAccounts(request?: Accounts.ListAllAccountsRequest, options?: RequestOptions): ApiPromise&lt;unknown, Accounts.ListAllAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.listAllAccounts();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Accounts.ListAllAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.listAllAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>search?</code> | <code>string</code> | Search by name |
| <code>countDeals?</code> | <code>boolean</code> | Whether to compute the contactCount and dealCount counts for the number of contacts/deals associated with each account. Set it to true to include the right counts. If set to false or omitted from the call, then contactCount and dealCount will not be counted and be simply displayed as 0. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.listAllAccounts(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Accounts.ListAllAccountsError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.listAllAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Accounts.ListAllAccountsError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllAssociations1(request?: Accounts.ListAllAssociations1Request, options?: RequestOptions): ApiPromise&lt;AccountContactsResponseListAllAssociations1, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing account association

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.listAllAssociations1();
  // TODO: Handle 'response' of type AccountContactsResponseListAllAssociations1
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.listAllAssociations1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountContactsResponseListAllAssociations1
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersContact?</code> | <code>number</code> | Filter by Contact ID |
| <code>filtersAccount?</code> | <code>number</code> | Filter by Account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.listAllAssociations1(request)`

- **OnSuccess**: <code>[AccountContactsResponseListAllAssociations1](src/models/account-contacts-response-list-all-associations1.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.listAllAssociations1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountContactsResponseListAllAssociations1, ApiError&gt;</code>, with `result.value` of type <code>[AccountContactsResponseListAllAssociations1](src/models/account-contacts-response-list-all-associations1.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCustomFieldValues2(request?: Accounts.ListAllCustomFieldValues2Request, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataResponseListAllCustomFieldValues2, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.listAllCustomFieldValues2();
  // TODO: Handle 'response' of type AccountCustomFieldDataResponseListAllCustomFieldValues2
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.listAllCustomFieldValues2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataResponseListAllCustomFieldValues2
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersCustomerAccountId?</code> | <code>string</code> | Filter results by a specific account (note that Id uses a capital I) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.listAllCustomFieldValues2(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataResponseListAllCustomFieldValues2](src/models/account-custom-field-data-response-list-all-custom-field-values2.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.listAllCustomFieldValues2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataResponseListAllCustomFieldValues2, ApiError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataResponseListAllCustomFieldValues2](src/models/account-custom-field-data-response-list-all-custom-field-values2.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCustomFieldsMeta(request?: Accounts.ListAllCustomFieldsMetaRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldMetaResponseListAllCustomFieldsMeta, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.listAllCustomFieldsMeta();
  // TODO: Handle 'response' of type AccountCustomFieldMetaResponseListAllCustomFieldsMeta
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.listAllCustomFieldsMeta().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldMetaResponseListAllCustomFieldsMeta
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | The number of fields returned per request.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.listAllCustomFieldsMeta(request)`

- **OnSuccess**: <code>[AccountCustomFieldMetaResponseListAllCustomFieldsMeta](src/models/account-custom-field-meta-response-list-all-custom-fields-meta.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.listAllCustomFieldsMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldMetaResponseListAllCustomFieldsMeta, ApiError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldMetaResponseListAllCustomFieldsMeta](src/models/account-custom-field-meta-response-list-all-custom-fields-meta.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACustomFieldMeta(request: Accounts.RetrieveACustomFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldMetaResponse, Accounts.RetrieveACustomFieldMetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.retrieveACustomFieldMeta({ id: 1 });
  // TODO: Handle 'response' of type AccountCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.RetrieveACustomFieldMetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.retrieveACustomFieldMeta({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.retrieveACustomFieldMeta(request)`

- **OnSuccess**: <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Accounts.RetrieveACustomFieldMetaError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.retrieveACustomFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldMetaResponse, Accounts.RetrieveACustomFieldMetaError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACustomFieldValue(request: Accounts.RetrieveACustomFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataResponseRetrieveACustomFieldValue, Accounts.RetrieveACustomFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.retrieveACustomFieldValue({ id: 1 });
  // TODO: Handle 'response' of type AccountCustomFieldDataResponseRetrieveACustomFieldValue
} catch (err) {
  // TODO: Handle 'err' of type Accounts.RetrieveACustomFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.retrieveACustomFieldValue({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataResponseRetrieveACustomFieldValue
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the dealCustomFieldData to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.retrieveACustomFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataResponseRetrieveACustomFieldValue](src/models/account-custom-field-data-response-retrieve-acustom-field-value.ts)</code>
- **OnError**: throws <code>[Accounts.RetrieveACustomFieldValueError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.retrieveACustomFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataResponseRetrieveACustomFieldValue, Accounts.RetrieveACustomFieldValueError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataResponseRetrieveACustomFieldValue](src/models/account-custom-field-data-response-retrieve-acustom-field-value.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAnAccount(request: Accounts.RetrieveAnAccountRequest, options?: RequestOptions): ApiPromise&lt;AccountsResponseRetrieveAnAccount, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.retrieveAnAccount({ id: 1 });
  // TODO: Handle 'response' of type AccountsResponseRetrieveAnAccount
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.retrieveAnAccount({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsResponseRetrieveAnAccount
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Account's ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.retrieveAnAccount(request)`

- **OnSuccess**: <code>[AccountsResponseRetrieveAnAccount](src/models/accounts-response-retrieve-an-account.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.retrieveAnAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsResponseRetrieveAnAccount, ApiError&gt;</code>, with `result.value` of type <code>[AccountsResponseRetrieveAnAccount](src/models/accounts-response-retrieve-an-account.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAnAssociation(request: Accounts.RetrieveAnAssociationRequest, options?: RequestOptions): ApiPromise&lt;AccountContactsResponseRetrieveAnAssociation, Accounts.RetrieveAnAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing account association

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.retrieveAnAssociation({ id: 1 });
  // TODO: Handle 'response' of type AccountContactsResponseRetrieveAnAssociation
} catch (err) {
  // TODO: Handle 'err' of type Accounts.RetrieveAnAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.retrieveAnAssociation({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountContactsResponseRetrieveAnAssociation
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Association's ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.retrieveAnAssociation(request)`

- **OnSuccess**: <code>[AccountContactsResponseRetrieveAnAssociation](src/models/account-contacts-response-retrieve-an-association.ts)</code>
- **OnError**: throws <code>[Accounts.RetrieveAnAssociationError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.retrieveAnAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountContactsResponseRetrieveAnAssociation, Accounts.RetrieveAnAssociationError&gt;</code>, with `result.value` of type <code>[AccountContactsResponseRetrieveAnAssociation](src/models/account-contacts-response-retrieve-an-association.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAAccountNote(request: Accounts.UpdateAAccountNoteRequest, options?: RequestOptions): ApiPromise&lt;AccountsNotesResponseUpdateAAccountNote, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing note for a account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateAAccountNote({
    id: "some example string",
    noteid: "some example string",
    body: { note: { note: "Update with more info" } },
  });
  // TODO: Handle 'response' of type AccountsNotesResponseUpdateAAccountNote
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .updateAAccountNote({
    id: "some example string",
    noteid: "some example string",
    body: { note: { note: "Update with more info" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsNotesResponseUpdateAAccountNote
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Account's id to assign new note to |
| <code>noteid</code> | <code>string</code> | Account note's id to update |
| <code>body?</code> | <code>[AccountsNotesRequest](src/models/accounts-notes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateAAccountNote(request)`

- **OnSuccess**: <code>[AccountsNotesResponseUpdateAAccountNote](src/models/accounts-notes-response-update-aaccount-note.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.updateAAccountNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsNotesResponseUpdateAAccountNote, ApiError&gt;</code>, with `result.value` of type <code>[AccountsNotesResponseUpdateAAccountNote](src/models/accounts-notes-response-update-aaccount-note.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACustomField(request: Accounts.UpdateACustomFieldRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldMetaResponse, Accounts.UpdateACustomFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateACustomField({ id: 1 });
  // TODO: Handle 'response' of type AccountCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.UpdateACustomFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.updateACustomField({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the custom field to update |
| <code>body?</code> | <code>[AccountCustomFieldMetaRequestUpdateACustomField](src/models/account-custom-field-meta-request-update-acustom-field.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateACustomField(request)`

- **OnSuccess**: <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Accounts.UpdateACustomFieldError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.updateACustomField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldMetaResponse, Accounts.UpdateACustomFieldError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldMetaResponse](src/models/account-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACustomFieldValue(request: Accounts.UpdateACustomFieldValueRequest, options?: RequestOptions): ApiPromise&lt;AccountCustomFieldDataResponseUpdateACustomFieldValue, Accounts.UpdateACustomFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateACustomFieldValue({
    id: 1,
    body: { accountCustomFieldDatum: { fieldValue: "New title" } },
  });
  // TODO: Handle 'response' of type AccountCustomFieldDataResponseUpdateACustomFieldValue
} catch (err) {
  // TODO: Handle 'err' of type Accounts.UpdateACustomFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .updateACustomFieldValue({ id: 1, body: { accountCustomFieldDatum: { fieldValue: "New title" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCustomFieldDataResponseUpdateACustomFieldValue
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the custom fields value to update |
| <code>body?</code> | <code>[AccountCustomFieldDataRequestUpdateACustomFieldValue](src/models/account-custom-field-data-request-update-acustom-field-value.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateACustomFieldValue(request)`

- **OnSuccess**: <code>[AccountCustomFieldDataResponseUpdateACustomFieldValue](src/models/account-custom-field-data-response-update-acustom-field-value.ts)</code>
- **OnError**: throws <code>[Accounts.UpdateACustomFieldValueError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.updateACustomFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCustomFieldDataResponseUpdateACustomFieldValue, Accounts.UpdateACustomFieldValueError&gt;</code>, with `result.value` of type <code>[AccountCustomFieldDataResponseUpdateACustomFieldValue](src/models/account-custom-field-data-response-update-acustom-field-value.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnAccountNew(request: Accounts.UpdateAnAccountNewRequest, options?: RequestOptions): ApiPromise&lt;AccountsResponse, Accounts.UpdateAnAccountNewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateAnAccountNew({
    id: 1,
    body: {
      account: {
        name: "Exmaple Account",
        accountUrl: "https://www.example.com",
        fields: [
          { customFieldId: 9, fieldValue: "500-1000" },
          { customFieldId: 20, fieldValue: "1234", fieldCurrency: "GBP" },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type AccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Accounts.UpdateAnAccountNewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .updateAnAccountNew({
    id: 1,
    body: {
      account: {
        name: "Exmaple Account",
        accountUrl: "https://www.example.com",
        fields: [
          { customFieldId: 9, fieldValue: "500-1000" },
          { customFieldId: 20, fieldValue: "1234", fieldCurrency: "GBP" },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Account's id |
| <code>body?</code> | <code>[AccountsRequestUpdateAnAccountNew](src/models/accounts-request-update-an-account-new.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateAnAccountNew(request)`

- **OnSuccess**: <code>[AccountsResponse](src/models/accounts-response.ts)</code>
- **OnError**: throws <code>[Accounts.UpdateAnAccountNewError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.updateAnAccountNew(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountsResponse, Accounts.UpdateAnAccountNewError&gt;</code>, with `result.value` of type <code>[AccountsResponse](src/models/accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnAssociation1(request: Accounts.UpdateAnAssociation1Request, options?: RequestOptions): ApiPromise&lt;AccountContactsResponseUpdateAnAssociation1, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing account association

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updateAnAssociation1({ id: 1 });
  // TODO: Handle 'response' of type AccountContactsResponseUpdateAnAssociation1
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.updateAnAssociation1({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountContactsResponseUpdateAnAssociation1
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Association's ID |
| <code>body?</code> | <code>[AccountContactsRequest](src/models/account-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updateAnAssociation1(request)`

- **OnSuccess**: <code>[AccountContactsResponseUpdateAnAssociation1](src/models/account-contacts-response-update-an-association1.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.accounts.updateAnAssociation1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountContactsResponseUpdateAnAssociation1, ApiError&gt;</code>, with `result.value` of type <code>[AccountContactsResponseUpdateAnAssociation1](src/models/account-contacts-response-update-an-association1.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Addresses

> Source: [Addresses](src/resources/addresses.ts)

<details>
<summary><code>createAnAddress(request?: Addresses.CreateAnAddressRequest, options?: RequestOptions): ApiPromise&lt;AddressesResponse, Addresses.CreateAnAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.createAnAddress({
    body: { address: { companyName: "TEST NAME", address1: "TEST ADDRESS", country: "US" } },
  });
  // TODO: Handle 'response' of type AddressesResponse
} catch (err) {
  // TODO: Handle 'err' of type Addresses.CreateAnAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses
  .createAnAddress({
    body: { address: { companyName: "TEST NAME", address1: "TEST ADDRESS", country: "US" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddressesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AddressesRequest](src/models/addresses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.createAnAddress(request)`

- **OnSuccess**: <code>[AddressesResponse](src/models/addresses-response.ts)</code>
- **OnError**: throws <code>[Addresses.CreateAnAddressError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.createAnAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddressesResponse, Addresses.CreateAnAddressError&gt;</code>, with `result.value` of type <code>[AddressesResponse](src/models/addresses-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnAddress(request: Addresses.DeleteAnAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.deleteAnAddress({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Addresses.DeleteAnAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.deleteAnAddress({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the Address to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.deleteAnAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Addresses.DeleteAnAddressError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.deleteAnAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnAddressgroup(request: Addresses.DeleteAnAddressgroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddressgroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.deleteAnAddressgroup({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Addresses.DeleteAnAddressgroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.deleteAnAddressgroup({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the AddressGroup to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.deleteAnAddressgroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Addresses.DeleteAnAddressgroupError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.deleteAnAddressgroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddressgroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnAddresslist(request: Addresses.DeleteAnAddresslistRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddresslistError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.deleteAnAddresslist({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Addresses.DeleteAnAddresslistError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.deleteAnAddresslist({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the AddressList to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.deleteAnAddresslist(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Addresses.DeleteAnAddresslistError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.deleteAnAddresslist(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Addresses.DeleteAnAddresslistError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllAddresses(options?: RequestOptions): ApiPromise&lt;AddressesResponseListAllAddresses, Addresses.ListAllAddressesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.listAllAddresses();
  // TODO: Handle 'response' of type AddressesResponseListAllAddresses
} catch (err) {
  // TODO: Handle 'err' of type Addresses.ListAllAddressesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.listAllAddresses().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddressesResponseListAllAddresses
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.listAllAddresses()`

- **OnSuccess**: <code>[AddressesResponseListAllAddresses](src/models/addresses-response-list-all-addresses.ts)</code>
- **OnError**: throws <code>[Addresses.ListAllAddressesError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.listAllAddresses().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddressesResponseListAllAddresses, Addresses.ListAllAddressesError&gt;</code>, with `result.value` of type <code>[AddressesResponseListAllAddresses](src/models/addresses-response-list-all-addresses.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAnAddress(request: Addresses.RetrieveAnAddressRequest, options?: RequestOptions): ApiPromise&lt;AddressesResponseRetrieveAnAddress, Addresses.RetrieveAnAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.retrieveAnAddress({ id: 1 });
  // TODO: Handle 'response' of type AddressesResponseRetrieveAnAddress
} catch (err) {
  // TODO: Handle 'err' of type Addresses.RetrieveAnAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.retrieveAnAddress({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddressesResponseRetrieveAnAddress
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the Address to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.retrieveAnAddress(request)`

- **OnSuccess**: <code>[AddressesResponseRetrieveAnAddress](src/models/addresses-response-retrieve-an-address.ts)</code>
- **OnError**: throws <code>[Addresses.RetrieveAnAddressError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.retrieveAnAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddressesResponseRetrieveAnAddress, Addresses.RetrieveAnAddressError&gt;</code>, with `result.value` of type <code>[AddressesResponseRetrieveAnAddress](src/models/addresses-response-retrieve-an-address.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnAddress(request: Addresses.UpdateAnAddressRequest, options?: RequestOptions): ApiPromise&lt;AddressesResponseUpdateAnAddress, Addresses.UpdateAnAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.addresses.updateAnAddress({ id: 1 });
  // TODO: Handle 'response' of type AddressesResponseUpdateAnAddress
} catch (err) {
  // TODO: Handle 'err' of type Addresses.UpdateAnAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.addresses.updateAnAddress({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddressesResponseUpdateAnAddress
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the Address being changed |
| <code>body?</code> | <code>[AddressesRequest](src/models/addresses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.addresses.updateAnAddress(request)`

- **OnSuccess**: <code>[AddressesResponseUpdateAnAddress](src/models/addresses-response-update-an-address.ts)</code>
- **OnError**: throws <code>[Addresses.UpdateAnAddressError](src/resources/addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.addresses.updateAnAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddressesResponseUpdateAnAddress, Addresses.UpdateAnAddressError&gt;</code>, with `result.value` of type <code>[AddressesResponseUpdateAnAddress](src/models/addresses-response-update-an-address.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ai

> Source: [Ai](src/resources/ai.ts)

<details>
<summary><code>createAiBroadcast(request: Ai.CreateAiBroadcastRequest, options?: RequestOptions): ApiPromise&lt;AiBroadcastResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a broadcast using AI based on prompt and tone

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ai.createAiBroadcast({
    body: {
      source: SourceActiveCampaignSmsBroadcastAiApi.AiIndex,
      prompt: "some example string",
      tone: "some example string",
    },
  });
  // TODO: Handle 'response' of type AiBroadcastResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ai
  .createAiBroadcast({
    body: {
      source: SourceActiveCampaignSmsBroadcastAiApi.AiIndex,
      prompt: "some example string",
      tone: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AiBroadcastResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AiBroadcastRequest](src/models/ai-broadcast-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ai.createAiBroadcast(request)`

- **OnSuccess**: <code>[AiBroadcastResponse](src/models/ai-broadcast-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ai.createAiBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AiBroadcastResponse, ApiError&gt;</code>, with `result.value` of type <code>[AiBroadcastResponse](src/models/ai-broadcast-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiBroadcastStatus(request: Ai.GetAiBroadcastStatusRequest, options?: RequestOptions): ApiPromise&lt;AiBroadcastStatus, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status of the AI process execution

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ai.getAiBroadcastStatus({ id: "some example string" });
  // TODO: Handle 'response' of type AiBroadcastStatus
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ai.getAiBroadcastStatus({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AiBroadcastStatus
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Request ID from AI broadcast creation |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ai.getAiBroadcastStatus(request)`

- **OnSuccess**: <code>[AiBroadcastStatus](src/models/ai-broadcast-status.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ai.getAiBroadcastStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AiBroadcastStatus, ApiError&gt;</code>, with `result.value` of type <code>[AiBroadcastStatus](src/models/ai-broadcast-status.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAiBroadcast(request: Ai.UpdateAiBroadcastRequest, options?: RequestOptions): ApiPromise&lt;AiBroadcastResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing broadcast using AI

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ai.updateAiBroadcast({
    body: {
      source: SourceActiveCampaignSmsBroadcastAiApi.AiIndex,
      prompt: "some example string",
      tone: "some example string",
      broadcastId: 1,
    },
  });
  // TODO: Handle 'response' of type AiBroadcastResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ai
  .updateAiBroadcast({
    body: {
      source: SourceActiveCampaignSmsBroadcastAiApi.AiIndex,
      prompt: "some example string",
      tone: "some example string",
      broadcastId: 1,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AiBroadcastResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AiBroadcastUpdateRequest](src/models/ai-broadcast-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ai.updateAiBroadcast(request)`

- **OnSuccess**: <code>[AiBroadcastResponse](src/models/ai-broadcast-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ai.updateAiBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AiBroadcastResponse, ApiError&gt;</code>, with `result.value` of type <code>[AiBroadcastResponse](src/models/ai-broadcast-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AiCustomizationDocuments

> Source: [AiCustomizationDocuments](src/resources/ai-customization-documents.ts)

<details>
<summary><code>deleteAiCustomizationsDocumentsDelete(request: AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteRequest, options?: RequestOptions): ApiPromise&lt;undefined, AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.aiCustomizationDocuments.deleteAiCustomizationsDocumentsDelete({
    profileId: 1,
    documentId: 1,
  });
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .deleteAiCustomizationsDocumentsDelete({ profileId: 1, documentId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>documentId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.deleteAiCustomizationsDocumentsDelete(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.deleteAiCustomizationsDocumentsDelete(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsDocumentsDownload(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadRequest, options?: RequestOptions): ApiPromise&lt;DocumentDownloadUrlResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationDocuments.getAiCustomizationsDocumentsDownload({
    profileId: 1,
    documentId: 1,
  });
  // TODO: Handle 'response' of type DocumentDownloadUrlResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .getAiCustomizationsDocumentsDownload({ profileId: 1, documentId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DocumentDownloadUrlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>documentId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsDownload(request)`

- **OnSuccess**: <code>[DocumentDownloadUrlResponse](src/models/document-download-url-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsDownload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DocumentDownloadUrlResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError&gt;</code>, with `result.value` of type <code>[DocumentDownloadUrlResponse](src/models/document-download-url-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsDocumentsGet(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsGetRequest, options?: RequestOptions): ApiPromise&lt;ProfileDocumentResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationDocuments.getAiCustomizationsDocumentsGet({
    profileId: 1,
    documentId: 1,
  });
  // TODO: Handle 'response' of type ProfileDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .getAiCustomizationsDocumentsGet({ profileId: 1, documentId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>documentId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsGet(request)`

- **OnSuccess**: <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDocumentResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError&gt;</code>, with `result.value` of type <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsDocumentsList(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsListRequest, options?: RequestOptions): ApiPromise&lt;ProfileDocumentListResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationDocuments.getAiCustomizationsDocumentsList({ profileId: 1 });
  // TODO: Handle 'response' of type ProfileDocumentListResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.GetAiCustomizationsDocumentsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .getAiCustomizationsDocumentsList({ profileId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDocumentListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsList(request)`

- **OnSuccess**: <code>[ProfileDocumentListResponse](src/models/profile-document-list-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationDocuments.GetAiCustomizationsDocumentsListError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.getAiCustomizationsDocumentsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDocumentListResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsListError&gt;</code>, with `result.value` of type <code>[ProfileDocumentListResponse](src/models/profile-document-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAiCustomizationsDocumentsUpdate(request: AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateRequest, options?: RequestOptions): ApiPromise&lt;ProfileDocumentResponse, AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationDocuments.patchAiCustomizationsDocumentsUpdate({
    profileId: 1,
    documentId: 1,
    body: { isEnabled: true },
  });
  // TODO: Handle 'response' of type ProfileDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .patchAiCustomizationsDocumentsUpdate({ profileId: 1, documentId: 1, body: { isEnabled: true } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>documentId</code> | <code>number</code> | - |
| <code>body</code> | <code>[UpdateDocumentRequest](src/models/update-document-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.patchAiCustomizationsDocumentsUpdate(request)`

- **OnSuccess**: <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.patchAiCustomizationsDocumentsUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDocumentResponse, AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError&gt;</code>, with `result.value` of type <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAiCustomizationsDocumentsUpload(request: AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadRequest, options?: RequestOptions): ApiPromise&lt;ProfileDocumentResponse, AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationDocuments.postAiCustomizationsDocumentsUpload({
    profileId: "some example string",
    file: new Uint8Array(),
    description: "Product knowledge base for AI context",
  });
  // TODO: Handle 'response' of type ProfileDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationDocuments
  .postAiCustomizationsDocumentsUpload({
    profileId: "some example string",
    file: new Uint8Array(),
    description: "Product knowledge base for AI context",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | - |
| <code>file</code> | <code>FileInput</code> | - |
| <code>description?</code> | <code>string</code> | - |
| <code>tags?</code> | <code>[Tag](src/models/tag.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationDocuments.postAiCustomizationsDocumentsUpload(request)`

- **OnSuccess**: <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError](src/resources/ai-customization-documents.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationDocuments.postAiCustomizationsDocumentsUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDocumentResponse, AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError&gt;</code>, with `result.value` of type <code>[ProfileDocumentResponse](src/models/profile-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AiCustomizationInstructions

> Source: [AiCustomizationInstructions](src/resources/ai-customization-instructions.ts)

<details>
<summary><code>deleteAiCustomizationsInstructionsDelete(request: AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteRequest, options?: RequestOptions): ApiPromise&lt;undefined, AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.aiCustomizationInstructions.deleteAiCustomizationsInstructionsDelete({
    profileId: 1,
    instructionId: 1,
  });
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationInstructions
  .deleteAiCustomizationsInstructionsDelete({ profileId: 1, instructionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>instructionId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationInstructions.deleteAiCustomizationsInstructionsDelete(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError](src/resources/ai-customization-instructions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationInstructions.deleteAiCustomizationsInstructionsDelete(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsInstructionsGet(request: AiCustomizationInstructions.GetAiCustomizationsInstructionsGetRequest, options?: RequestOptions): ApiPromise&lt;CustomInstructionResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationInstructions.getAiCustomizationsInstructionsGet({
    profileId: 1,
    instructionId: 1,
  });
  // TODO: Handle 'response' of type CustomInstructionResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationInstructions
  .getAiCustomizationsInstructionsGet({ profileId: 1, instructionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomInstructionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>instructionId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationInstructions.getAiCustomizationsInstructionsGet(request)`

- **OnSuccess**: <code>[CustomInstructionResponse](src/models/custom-instruction-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError](src/resources/ai-customization-instructions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationInstructions.getAiCustomizationsInstructionsGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomInstructionResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError&gt;</code>, with `result.value` of type <code>[CustomInstructionResponse](src/models/custom-instruction-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsInstructionsList(request: AiCustomizationInstructions.GetAiCustomizationsInstructionsListRequest, options?: RequestOptions): ApiPromise&lt;CustomInstructionListResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationInstructions.getAiCustomizationsInstructionsList({
    profileId: 1,
  });
  // TODO: Handle 'response' of type CustomInstructionListResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationInstructions.GetAiCustomizationsInstructionsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationInstructions
  .getAiCustomizationsInstructionsList({ profileId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomInstructionListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationInstructions.getAiCustomizationsInstructionsList(request)`

- **OnSuccess**: <code>[CustomInstructionListResponse](src/models/custom-instruction-list-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationInstructions.GetAiCustomizationsInstructionsListError](src/resources/ai-customization-instructions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationInstructions.getAiCustomizationsInstructionsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomInstructionListResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsListError&gt;</code>, with `result.value` of type <code>[CustomInstructionListResponse](src/models/custom-instruction-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAiCustomizationsInstructionsUpdate(request: AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateRequest, options?: RequestOptions): ApiPromise&lt;CustomInstructionResponse, AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationInstructions.patchAiCustomizationsInstructionsUpdate({
    profileId: 1,
    instructionId: 1,
    body: { customInstruction: "some example string", isEnabled: true },
  });
  // TODO: Handle 'response' of type CustomInstructionResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationInstructions
  .patchAiCustomizationsInstructionsUpdate({
    profileId: 1,
    instructionId: 1,
    body: { customInstruction: "some example string", isEnabled: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomInstructionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>instructionId</code> | <code>number</code> | - |
| <code>body</code> | <code>[UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf](src/models/unions/update-custom-instruction-request-patch-ai-customizations-instructions-update-one-of.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationInstructions.patchAiCustomizationsInstructionsUpdate(request)`

- **OnSuccess**: <code>[CustomInstructionResponse](src/models/custom-instruction-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError](src/resources/ai-customization-instructions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationInstructions.patchAiCustomizationsInstructionsUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomInstructionResponse, AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError&gt;</code>, with `result.value` of type <code>[CustomInstructionResponse](src/models/custom-instruction-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAiCustomizationsInstructionsCreate(request: AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateRequest, options?: RequestOptions): ApiPromise&lt;CreateCustomInstructionResponse, AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationInstructions.postAiCustomizationsInstructionsCreate({
    profileId: 1,
    body: { customInstruction: "some example string" },
  });
  // TODO: Handle 'response' of type CreateCustomInstructionResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationInstructions
  .postAiCustomizationsInstructionsCreate({
    profileId: 1,
    body: { customInstruction: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCustomInstructionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>number</code> | - |
| <code>body</code> | <code>[CreateCustomInstructionRequest](src/models/create-custom-instruction-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationInstructions.postAiCustomizationsInstructionsCreate(request)`

- **OnSuccess**: <code>[CreateCustomInstructionResponse](src/models/create-custom-instruction-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError](src/resources/ai-customization-instructions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationInstructions.postAiCustomizationsInstructionsCreate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCustomInstructionResponse, AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError&gt;</code>, with `result.value` of type <code>[CreateCustomInstructionResponse](src/models/create-custom-instruction-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AiCustomizationProfiles

> Source: [AiCustomizationProfiles](src/resources/ai-customization-profiles.ts)

<details>
<summary><code>deleteAiCustomizationsProfilesDelete(request: AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteRequest, options?: RequestOptions): ApiPromise&lt;undefined, AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.aiCustomizationProfiles.deleteAiCustomizationsProfilesDelete({ id: 1 });
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles
  .deleteAiCustomizationsProfilesDelete({ id: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.deleteAiCustomizationsProfilesDelete(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.deleteAiCustomizationsProfilesDelete(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsProfilesGet(request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetRequest, options?: RequestOptions): ApiPromise&lt;ProfileResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationProfiles.getAiCustomizationsProfilesGet({ id: 1 });
  // TODO: Handle 'response' of type ProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.GetAiCustomizationsProfilesGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles.getAiCustomizationsProfilesGet({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesGet(request)`

- **OnSuccess**: <code>[ProfileResponse](src/models/profile-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationProfiles.GetAiCustomizationsProfilesGetError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetError&gt;</code>, with `result.value` of type <code>[ProfileResponse](src/models/profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsProfilesGetByChildAccount(request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountRequest, options?: RequestOptions): ApiPromise&lt;ApiAiCustomizationsV1ProfilesChildAccountsResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationProfiles.getAiCustomizationsProfilesGetByChildAccount({
    childAccountId: 1,
  });
  // TODO: Handle 'response' of type ApiAiCustomizationsV1ProfilesChildAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles
  .getAiCustomizationsProfilesGetByChildAccount({ childAccountId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiAiCustomizationsV1ProfilesChildAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>childAccountId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesGetByChildAccount(request)`

- **OnSuccess**: <code>[ApiAiCustomizationsV1ProfilesChildAccountsResponse](src/models/api-ai-customizations-v1-profiles-child-accounts-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesGetByChildAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiAiCustomizationsV1ProfilesChildAccountsResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError&gt;</code>, with `result.value` of type <code>[ApiAiCustomizationsV1ProfilesChildAccountsResponse](src/models/api-ai-customizations-v1-profiles-child-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAiCustomizationsProfilesList(options?: RequestOptions): ApiPromise&lt;ProfileListResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationProfiles.getAiCustomizationsProfilesList();
  // TODO: Handle 'response' of type ProfileListResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.GetAiCustomizationsProfilesListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles.getAiCustomizationsProfilesList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesList()`

- **OnSuccess**: <code>[ProfileListResponse](src/models/profile-list-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationProfiles.GetAiCustomizationsProfilesListError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.getAiCustomizationsProfilesList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileListResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesListError&gt;</code>, with `result.value` of type <code>[ProfileListResponse](src/models/profile-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAiCustomizationsProfilesAssignAccounts(request: AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.aiCustomizationProfiles.patchAiCustomizationsProfilesAssignAccounts({
    id: 1,
    body: { accountIds: [1] },
  });
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles
  .patchAiCustomizationsProfilesAssignAccounts({ id: 1, body: { accountIds: [1] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |
| <code>body</code> | <code>[AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf](src/models/unions/assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts-one-of.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.patchAiCustomizationsProfilesAssignAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.patchAiCustomizationsProfilesAssignAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchAiCustomizationsProfilesUpdate(request: AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateRequest, options?: RequestOptions): ApiPromise&lt;ProfileResponse, AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationProfiles.patchAiCustomizationsProfilesUpdate({
    id: 1,
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type ProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles
  .patchAiCustomizationsProfilesUpdate({ id: 1, body: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |
| <code>body</code> | <code>[UpdateProfileRequest](src/models/update-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.patchAiCustomizationsProfilesUpdate(request)`

- **OnSuccess**: <code>[ProfileResponse](src/models/profile-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.patchAiCustomizationsProfilesUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileResponse, AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError&gt;</code>, with `result.value` of type <code>[ProfileResponse](src/models/profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAiCustomizationsProfilesCreate(request: AiCustomizationProfiles.PostAiCustomizationsProfilesCreateRequest, options?: RequestOptions): ApiPromise&lt;CreateProfileResponse, AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.aiCustomizationProfiles.postAiCustomizationsProfilesCreate({
    body: { name: "some example string" },
  });
  // TODO: Handle 'response' of type CreateProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.aiCustomizationProfiles
  .postAiCustomizationsProfilesCreate({ body: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateProfileRequest](src/models/create-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.aiCustomizationProfiles.postAiCustomizationsProfilesCreate(request)`

- **OnSuccess**: <code>[CreateProfileResponse](src/models/create-profile-response.ts)</code>
- **OnError**: throws <code>[AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError](src/resources/ai-customization-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.aiCustomizationProfiles.postAiCustomizationsProfilesCreate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProfileResponse, AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError&gt;</code>, with `result.value` of type <code>[CreateProfileResponse](src/models/create-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Automations

> Source: [Automations](src/resources/automations.ts)

<details>
<summary><code>getAutomationsById(request?: Automations.GetAutomationsByIdRequest, options?: RequestOptions): ApiPromise&lt;AutomationsResponseGetAutomationsById, Automations.GetAutomationsByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automations.getAutomationsById({
    id: "ID of the automation to be retrieved",
  });
  // TODO: Handle 'response' of type AutomationsResponseGetAutomationsById
} catch (err) {
  // TODO: Handle 'err' of type Automations.GetAutomationsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automations
  .getAutomationsById({ id: "ID of the automation to be retrieved" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AutomationsResponseGetAutomationsById
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id?</code> | <code>string</code> | -<br>**Default**: "ID of the automation to be retrieved" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automations.getAutomationsById(request)`

- **OnSuccess**: <code>[AutomationsResponseGetAutomationsById](src/models/automations-response-get-automations-by-id.ts)</code>
- **OnError**: throws <code>[Automations.GetAutomationsByIdError](src/resources/automations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automations.getAutomationsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AutomationsResponseGetAutomationsById, Automations.GetAutomationsByIdError&gt;</code>, with `result.value` of type <code>[AutomationsResponseGetAutomationsById](src/models/automations-response-get-automations-by-id.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAutomations1(request?: Automations.GetAutomations1Request, options?: RequestOptions): ApiPromise&lt;AutomationsResponse, Automations.GetAutomations1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automations.getAutomations1({
    automationId: "Id of the automation to be retrieved",
  });
  // TODO: Handle 'response' of type AutomationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Automations.GetAutomations1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automations
  .getAutomations1({ automationId: "Id of the automation to be retrieved" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AutomationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>automationId?</code> | <code>string</code> | -<br>**Default**: "Id of the automation to be retrieved" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automations.getAutomations1(request)`

- **OnSuccess**: <code>[AutomationsResponse](src/models/automations-response.ts)</code>
- **OnError**: throws <code>[Automations.GetAutomations1Error](src/resources/automations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automations.getAutomations1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AutomationsResponse, Automations.GetAutomations1Error&gt;</code>, with `result.value` of type <code>[AutomationsResponse](src/models/automations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllAutomations(options?: RequestOptions): ApiPromise&lt;AutomationsResponse, Automations.ListAllAutomationsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.automations.listAllAutomations();
  // TODO: Handle 'response' of type AutomationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Automations.ListAllAutomationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automations.listAllAutomations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AutomationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automations.listAllAutomations()`

- **OnSuccess**: <code>[AutomationsResponse](src/models/automations-response.ts)</code>
- **OnError**: throws <code>[Automations.ListAllAutomationsError](src/resources/automations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automations.listAllAutomations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AutomationsResponse, Automations.ListAllAutomationsError&gt;</code>, with `result.value` of type <code>[AutomationsResponse](src/models/automations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BrandingApi

> Source: [BrandingApi](src/resources/branding-api.ts)

<details>
<summary><code>brandings(request?: BrandingApi.BrandingsRequestParams, options?: RequestOptions): ApiPromise&lt;BrandingsResponseBrandings, BrandingApi.BrandingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all existing branding resources

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.brandingApi.brandings();
  // TODO: Handle 'response' of type BrandingsResponseBrandings
} catch (err) {
  // TODO: Handle 'err' of type BrandingApi.BrandingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.brandingApi.brandings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BrandingsResponseBrandings
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiKey?</code> | <code>string</code> | ActiveCampaign API key |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.brandingApi.brandings(request)`

- **OnSuccess**: <code>[BrandingsResponseBrandings](src/models/brandings-response-brandings.ts)</code>
- **OnError**: throws <code>[BrandingApi.BrandingsError](src/resources/branding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.brandingApi.brandings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BrandingsResponseBrandings, BrandingApi.BrandingsError&gt;</code>, with `result.value` of type <code>[BrandingsResponseBrandings](src/models/brandings-response-brandings.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBranding(request: BrandingApi.GetBrandingRequest, options?: RequestOptions): ApiPromise&lt;BrandingsResponse, BrandingApi.GetBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing branding resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.brandingApi.getBranding({ id: 1 });
  // TODO: Handle 'response' of type BrandingsResponse
} catch (err) {
  // TODO: Handle 'err' of type BrandingApi.GetBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.brandingApi.getBranding({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BrandingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.brandingApi.getBranding(request)`

- **OnSuccess**: <code>[BrandingsResponse](src/models/brandings-response.ts)</code>
- **OnError**: throws <code>[BrandingApi.GetBrandingError](src/resources/branding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.brandingApi.getBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BrandingsResponse, BrandingApi.GetBrandingError&gt;</code>, with `result.value` of type <code>[BrandingsResponse](src/models/brandings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBranding(request?: BrandingApi.UpdateBrandingRequest, options?: RequestOptions): ApiPromise&lt;BrandingsResponse, BrandingApi.UpdateBrandingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing branding resource

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.brandingApi.updateBranding({ id: 1 });
  // TODO: Handle 'response' of type BrandingsResponse
} catch (err) {
  // TODO: Handle 'err' of type BrandingApi.UpdateBrandingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.brandingApi.updateBranding({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BrandingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id?</code> | <code>number</code> | Branding ID<br>**Default**: 1 |
| <code>body?</code> | <code>[BrandingsRequest](src/models/brandings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.brandingApi.updateBranding(request)`

- **OnSuccess**: <code>[BrandingsResponse](src/models/brandings-response.ts)</code>
- **OnError**: throws <code>[BrandingApi.UpdateBrandingError](src/resources/branding-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.brandingApi.updateBranding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BrandingsResponse, BrandingApi.UpdateBrandingError&gt;</code>, with `result.value` of type <code>[BrandingsResponse](src/models/brandings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Broadcasts

> Source: [Broadcasts](src/resources/broadcasts.ts)

<details>
<summary><code>createBroadcast(request: Broadcasts.CreateBroadcastRequest, options?: RequestOptions): ApiPromise&lt;BroadcastMessage, Broadcasts.CreateBroadcastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new SMS broadcast message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.createBroadcast({
    body: { name: "some example string", body: "some example string" },
  });
  // TODO: Handle 'response' of type BroadcastMessage
} catch (err) {
  // TODO: Handle 'err' of type Broadcasts.CreateBroadcastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts
  .createBroadcast({ body: { name: "some example string", body: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[BroadcastCreateRequest](src/models/broadcast-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.createBroadcast(request)`

- **OnSuccess**: <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: throws <code>[Broadcasts.CreateBroadcastError](src/resources/broadcasts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.broadcasts.createBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastMessage, Broadcasts.CreateBroadcastError&gt;</code>, with `result.value` of type <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBroadcast(request: Broadcasts.DeleteBroadcastRequest, options?: RequestOptions): ApiPromise&lt;BroadcastMessage, Broadcasts.DeleteBroadcastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs a soft-delete on the requested message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.deleteBroadcast({ id: 1 });
  // TODO: Handle 'response' of type BroadcastMessage
} catch (err) {
  // TODO: Handle 'err' of type Broadcasts.DeleteBroadcastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts.deleteBroadcast({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Broadcast ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.deleteBroadcast(request)`

- **OnSuccess**: <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: throws <code>[Broadcasts.DeleteBroadcastError](src/resources/broadcasts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.broadcasts.deleteBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastMessage, Broadcasts.DeleteBroadcastError&gt;</code>, with `result.value` of type <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBroadcast(request: Broadcasts.GetBroadcastRequest, options?: RequestOptions): ApiPromise&lt;BroadcastMessage, Broadcasts.GetBroadcastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the full details for one broadcast message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.getBroadcast({ id: 1 });
  // TODO: Handle 'response' of type BroadcastMessage
} catch (err) {
  // TODO: Handle 'err' of type Broadcasts.GetBroadcastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts.getBroadcast({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Broadcast ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.getBroadcast(request)`

- **OnSuccess**: <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: throws <code>[Broadcasts.GetBroadcastError](src/resources/broadcasts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.broadcasts.getBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastMessage, Broadcasts.GetBroadcastError&gt;</code>, with `result.value` of type <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBroadcastLists(request?: Broadcasts.ListBroadcastListsRequest, options?: RequestOptions): ApiPromise&lt;BroadcastListsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a paged list of all broadcast lists (SMS channel)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.listBroadcastLists();
  // TODO: Handle 'response' of type BroadcastListsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts.listBroadcastLists().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastListsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offset?</code> | <code>number</code> | Offset for pagination<br>**Default**: 0 |
| <code>limit?</code> | <code>number</code> | Number of items to return<br>**Default**: 20 |
| <code>filtersName?</code> | <code>string</code> | Filter by list name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.listBroadcastLists(request)`

- **OnSuccess**: <code>[BroadcastListsResponse](src/models/broadcast-lists-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.broadcasts.listBroadcastLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastListsResponse, ApiError&gt;</code>, with `result.value` of type <code>[BroadcastListsResponse](src/models/broadcast-lists-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBroadcasts(request?: Broadcasts.ListBroadcastsRequest, options?: RequestOptions): ApiPromise&lt;BroadcastListResponse, Broadcasts.ListBroadcastsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a paged list of all of a customer's broadcast messages with optional filtering

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.listBroadcasts();
  // TODO: Handle 'response' of type BroadcastListResponse
} catch (err) {
  // TODO: Handle 'err' of type Broadcasts.ListBroadcastsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts.listBroadcasts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offset?</code> | <code>number</code> | Offset for pagination<br>**Default**: 0 |
| <code>limit?</code> | <code>number</code> | Number of items to return<br>**Default**: 20 |
| <code>filtersName?</code> | <code>string</code> | Filter by broadcast name |
| <code>filtersStatus?</code> | <code>[FiltersStatus](src/models/filters-status.ts)</code> | Filter by broadcast status |
| <code>filtersType?</code> | <code>string</code> | Filter by broadcast type (future feature) |
| <code>ordersField?</code> | <code>[OrdersField](src/models/orders-field.ts)</code> | Order results by field (ASC or DESC) |
| <code>startDate?</code> | <code>string</code> (date) | Filter by start date (YYYY-MM-DD) |
| <code>endDate?</code> | <code>string</code> (date) | Filter by end date (YYYY-MM-DD) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.listBroadcasts(request)`

- **OnSuccess**: <code>[BroadcastListResponse](src/models/broadcast-list-response.ts)</code>
- **OnError**: throws <code>[Broadcasts.ListBroadcastsError](src/resources/broadcasts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.broadcasts.listBroadcasts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastListResponse, Broadcasts.ListBroadcastsError&gt;</code>, with `result.value` of type <code>[BroadcastListResponse](src/models/broadcast-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBroadcast(request: Broadcasts.UpdateBroadcastRequest, options?: RequestOptions): ApiPromise&lt;BroadcastMessage, Broadcasts.UpdateBroadcastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing broadcast message

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.broadcasts.updateBroadcast({ id: 1, body: {} });
  // TODO: Handle 'response' of type BroadcastMessage
} catch (err) {
  // TODO: Handle 'err' of type Broadcasts.UpdateBroadcastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.broadcasts.updateBroadcast({ id: 1, body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Broadcast ID |
| <code>body</code> | <code>[BroadcastUpdateRequest](src/models/broadcast-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.broadcasts.updateBroadcast(request)`

- **OnSuccess**: <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: throws <code>[Broadcasts.UpdateBroadcastError](src/resources/broadcasts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.broadcasts.updateBroadcast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastMessage, Broadcasts.UpdateBroadcastError&gt;</code>, with `result.value` of type <code>[BroadcastMessage](src/models/broadcast-message.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BulkImport

> Source: [BulkImport](src/resources/bulk-import.ts)

<details>
<summary><code>bulkImportContacts(request?: BulkImport.BulkImportContactsRequest, options?: RequestOptions): ApiPromise&lt;ImportBulkImportResponse, BulkImport.BulkImportContactsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bulkImport.bulkImportContacts({
    body: {
      contacts: [
        {
          email: "someone@somewhere.com",
          firstName: "Jane",
          lastName: "Doe",
          phone: "123-456-7890",
          customerAcctName: "ActiveCampaign",
          tags: ["dictumst", "aliquam", "augue quam", "sollicitudin rutrum"],
          fields: [{ id: 1, value: "foo" }, { id: 2, value: "||foo||bar||baz||" }],
          subscribe: [{ listid: "1" }, { listid: "2" }],
          unsubscribe: [{ listid: "3" }],
        },
      ],
      callback: {
        url: "www.your_web_server.com",
        requestType: "POST",
        detailedResults: "true",
        params: [{ key: "", value: "" }],
        headers: [{ key: "", value: "" }],
      },
    },
  });
  // TODO: Handle 'response' of type ImportBulkImportResponse
} catch (err) {
  // TODO: Handle 'err' of type BulkImport.BulkImportContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkImport
  .bulkImportContacts({
    body: {
      contacts: [
        {
          email: "someone@somewhere.com",
          firstName: "Jane",
          lastName: "Doe",
          phone: "123-456-7890",
          customerAcctName: "ActiveCampaign",
          tags: ["dictumst", "aliquam", "augue quam", "sollicitudin rutrum"],
          fields: [{ id: 1, value: "foo" }, { id: 2, value: "||foo||bar||baz||" }],
          subscribe: [{ listid: "1" }, { listid: "2" }],
          unsubscribe: [{ listid: "3" }],
        },
      ],
      callback: {
        url: "www.your_web_server.com",
        requestType: "POST",
        detailedResults: "true",
        params: [{ key: "", value: "" }],
        headers: [{ key: "", value: "" }],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportBulkImportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiToken?</code> | <code>string</code> | - |
| <code>body?</code> | <code>[ImportBulkImportRequest](src/models/import-bulk-import-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkImport.bulkImportContacts(request)`

- **OnSuccess**: <code>[ImportBulkImportResponse](src/models/import-bulk-import-response.ts)</code>
- **OnError**: throws <code>[BulkImport.BulkImportContactsError](src/resources/bulk-import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkImport.bulkImportContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportBulkImportResponse, BulkImport.BulkImportContactsError&gt;</code>, with `result.value` of type <code>[ImportBulkImportResponse](src/models/import-bulk-import-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkImportStatusInfo(request?: BulkImport.BulkImportStatusInfoRequest, options?: RequestOptions): ApiPromise&lt;ImportInfoResponse, BulkImport.BulkImportStatusInfoError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bulkImport.bulkImportStatusInfo();
  // TODO: Handle 'response' of type ImportInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type BulkImport.BulkImportStatusInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkImport.bulkImportStatusInfo().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>batchId?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkImport.bulkImportStatusInfo(request)`

- **OnSuccess**: <code>[ImportInfoResponse](src/models/import-info-response.ts)</code>
- **OnError**: throws <code>[BulkImport.BulkImportStatusInfoError](src/resources/bulk-import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkImport.bulkImportStatusInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportInfoResponse, BulkImport.BulkImportStatusInfoError&gt;</code>, with `result.value` of type <code>[ImportInfoResponse](src/models/import-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkImportStatusList(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bulkImport.bulkImportStatusList();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkImport.bulkImportStatusList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkImport.bulkImportStatusList()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.bulkImport.bulkImportStatusList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Calendars

> Source: [Calendars](src/resources/calendars.ts)

<details>
<summary><code>createACalendarFeed(request?: Calendars.CreateACalendarFeedRequest, options?: RequestOptions): ApiPromise&lt;CalendarsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.createACalendarFeed();
  // TODO: Handle 'response' of type CalendarsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.createACalendarFeed().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CalendarsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CalendarsRequest](src/models/calendars-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.createACalendarFeed(request)`

- **OnSuccess**: <code>[CalendarsResponse](src/models/calendars-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.calendars.createACalendarFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CalendarsResponse, ApiError&gt;</code>, with `result.value` of type <code>[CalendarsResponse](src/models/calendars-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCalendarFeeds(options?: RequestOptions): ApiPromise&lt;CalendarsResponseListAllCalendarFeeds, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.listAllCalendarFeeds();
  // TODO: Handle 'response' of type CalendarsResponseListAllCalendarFeeds
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.listAllCalendarFeeds().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CalendarsResponseListAllCalendarFeeds
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.listAllCalendarFeeds()`

- **OnSuccess**: <code>[CalendarsResponseListAllCalendarFeeds](src/models/calendars-response-list-all-calendar-feeds.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.calendars.listAllCalendarFeeds().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CalendarsResponseListAllCalendarFeeds, ApiError&gt;</code>, with `result.value` of type <code>[CalendarsResponseListAllCalendarFeeds](src/models/calendars-response-list-all-calendar-feeds.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCalendarFeeds1(request: Calendars.ListAllCalendarFeeds1Request, options?: RequestOptions): ApiPromise&lt;CalendarsResponseListAllCalendarFeeds1, Calendars.ListAllCalendarFeeds1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.listAllCalendarFeeds1({ id: 1 });
  // TODO: Handle 'response' of type CalendarsResponseListAllCalendarFeeds1
} catch (err) {
  // TODO: Handle 'err' of type Calendars.ListAllCalendarFeeds1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.listAllCalendarFeeds1({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CalendarsResponseListAllCalendarFeeds1
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the calendar feed to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.listAllCalendarFeeds1(request)`

- **OnSuccess**: <code>[CalendarsResponseListAllCalendarFeeds1](src/models/calendars-response-list-all-calendar-feeds1.ts)</code>
- **OnError**: throws <code>[Calendars.ListAllCalendarFeeds1Error](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.listAllCalendarFeeds1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CalendarsResponseListAllCalendarFeeds1, Calendars.ListAllCalendarFeeds1Error&gt;</code>, with `result.value` of type <code>[CalendarsResponseListAllCalendarFeeds1](src/models/calendars-response-list-all-calendar-feeds1.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeACalendarFeed(request: Calendars.RemoveACalendarFeedRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.removeACalendarFeed({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.removeACalendarFeed({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the calendar feed to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.removeACalendarFeed(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.calendars.removeACalendarFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACalendarFeed(request: Calendars.UpdateACalendarFeedRequest, options?: RequestOptions): ApiPromise&lt;CalendarsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.updateACalendarFeed({ id: 1 });
  // TODO: Handle 'response' of type CalendarsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.updateACalendarFeed({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CalendarsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the calendar feed to update |
| <code>body?</code> | <code>[CalendarsRequestUpdateACalendarFeed](src/models/calendars-request-update-acalendar-feed.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.updateACalendarFeed(request)`

- **OnSuccess**: <code>[CalendarsResponse](src/models/calendars-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.calendars.updateACalendarFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CalendarsResponse, ApiError&gt;</code>, with `result.value` of type <code>[CalendarsResponse](src/models/calendars-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Campaigns

> Source: [Campaigns](src/resources/campaigns.ts)

<details>
<summary><code>createCampaign(request?: Campaigns.CreateCampaignRequest, options?: RequestOptions): ApiPromise&lt;CampaignResponse, Campaigns.CreateCampaignError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.createCampaign({
    body: { name: "Campaign Name", type: "single", canSplitContent: false },
  });
  // TODO: Handle 'response' of type CampaignResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.CreateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns
  .createCampaign({ body: { name: "Campaign Name", type: "single", canSplitContent: false } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CampaignRequest](src/models/campaign-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.createCampaign(request)`

- **OnSuccess**: <code>[CampaignResponse](src/models/campaign-response.ts)</code>
- **OnError**: throws <code>[Campaigns.CreateCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.createCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignResponse, Campaigns.CreateCampaignError&gt;</code>, with `result.value` of type <code>[CampaignResponse](src/models/campaign-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>duplicateCampaign(request: Campaigns.DuplicateCampaignRequest, options?: RequestOptions): ApiPromise&lt;CampaignsCopyResponse, Campaigns.DuplicateCampaignError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.duplicateCampaign({ id: 1 });
  // TODO: Handle 'response' of type CampaignsCopyResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.DuplicateCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.duplicateCampaign({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignsCopyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | id of the source campaign |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.duplicateCampaign(request)`

- **OnSuccess**: <code>[CampaignsCopyResponse](src/models/campaigns-copy-response.ts)</code>
- **OnError**: throws <code>[Campaigns.DuplicateCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.duplicateCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignsCopyResponse, Campaigns.DuplicateCampaignError&gt;</code>, with `result.value` of type <code>[CampaignsCopyResponse](src/models/campaigns-copy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>editCampaign(request: Campaigns.EditCampaignRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.campaigns.editCampaign({ id: 1 });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.editCampaign({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |
| <code>body?</code> | <code>[CampaignsEditRequest](src/models/campaigns-edit-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.editCampaign(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.campaigns.editCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCampaigns(request?: Campaigns.ListAllCampaignsRequest, options?: RequestOptions): ApiPromise&lt;CampaignsResponse, Campaigns.ListAllCampaignsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.listAllCampaigns();
  // TODO: Handle 'response' of type CampaignsResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.ListAllCampaignsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.listAllCampaigns().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ordersSdate?</code> | <code>string</code> | Order campaigns by send date<br>**Default**: "ASC" |
| <code>ordersLdate?</code> | <code>string</code> | Order campaigns by last send date |
| <code>filtersSeriesid?</code> | <code>number</code> | Filter to return the campaigns from the targeted automationId/seriesIds |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.listAllCampaigns(request)`

- **OnSuccess**: <code>[CampaignsResponse](src/models/campaigns-response.ts)</code>
- **OnError**: throws <code>[Campaigns.ListAllCampaignsError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.listAllCampaigns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignsResponse, Campaigns.ListAllCampaignsError&gt;</code>, with `result.value` of type <code>[CampaignsResponse](src/models/campaigns-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACampaign(request: Campaigns.RetrieveACampaignRequest, options?: RequestOptions): ApiPromise&lt;CampaignsResponseRetrieveACampaign, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.retrieveACampaign({ id: 1 });
  // TODO: Handle 'response' of type CampaignsResponseRetrieveACampaign
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.retrieveACampaign({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignsResponseRetrieveACampaign
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of campaign to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.retrieveACampaign(request)`

- **OnSuccess**: <code>[CampaignsResponseRetrieveACampaign](src/models/campaigns-response-retrieve-acampaign.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.campaigns.retrieveACampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignsResponseRetrieveACampaign, ApiError&gt;</code>, with `result.value` of type <code>[CampaignsResponseRetrieveACampaign](src/models/campaigns-response-retrieve-acampaign.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveLinksAssociatedCampaign(request: Campaigns.RetrieveLinksAssociatedCampaignRequest, options?: RequestOptions): ApiPromise&lt;CampaignsLinksResponse, Campaigns.RetrieveLinksAssociatedCampaignError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.retrieveLinksAssociatedCampaign({ id: 1 });
  // TODO: Handle 'response' of type CampaignsLinksResponse
} catch (err) {
  // TODO: Handle 'err' of type Campaigns.RetrieveLinksAssociatedCampaignError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.retrieveLinksAssociatedCampaign({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CampaignsLinksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of campaign to retrieve Links for |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.retrieveLinksAssociatedCampaign(request)`

- **OnSuccess**: <code>[CampaignsLinksResponse](src/models/campaigns-links-response.ts)</code>
- **OnError**: throws <code>[Campaigns.RetrieveLinksAssociatedCampaignError](src/resources/campaigns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.campaigns.retrieveLinksAssociatedCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CampaignsLinksResponse, Campaigns.RetrieveLinksAssociatedCampaignError&gt;</code>, with `result.value` of type <code>[CampaignsLinksResponse](src/models/campaigns-links-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ChildAccountSnapshots

> Source: [ChildAccountSnapshots](src/resources/child-account-snapshots.ts)

<details>
<summary><code>deleteChildAccountSnapshotsDeleteSnapshot(request: ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.childAccountSnapshots.deleteChildAccountSnapshotsDeleteSnapshot({
    snapshotId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccountSnapshots
  .deleteChildAccountSnapshotsDeleteSnapshot({ snapshotId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>snapshotId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccountSnapshots.deleteChildAccountSnapshotsDeleteSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError](src/resources/child-account-snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccountSnapshots.deleteChildAccountSnapshotsDeleteSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChildAccountSnapshots.DeleteChildAccountSnapshotsDeleteSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getChildAccountSnapshotsGetList(request?: ChildAccountSnapshots.GetChildAccountSnapshotsGetListRequest, options?: RequestOptions): ApiPromise&lt;AccountCloningStatusListResponse, ChildAccountSnapshots.GetChildAccountSnapshotsGetListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.childAccountSnapshots.getChildAccountSnapshotsGetList({
    status: "in_progress,success",
  });
  // TODO: Handle 'response' of type AccountCloningStatusListResponse
} catch (err) {
  // TODO: Handle 'err' of type ChildAccountSnapshots.GetChildAccountSnapshotsGetListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccountSnapshots
  .getChildAccountSnapshotsGetList({ status: "in_progress,success" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountCloningStatusListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>string</code> | Filter by status. Supports multiple comma-separated values (e.g., in_progress,success) |
| <code>page?</code> | <code>number</code> | Page number<br>**Default**: 1 |
| <code>perPage?</code> | <code>number</code> | Items per page<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccountSnapshots.getChildAccountSnapshotsGetList(request)`

- **OnSuccess**: <code>[AccountCloningStatusListResponse](src/models/account-cloning-status-list-response.ts)</code>
- **OnError**: throws <code>[ChildAccountSnapshots.GetChildAccountSnapshotsGetListError](src/resources/child-account-snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccountSnapshots.getChildAccountSnapshotsGetList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountCloningStatusListResponse, ChildAccountSnapshots.GetChildAccountSnapshotsGetListError&gt;</code>, with `result.value` of type <code>[AccountCloningStatusListResponse](src/models/account-cloning-status-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getChildAccountSnapshotsListSnapshotByReseller(request?: ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerRequest, options?: RequestOptions): ApiPromise&lt;Am2GetSnapshotsResponse, ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.childAccountSnapshots.getChildAccountSnapshotsListSnapshotByReseller();
  // TODO: Handle 'response' of type Am2GetSnapshotsResponse
} catch (err) {
  // TODO: Handle 'err' of type ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccountSnapshots
  .getChildAccountSnapshotsListSnapshotByReseller()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Am2GetSnapshotsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextCursor?</code> | <code>string</code> | Pagination cursor token for the next page of results. Use the value from the previous response's next_cursor. |
| <code>limit?</code> | <code>number</code> | Number of snapshots per page.<br>**Default**: 25 |
| <code>name?</code> | <code>string</code> | Filter snapshots by name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccountSnapshots.getChildAccountSnapshotsListSnapshotByReseller(request)`

- **OnSuccess**: <code>[Am2GetSnapshotsResponse](src/models/am2-get-snapshots-response.ts)</code>
- **OnError**: throws <code>[ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError](src/resources/child-account-snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccountSnapshots.getChildAccountSnapshotsListSnapshotByReseller(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Am2GetSnapshotsResponse, ChildAccountSnapshots.GetChildAccountSnapshotsListSnapshotByResellerError&gt;</code>, with `result.value` of type <code>[Am2GetSnapshotsResponse](src/models/am2-get-snapshots-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postChildAccountSnapshotsCreateSnapshot(request: ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.childAccountSnapshots.postChildAccountSnapshotsCreateSnapshot({
    body: { accountId: 1, name: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccountSnapshots
  .postChildAccountSnapshotsCreateSnapshot({ body: { accountId: 1, name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Am2CreateSnapshotRequest](src/models/am2-create-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccountSnapshots.postChildAccountSnapshotsCreateSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError](src/resources/child-account-snapshots.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccountSnapshots.postChildAccountSnapshotsCreateSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChildAccountSnapshots.PostChildAccountSnapshotsCreateSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ChildAccounts

> Source: [ChildAccounts](src/resources/child-accounts.ts)

<details>
<summary><code>getChildAccountsGetForSnapshots(request?: ChildAccounts.GetChildAccountsGetForSnapshotsRequest, options?: RequestOptions): ApiPromise&lt;ListAccountForSnapshotResponse, ChildAccounts.GetChildAccountsGetForSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.childAccounts.getChildAccountsGetForSnapshots();
  // TODO: Handle 'response' of type ListAccountForSnapshotResponse
} catch (err) {
  // TODO: Handle 'err' of type ChildAccounts.GetChildAccountsGetForSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccounts.getChildAccountsGetForSnapshots().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountForSnapshotResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sortBy?</code> | <code>string</code> | Field to sort by (e.g. date_time) |
| <code>sortDirection?</code> | <code>[SortDirection](src/models/sort-direction.ts)</code> | Sort direction: asc or desc |
| <code>search?</code> | <code>string</code> | Filter accounts by name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccounts.getChildAccountsGetForSnapshots(request)`

- **OnSuccess**: <code>[ListAccountForSnapshotResponse](src/models/list-account-for-snapshot-response.ts)</code>
- **OnError**: throws <code>[ChildAccounts.GetChildAccountsGetForSnapshotsError](src/resources/child-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccounts.getChildAccountsGetForSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountForSnapshotResponse, ChildAccounts.GetChildAccountsGetForSnapshotsError&gt;</code>, with `result.value` of type <code>[ListAccountForSnapshotResponse](src/models/list-account-for-snapshot-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getChildAccountsGetList(request?: ChildAccounts.GetChildAccountsGetListRequest, options?: RequestOptions): ApiPromise&lt;ChildAccountListResponse, ChildAccounts.GetChildAccountsGetListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.childAccounts.getChildAccountsGetList();
  // TODO: Handle 'response' of type ChildAccountListResponse
} catch (err) {
  // TODO: Handle 'err' of type ChildAccounts.GetChildAccountsGetListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccounts.getChildAccountsGetList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ChildAccountListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>search?</code> | <code>string</code> | - |
| <code>id?</code> | <code>number</code> | - |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 20 |
| <code>isArchived?</code> | <code>boolean</code> | - |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | -<br>**Default**: "updated_at" |
| <code>sortDirection?</code> | <code>[SortDirection](src/models/sort-direction.ts)</code> | -<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccounts.getChildAccountsGetList(request)`

- **OnSuccess**: <code>[ChildAccountListResponse](src/models/child-account-list-response.ts)</code>
- **OnError**: throws <code>[ChildAccounts.GetChildAccountsGetListError](src/resources/child-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccounts.getChildAccountsGetList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ChildAccountListResponse, ChildAccounts.GetChildAccountsGetListError&gt;</code>, with `result.value` of type <code>[ChildAccountListResponse](src/models/child-account-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postChildAccountsCreate(request: ChildAccounts.PostChildAccountsCreateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ChildAccounts.PostChildAccountsCreateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For getting list of products use documentation here: https://www.activecampaign.com/partner/api/v2/example.php?call=/api/v1/products.
More detailed instructions can be found in Step 1 of this document: https://www.activecampaign.com/partner/api/v2/account_add_flow.php

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.childAccounts.postChildAccountsCreate({
    body: {
      accountName: "some example string",
      name: "some example string",
      email: "user@example.com",
      notification: "some example string",
      billingInterval: 1,
      products: [{ code: "some example string", tier: "some example string", entitlements: [{}] }],
      country: "US",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type ChildAccounts.PostChildAccountsCreateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.childAccounts
  .postChildAccountsCreate({
    body: {
      accountName: "some example string",
      name: "some example string",
      email: "user@example.com",
      notification: "some example string",
      billingInterval: 1,
      products: [{ code: "some example string", tier: "some example string", entitlements: [{}] }],
      country: "US",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateAccountRequest](src/models/create-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.childAccounts.postChildAccountsCreate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChildAccounts.PostChildAccountsCreateError](src/resources/child-accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.childAccounts.postChildAccountsCreate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChildAccounts.PostChildAccountsCreateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contacts

> Source: [Contacts](src/resources/contacts.ts)

<details>
<summary><code>createANewContact(request?: Contacts.CreateANewContactRequest, options?: RequestOptions): ApiPromise&lt;ContactsResponse, Contacts.CreateANewContactError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.createANewContact({
    body: {
      contact: {
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        phone: "7223224241",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type ContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.CreateANewContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .createANewContact({
    body: {
      contact: {
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        phone: "7223224241",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactsRequest](src/models/contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.createANewContact(request)`

- **OnSuccess**: <code>[ContactsResponse](src/models/contacts-response.ts)</code>
- **OnError**: throws <code>[Contacts.CreateANewContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.createANewContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsResponse, Contacts.CreateANewContactError&gt;</code>, with `result.value` of type <code>[ContactsResponse](src/models/contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createASecondaryContact(request?: Contacts.CreateASecondaryContactRequest, options?: RequestOptions): ApiPromise&lt;ContactDealsResponse, Contacts.CreateASecondaryContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new secondary contact for a deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.createASecondaryContact({
    body: { contactDeal: { deal: "2", contact: "1" } },
  });
  // TODO: Handle 'response' of type ContactDealsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.CreateASecondaryContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .createASecondaryContact({ body: { contactDeal: { deal: "2", contact: "1" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactDealsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactDealsRequest](src/models/contact-deals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.createASecondaryContact(request)`

- **OnSuccess**: <code>[ContactDealsResponse](src/models/contact-deals-response.ts)</code>
- **OnError**: throws <code>[Contacts.CreateASecondaryContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.createASecondaryContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactDealsResponse, Contacts.CreateASecondaryContactError&gt;</code>, with `result.value` of type <code>[ContactDealsResponse](src/models/contact-deals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContactTag(request?: Contacts.CreateContactTagRequest, options?: RequestOptions): ApiPromise&lt;ContactTagsResponse, Contacts.CreateContactTagError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a contact tag object

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.createContactTag({ body: { contactTag: { contact: 1, tag: 20 } } });
  // TODO: Handle 'response' of type ContactTagsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.CreateContactTagError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .createContactTag({ body: { contactTag: { contact: 1, tag: 20 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactTagsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactTagsRequest](src/models/contact-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.createContactTag(request)`

- **OnSuccess**: <code>[ContactTagsResponse](src/models/contact-tags-response.ts)</code>
- **OnError**: throws <code>[Contacts.CreateContactTagError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.createContactTag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactTagsResponse, Contacts.CreateContactTagError&gt;</code>, with `result.value` of type <code>[ContactTagsResponse](src/models/contact-tags-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNewContactautomation(request?: Contacts.CreateNewContactautomationRequest, options?: RequestOptions): ApiPromise&lt;ContactAutomationsResponse, Contacts.CreateNewContactautomationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.createNewContactautomation({
    body: { contactAutomation: { contact: 117, automation: 42 } },
  });
  // TODO: Handle 'response' of type ContactAutomationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.CreateNewContactautomationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .createNewContactautomation({ body: { contactAutomation: { contact: 117, automation: 42 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactAutomationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactAutomationsRequest](src/models/contact-automations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.createNewContactautomation(request)`

- **OnSuccess**: <code>[ContactAutomationsResponse](src/models/contact-automations-response.ts)</code>
- **OnError**: throws <code>[Contacts.CreateNewContactautomationError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.createNewContactautomation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactAutomationsResponse, Contacts.CreateNewContactautomationError&gt;</code>, with `result.value` of type <code>[ContactAutomationsResponse](src/models/contact-automations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAContactautomation(request: Contacts.DeleteAContactautomationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Contacts.DeleteAContactautomationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.deleteAContactautomation({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Contacts.DeleteAContactautomationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.deleteAContactautomation({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contactAutomation to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.deleteAContactautomation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Contacts.DeleteAContactautomationError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.deleteAContactautomation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Contacts.DeleteAContactautomationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteASecondaryContact(request: Contacts.DeleteASecondaryContactRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Contacts.DeleteASecondaryContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing secondary contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.deleteASecondaryContact({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Contacts.DeleteASecondaryContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.deleteASecondaryContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Secondary Contact's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.deleteASecondaryContact(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Contacts.DeleteASecondaryContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.deleteASecondaryContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Contacts.DeleteASecondaryContactError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContact(request: Contacts.DeleteContactRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Contacts.DeleteContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.deleteContact({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Contacts.DeleteContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.deleteContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The contact id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.deleteContact(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Contacts.DeleteContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.deleteContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Contacts.DeleteContactError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContact(request: Contacts.GetContactRequest, options?: RequestOptions): ApiPromise&lt;ContactsResponseGetContact, Contacts.GetContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.getContact({ id: 1 });
  // TODO: Handle 'response' of type ContactsResponseGetContact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.GetContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.getContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsResponseGetContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.getContact(request)`

- **OnSuccess**: <code>[ContactsResponseGetContact](src/models/contacts-response-get-contact.ts)</code>
- **OnError**: throws <code>[Contacts.GetContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.getContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsResponseGetContact, Contacts.GetContactError&gt;</code>, with `result.value` of type <code>[ContactsResponseGetContact](src/models/contacts-response-get-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactsTrackingLogsevents(request: Contacts.GetContactsTrackingLogseventsRequest, options?: RequestOptions): ApiPromise&lt;ContactsTrackingLogsResponseGetContactsTrackingLogsevents, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a log of events for a Contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.getContactsTrackingLogsevents({ contactId: "some example string" });
  // TODO: Handle 'response' of type ContactsTrackingLogsResponseGetContactsTrackingLogsevents
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .getContactsTrackingLogsevents({ contactId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsTrackingLogsResponseGetContactsTrackingLogsevents
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | The Contact's ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.getContactsTrackingLogsevents(request)`

- **OnSuccess**: <code>[ContactsTrackingLogsResponseGetContactsTrackingLogsevents](src/models/contacts-tracking-logs-response-get-contacts-tracking-logsevents.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.contacts.getContactsTrackingLogsevents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsTrackingLogsResponseGetContactsTrackingLogsevents, ApiError&gt;</code>, with `result.value` of type <code>[ContactsTrackingLogsResponseGetContactsTrackingLogsevents](src/models/contacts-tracking-logs-response-get-contacts-tracking-logsevents.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllContactAutomations(options?: RequestOptions): ApiPromise&lt;ContactAutomationsResponseListAllContactAutomations, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.listAllContactAutomations();
  // TODO: Handle 'response' of type ContactAutomationsResponseListAllContactAutomations
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.listAllContactAutomations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactAutomationsResponseListAllContactAutomations
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.listAllContactAutomations()`

- **OnSuccess**: <code>[ContactAutomationsResponseListAllContactAutomations](src/models/contact-automations-response-list-all-contact-automations.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.contacts.listAllContactAutomations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactAutomationsResponseListAllContactAutomations, ApiError&gt;</code>, with `result.value` of type <code>[ContactAutomationsResponseListAllContactAutomations](src/models/contact-automations-response-list-all-contact-automations.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllContactautomationsForContact(request: Contacts.ListAllContactautomationsForContactRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactAutomationsResponse, Contacts.ListAllContactautomationsForContactError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.listAllContactautomationsForContact({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactAutomationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.ListAllContactautomationsForContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.listAllContactautomationsForContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactAutomationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact to receive automations for |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.listAllContactautomationsForContact(request)`

- **OnSuccess**: <code>[ContactsContactAutomationsResponse](src/models/contacts-contact-automations-response.ts)</code>
- **OnError**: throws <code>[Contacts.ListAllContactautomationsForContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.listAllContactautomationsForContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactAutomationsResponse, Contacts.ListAllContactautomationsForContactError&gt;</code>, with `result.value` of type <code>[ContactsContactAutomationsResponse](src/models/contacts-contact-automations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllContacts(request?: Contacts.ListAllContactsRequest, options?: RequestOptions): ApiPromise&lt;ContactsResponseListAllContactsOneOf, Contacts.ListAllContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this API endpoint to list all contacts, search contacts, or filter contacts by many criteria. For example, search for specific contacts by email, list, account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.listAllContacts();
  // TODO: Handle 'response' of type ContactsResponseListAllContactsOneOf
} catch (err) {
  // TODO: Handle 'err' of type Contacts.ListAllContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.listAllContacts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsResponseListAllContactsOneOf
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ids?</code> | <code>string</code> | Filter contacts by ID. Can be repeated for multiple IDs. Example: ids[]=1&ids[]=2&ids[]=42 |
| <code>email?</code> | <code>string</code> | Email address of the contact you want to get |
| <code>emailLike?</code> | <code>string</code> | Filter contacts that contain the given value in the email address |
| <code>exclude?</code> | <code>number</code> | Exclude from the response the contact with the given ID |
| <code>formid?</code> | <code>number</code> | Filter contacts associated with the given form |
| <code>idGreater?</code> | <code>number</code> | Only include contacts with an ID greater than the given ID |
| <code>idLess?</code> | <code>number</code> | Only include contacts with an ID less than the given ID |
| <code>listid?</code> | <code>string</code> | Filter contacts associated with the given list |
| <code>phone?</code> | <code>string</code> | Filter contacts where the phone number starts with the given value |
| <code>organization?</code> | <code>number</code> | (Deprecated) Please use Account-Contact end points. Filter contacts associated with the given organization ID |
| <code>search?</code> | <code>string</code> | Filter contacts that match the given value in the contact names, organization, phone or email<br>**Default**: "null" |
| <code>segmentid?</code> | <code>string</code> | Return only contacts that match a list segment. The first API call within 1 hour or an API call with the param `forceQuery=1` will kick off an new segment request. When the segment results are ready, subsequent API calls without the `forceQuery` param will return contacts that match the segment - timeout 1hr) |
| <code>seriesid?</code> | <code>number</code> | Filter contacts associated with the given automation |
| <code>status?</code> | <code>number</code> | See [available values](https://developers.activecampaign.com/reference/contact)<br>**Default**: -1 |
| <code>tagid?</code> | <code>number</code> | Filter contacts associated with the given tag |
| <code>filtersCreatedBefore?</code> | <code>string</code> (date) | Filter contacts that were created prior to this date |
| <code>filtersCreatedAfter?</code> | <code>string</code> (date) | Filter contacts that were created after this date |
| <code>filtersUpdatedBefore?</code> | <code>string</code> (date) | Filter contacts that were updated before this date |
| <code>filtersUpdatedAfter?</code> | <code>string</code> (date) | Filter contacts that were updated after this date |
| <code>waitid?</code> | <code>number</code> | Filter by contacts in the wait queue of an automation block |
| <code>ordersId?</code> | <code>[OrdersId](src/models/orders-id.ts)</code> | Order contacts by unique ID |
| <code>ordersCdate?</code> | <code>[OrdersCdate](src/models/orders-cdate.ts)</code> | Order contacts by creation date |
| <code>ordersEmail?</code> | <code>[OrdersEmail](src/models/orders-email.ts)</code> | Order contacts by email |
| <code>ordersFirstName?</code> | <code>[OrdersFirstName](src/models/orders-first-name.ts)</code> | Order contacts by first name |
| <code>ordersLastName?</code> | <code>[OrdersLastName](src/models/orders-last-name.ts)</code> | Order contacts by last name |
| <code>ordersName?</code> | <code>[OrdersName](src/models/orders-name.ts)</code> | Order contacts by full name |
| <code>ordersScore?</code> | <code>[OrdersScore](src/models/orders-score.ts)</code> | Order contacts by score. Must be used in conjunction with the `sortId` parameter |
| <code>inGroupLists?</code> | <code>string</code> | Set this to "true" in order to return only contacts that the current user has permissions to see. |
| <code>forceQuery?</code> | <code>[ForceQuery](src/models/force-query.ts)</code> | If present and equal to 1, a new segment request is kicked off which will return an updated result set. Otherwise, a segmented API request with a consistent sorting will return the same results for 1 hour. Note that re-ordering the results will also cause an updated result set to be returned.<br>**Default**: 0 |
| <code>sortId?</code> | <code>number</code> | If sorting results by a score or custom field, this parameter holds the id of the score or custom field respectively |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.listAllContacts(request)`

- **OnSuccess**: <code>[ContactsResponseListAllContactsOneOf](src/models/unions/contacts-response-list-all-contacts-one-of.ts)</code>
- **OnError**: throws <code>[Contacts.ListAllContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.listAllContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsResponseListAllContactsOneOf, Contacts.ListAllContactsError&gt;</code>, with `result.value` of type <code>[ContactsResponseListAllContactsOneOf](src/models/unions/contacts-response-list-all-contacts-one-of.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllSecondaryContacts(options?: RequestOptions): ApiPromise&lt;ContactDealsResponseListAllSecondaryContacts, Contacts.ListAllSecondaryContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all secondary contacts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.listAllSecondaryContacts();
  // TODO: Handle 'response' of type ContactDealsResponseListAllSecondaryContacts
} catch (err) {
  // TODO: Handle 'err' of type Contacts.ListAllSecondaryContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.listAllSecondaryContacts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactDealsResponseListAllSecondaryContacts
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.listAllSecondaryContacts()`

- **OnSuccess**: <code>[ContactDealsResponseListAllSecondaryContacts](src/models/contact-deals-response-list-all-secondary-contacts.ts)</code>
- **OnError**: throws <code>[Contacts.ListAllSecondaryContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.listAllSecondaryContacts().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactDealsResponseListAllSecondaryContacts, Contacts.ListAllSecondaryContactsError&gt;</code>, with `result.value` of type <code>[ContactDealsResponseListAllSecondaryContacts](src/models/contact-deals-response-list-all-secondary-contacts.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAContactsTag(request: Contacts.RemoveAContactsTagRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Contacts.RemoveAContactsTagError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a contact tag object

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.removeAContactsTag({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RemoveAContactsTagError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.removeAContactsTag({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The contactTag id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.removeAContactsTag(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Contacts.RemoveAContactsTagError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.removeAContactsTag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Contacts.RemoveAContactsTagError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAContactautomation(request: Contacts.RetrieveAContactautomationRequest, options?: RequestOptions): ApiPromise&lt;ContactAutomationsResponseRetrieveAContactautomation, Contacts.RetrieveAContactautomationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveAContactautomation({ id: 1 });
  // TODO: Handle 'response' of type ContactAutomationsResponseRetrieveAContactautomation
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveAContactautomationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveAContactautomation({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactAutomationsResponseRetrieveAContactautomation
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contactAutomation to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveAContactautomation(request)`

- **OnSuccess**: <code>[ContactAutomationsResponseRetrieveAContactautomation](src/models/contact-automations-response-retrieve-acontactautomation.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveAContactautomationError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveAContactautomation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactAutomationsResponseRetrieveAContactautomation, Contacts.RetrieveAContactautomationError&gt;</code>, with `result.value` of type <code>[ContactAutomationsResponseRetrieveAContactautomation](src/models/contact-automations-response-retrieve-acontactautomation.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAContactsScoreValue(request: Contacts.RetrieveAContactsScoreValueRequest, options?: RequestOptions): ApiPromise&lt;ContactsScoreValuesResponse, Contacts.RetrieveAContactsScoreValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveAContactsScoreValue({ id: 1 });
  // TODO: Handle 'response' of type ContactsScoreValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveAContactsScoreValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveAContactsScoreValue({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsScoreValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | id of the Contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveAContactsScoreValue(request)`

- **OnSuccess**: <code>[ContactsScoreValuesResponse](src/models/contacts-score-values-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveAContactsScoreValueError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveAContactsScoreValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsScoreValuesResponse, Contacts.RetrieveAContactsScoreValueError&gt;</code>, with `result.value` of type <code>[ContactsScoreValuesResponse](src/models/contacts-score-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveASecondaryContact(request: Contacts.RetrieveASecondaryContactRequest, options?: RequestOptions): ApiPromise&lt;ContactDealsResponseRetrieveASecondaryContact, Contacts.RetrieveASecondaryContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing secondary contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveASecondaryContact({ id: 1 });
  // TODO: Handle 'response' of type ContactDealsResponseRetrieveASecondaryContact
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveASecondaryContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveASecondaryContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactDealsResponseRetrieveASecondaryContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Secondary Contact's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveASecondaryContact(request)`

- **OnSuccess**: <code>[ContactDealsResponseRetrieveASecondaryContact](src/models/contact-deals-response-retrieve-asecondary-contact.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveASecondaryContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveASecondaryContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactDealsResponseRetrieveASecondaryContact, Contacts.RetrieveASecondaryContactError&gt;</code>, with `result.value` of type <code>[ContactDealsResponseRetrieveASecondaryContact](src/models/contact-deals-response-retrieve-asecondary-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactAccountContacts(request: Contacts.RetrieveContactAccountContactsRequest, options?: RequestOptions): ApiPromise&lt;ContactsAccountContactsResponse, Contacts.RetrieveContactAccountContactsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactAccountContacts({ id: 1 });
  // TODO: Handle 'response' of type ContactsAccountContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactAccountContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactAccountContacts({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsAccountContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactAccountContacts(request)`

- **OnSuccess**: <code>[ContactsAccountContactsResponse](src/models/contacts-account-contacts-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactAccountContactsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactAccountContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsAccountContactsResponse, Contacts.RetrieveContactAccountContactsError&gt;</code>, with `result.value` of type <code>[ContactsAccountContactsResponse](src/models/contacts-account-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactAutomationEntryCounts(request: Contacts.RetrieveContactAutomationEntryCountsRequest, options?: RequestOptions): ApiPromise&lt;ContactsAutomationEntryCountsResponse, Contacts.RetrieveContactAutomationEntryCountsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactAutomationEntryCounts({ id: 1 });
  // TODO: Handle 'response' of type ContactsAutomationEntryCountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactAutomationEntryCountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactAutomationEntryCounts({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsAutomationEntryCountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactAutomationEntryCounts(request)`

- **OnSuccess**: <code>[ContactsAutomationEntryCountsResponse](src/models/contacts-automation-entry-counts-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactAutomationEntryCountsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactAutomationEntryCounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsAutomationEntryCountsResponse, Contacts.RetrieveContactAutomationEntryCountsError&gt;</code>, with `result.value` of type <code>[ContactsAutomationEntryCountsResponse](src/models/contacts-automation-entry-counts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactBounceLogs(request: Contacts.RetrieveContactBounceLogsRequest, options?: RequestOptions): ApiPromise&lt;ContactsBounceLogsResponse, Contacts.RetrieveContactBounceLogsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactBounceLogs({ id: 1 });
  // TODO: Handle 'response' of type ContactsBounceLogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactBounceLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactBounceLogs({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsBounceLogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactBounceLogs(request)`

- **OnSuccess**: <code>[ContactsBounceLogsResponse](src/models/contacts-bounce-logs-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactBounceLogsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactBounceLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsBounceLogsResponse, Contacts.RetrieveContactBounceLogsError&gt;</code>, with `result.value` of type <code>[ContactsBounceLogsResponse](src/models/contacts-bounce-logs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactData(request: Contacts.RetrieveContactDataRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactDataResponse, Contacts.RetrieveContactDataError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactData({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactData({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactData(request)`

- **OnSuccess**: <code>[ContactsContactDataResponse](src/models/contacts-contact-data-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactDataError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactDataResponse, Contacts.RetrieveContactDataError&gt;</code>, with `result.value` of type <code>[ContactsContactDataResponse](src/models/contacts-contact-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactDeals(request: Contacts.RetrieveContactDealsRequest, options?: RequestOptions): ApiPromise&lt;ContactsDealsResponse, Contacts.RetrieveContactDealsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactDeals({ id: 1 });
  // TODO: Handle 'response' of type ContactsDealsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactDealsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactDeals({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsDealsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactDeals(request)`

- **OnSuccess**: <code>[ContactsDealsResponse](src/models/contacts-deals-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactDealsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactDeals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsDealsResponse, Contacts.RetrieveContactDealsError&gt;</code>, with `result.value` of type <code>[ContactsDealsResponse](src/models/contacts-deals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactDealsList(request: Contacts.RetrieveContactDealsListRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactDealsResponse, Contacts.RetrieveContactDealsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactDealsList({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactDealsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactDealsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactDealsList({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactDealsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactDealsList(request)`

- **OnSuccess**: <code>[ContactsContactDealsResponse](src/models/contacts-contact-deals-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactDealsListError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactDealsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactDealsResponse, Contacts.RetrieveContactDealsListError&gt;</code>, with `result.value` of type <code>[ContactsContactDealsResponse](src/models/contacts-contact-deals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactFieldValues(request: Contacts.RetrieveContactFieldValuesRequest, options?: RequestOptions): ApiPromise&lt;ContactsFieldValuesResponse, Contacts.RetrieveContactFieldValuesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactFieldValues({ id: 1 });
  // TODO: Handle 'response' of type ContactsFieldValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactFieldValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactFieldValues({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsFieldValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactFieldValues(request)`

- **OnSuccess**: <code>[ContactsFieldValuesResponse](src/models/contacts-field-values-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactFieldValuesError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactFieldValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsFieldValuesResponse, Contacts.RetrieveContactFieldValuesError&gt;</code>, with `result.value` of type <code>[ContactsFieldValuesResponse](src/models/contacts-field-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactGeoIps(request: Contacts.RetrieveContactGeoIpsRequest, options?: RequestOptions): ApiPromise&lt;ContactsGeoIpsResponse, Contacts.RetrieveContactGeoIpsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactGeoIps({ id: 1 });
  // TODO: Handle 'response' of type ContactsGeoIpsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactGeoIpsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactGeoIps({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsGeoIpsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactGeoIps(request)`

- **OnSuccess**: <code>[ContactsGeoIpsResponse](src/models/contacts-geo-ips-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactGeoIpsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactGeoIps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsGeoIpsResponse, Contacts.RetrieveContactGeoIpsError&gt;</code>, with `result.value` of type <code>[ContactsGeoIpsResponse](src/models/contacts-geo-ips-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactGoals(request: Contacts.RetrieveContactGoalsRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactGoalsResponse, Contacts.RetrieveContactGoalsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactGoals({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactGoalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactGoalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactGoals({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactGoalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactGoals(request)`

- **OnSuccess**: <code>[ContactsContactGoalsResponse](src/models/contacts-contact-goals-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactGoalsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactGoals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactGoalsResponse, Contacts.RetrieveContactGoalsError&gt;</code>, with `result.value` of type <code>[ContactsContactGoalsResponse](src/models/contacts-contact-goals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactListMemberships(request: Contacts.RetrieveContactListMembershipsRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactListsResponse, Contacts.RetrieveContactListMembershipsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactListMemberships({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactListsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactListMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactListMemberships({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactListsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactListMemberships(request)`

- **OnSuccess**: <code>[ContactsContactListsResponse](src/models/contacts-contact-lists-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactListMembershipsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactListMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactListsResponse, Contacts.RetrieveContactListMembershipsError&gt;</code>, with `result.value` of type <code>[ContactsContactListsResponse](src/models/contacts-contact-lists-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactLogs(request: Contacts.RetrieveContactLogsRequest, options?: RequestOptions): ApiPromise&lt;ContactsContactLogsResponse, Contacts.RetrieveContactLogsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactLogs({ id: 1 });
  // TODO: Handle 'response' of type ContactsContactLogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactLogs({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsContactLogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactLogs(request)`

- **OnSuccess**: <code>[ContactsContactLogsResponse](src/models/contacts-contact-logs-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactLogsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsContactLogsResponse, Contacts.RetrieveContactLogsError&gt;</code>, with `result.value` of type <code>[ContactsContactLogsResponse](src/models/contacts-contact-logs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactNotes(request: Contacts.RetrieveContactNotesRequest, options?: RequestOptions): ApiPromise&lt;ContactsNotesResponse, Contacts.RetrieveContactNotesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactNotes({ id: 1 });
  // TODO: Handle 'response' of type ContactsNotesResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactNotesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactNotes({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsNotesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactNotes(request)`

- **OnSuccess**: <code>[ContactsNotesResponse](src/models/contacts-notes-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactNotesError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactNotes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsNotesResponse, Contacts.RetrieveContactNotesError&gt;</code>, with `result.value` of type <code>[ContactsNotesResponse](src/models/contacts-notes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactOrganization(request: Contacts.RetrieveContactOrganizationRequest, options?: RequestOptions): ApiPromise&lt;ContactsOrganizationResponse, Contacts.RetrieveContactOrganizationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactOrganization({ id: 1 });
  // TODO: Handle 'response' of type ContactsOrganizationResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactOrganization({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsOrganizationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactOrganization(request)`

- **OnSuccess**: <code>[ContactsOrganizationResponse](src/models/contacts-organization-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactOrganizationError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsOrganizationResponse, Contacts.RetrieveContactOrganizationError&gt;</code>, with `result.value` of type <code>[ContactsOrganizationResponse](src/models/contacts-organization-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactPlusAppend(request: Contacts.RetrieveContactPlusAppendRequest, options?: RequestOptions): ApiPromise&lt;ContactsPlusAppendResponse, Contacts.RetrieveContactPlusAppendError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactPlusAppend({ id: 1 });
  // TODO: Handle 'response' of type ContactsPlusAppendResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactPlusAppendError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactPlusAppend({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsPlusAppendResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactPlusAppend(request)`

- **OnSuccess**: <code>[ContactsPlusAppendResponse](src/models/contacts-plus-append-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactPlusAppendError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactPlusAppend(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsPlusAppendResponse, Contacts.RetrieveContactPlusAppendError&gt;</code>, with `result.value` of type <code>[ContactsPlusAppendResponse](src/models/contacts-plus-append-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveContactTrackingLogs(request: Contacts.RetrieveContactTrackingLogsRequest, options?: RequestOptions): ApiPromise&lt;ContactsTrackingLogsResponse, Contacts.RetrieveContactTrackingLogsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.retrieveContactTrackingLogs({ id: 1 });
  // TODO: Handle 'response' of type ContactsTrackingLogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.RetrieveContactTrackingLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.retrieveContactTrackingLogs({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsTrackingLogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.retrieveContactTrackingLogs(request)`

- **OnSuccess**: <code>[ContactsTrackingLogsResponse](src/models/contacts-tracking-logs-response.ts)</code>
- **OnError**: throws <code>[Contacts.RetrieveContactTrackingLogsError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.retrieveContactTrackingLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsTrackingLogsResponse, Contacts.RetrieveContactTrackingLogsError&gt;</code>, with `result.value` of type <code>[ContactsTrackingLogsResponse](src/models/contacts-tracking-logs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>syncAContactsData(request?: Contacts.SyncAContactsDataRequest, options?: RequestOptions): ApiPromise&lt;ContactSyncResponse, Contacts.SyncAContactsDataError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.syncAContactsData({
    body: {
      contact: {
        email: "jondoe@example.com",
        firstName: "John",
        lastName: "Doe",
        phone: "7223224241",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type ContactSyncResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.SyncAContactsDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .syncAContactsData({
    body: {
      contact: {
        email: "jondoe@example.com",
        firstName: "John",
        lastName: "Doe",
        phone: "7223224241",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactSyncResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactSyncRequest](src/models/contact-sync-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.syncAContactsData(request)`

- **OnSuccess**: <code>[ContactSyncResponse](src/models/contact-sync-response.ts)</code>
- **OnError**: throws <code>[Contacts.SyncAContactsDataError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.syncAContactsData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactSyncResponse, Contacts.SyncAContactsDataError&gt;</code>, with `result.value` of type <code>[ContactSyncResponse](src/models/contact-sync-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAContactNew(request: Contacts.UpdateAContactNewRequest, options?: RequestOptions): ApiPromise&lt;ContactsResponseUpdateAContactNew, Contacts.UpdateAContactNewError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.updateAContactNew({
    id: 1,
    body: {
      contact: {
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type ContactsResponseUpdateAContactNew
} catch (err) {
  // TODO: Handle 'err' of type Contacts.UpdateAContactNewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .updateAContactNew({
    id: 1,
    body: {
      contact: {
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        fieldValues: [
          { field: "1", value: "The Value for First Field" },
          { field: "6", value: "2008-01-20" },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactsResponseUpdateAContactNew
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the contact to update |
| <code>body?</code> | <code>[ContactsRequestUpdateAContactNew](src/models/contacts-request-update-acontact-new.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.updateAContactNew(request)`

- **OnSuccess**: <code>[ContactsResponseUpdateAContactNew](src/models/contacts-response-update-acontact-new.ts)</code>
- **OnError**: throws <code>[Contacts.UpdateAContactNewError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.updateAContactNew(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactsResponseUpdateAContactNew, Contacts.UpdateAContactNewError&gt;</code>, with `result.value` of type <code>[ContactsResponseUpdateAContactNew](src/models/contacts-response-update-acontact-new.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateASecondaryContact(request: Contacts.UpdateASecondaryContactRequest, options?: RequestOptions): ApiPromise&lt;ContactDealsResponseUpdateASecondaryContactWithDeals, Contacts.UpdateASecondaryContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing secondary contact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.updateASecondaryContact({
    id: 1,
    body: { contactDeal: { deal: "1", contact: "4", role: 1 } },
  });
  // TODO: Handle 'response' of type ContactDealsResponseUpdateASecondaryContactWithDeals
} catch (err) {
  // TODO: Handle 'err' of type Contacts.UpdateASecondaryContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .updateASecondaryContact({ id: 1, body: { contactDeal: { deal: "1", contact: "4", role: 1 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactDealsResponseUpdateASecondaryContactWithDeals
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Secondary Contact's id |
| <code>body?</code> | <code>[ContactDealsRequestUpdateASecondaryContact](src/models/contact-deals-request-update-asecondary-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.updateASecondaryContact(request)`

- **OnSuccess**: <code>[ContactDealsResponseUpdateASecondaryContactWithDeals](src/models/contact-deals-response-update-asecondary-contact-with-deals.ts)</code>
- **OnError**: throws <code>[Contacts.UpdateASecondaryContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.updateASecondaryContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactDealsResponseUpdateASecondaryContactWithDeals, Contacts.UpdateASecondaryContactError&gt;</code>, with `result.value` of type <code>[ContactDealsResponseUpdateASecondaryContactWithDeals](src/models/contact-deals-response-update-asecondary-contact-with-deals.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateListStatusForContact(request?: Contacts.UpdateListStatusForContactRequest, options?: RequestOptions): ApiPromise&lt;ContactListsResponse, Contacts.UpdateListStatusForContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscribe a contact to a list or unsubscribe a contact from a list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.updateListStatusForContact({
    body: { contactList: { list: "2", contact: "1", status: "1" } },
  });
  // TODO: Handle 'response' of type ContactListsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.UpdateListStatusForContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts
  .updateListStatusForContact({ body: { contactList: { list: "2", contact: "1", status: "1" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactListsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactListsRequest](src/models/contact-lists-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.updateListStatusForContact(request)`

- **OnSuccess**: <code>[ContactListsResponse](src/models/contact-lists-response.ts)</code>
- **OnError**: throws <code>[Contacts.UpdateListStatusForContactError](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.updateListStatusForContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactListsResponse, Contacts.UpdateListStatusForContactError&gt;</code>, with `result.value` of type <code>[ContactListsResponse](src/models/contact-lists-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Conversations

> Source: [Conversations](src/resources/conversations.ts)

<details>
<summary><code>listConversations(request?: Conversations.ListConversationsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedConversationReadSimpleList, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Conversations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.conversations.listConversations({
    contact: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
  });
  // TODO: Handle 'response' of type PaginatedConversationReadSimpleList
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.conversations
  .listConversations({ contact: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedConversationReadSimpleList
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contact?</code> | <code>string</code> | A Contact Id to filter the Conversations and only get those from that Contact. |
| <code>page?</code> | <code>number</code> | A page number within the paginated result set. |
| <code>pageSize?</code> | <code>number</code> | Number of results to return per page. |
| <code>search?</code> | <code>string</code> | A search term. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.conversations.listConversations(request)`

- **OnSuccess**: <code>[PaginatedConversationReadSimpleList](src/models/paginated-conversation-read-simple-list.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.conversations.listConversations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedConversationReadSimpleList, ApiError&gt;</code>, with `result.value` of type <code>[PaginatedConversationReadSimpleList](src/models/paginated-conversation-read-simple-list.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>partiallyUpdateAConversation(request: Conversations.PartiallyUpdateAConversationRequest, options?: RequestOptions): ApiPromise&lt;ConversationEdit, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update a Conversation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.conversations.partiallyUpdateAConversation({
    idTemplate: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ConversationEdit
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.conversations
  .partiallyUpdateAConversation({ idTemplate: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConversationEdit
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idTemplate</code> | <code>string</code> | - |
| <code>id?</code> | <code>string</code> | The UUID of the Conversation. |
| <code>contact?</code> | <code>string</code> | - |
| <code>status?</code> | <code>[ConversationStatusEnum](src/models/conversation-status-enum.ts)</code> | * `CREATED` - Created<br>* `FLOW` - Flow<br>* `NEW` - New<br>* `IN_PROGRESS` - In Progress<br>* `RESOLVED` - Resolved<br>* `CLOSED` - Closed |
| <code>assigned?</code> | <code>[UserBasicEdit](src/models/user-basic-edit.ts)[]</code> | The Users assigned to the Conversation. |
| <code>tags?</code> | <code>[ConversationTag](src/models/conversation-tag.ts)[]</code> | The Tags assigned to the Conversation. |
| <code>createdOn?</code> | <code>Date</code> (date-time) | - |
| <code>source?</code> | <code>[ConversationSourceEnum](src/models/conversation-source-enum.ts)</code> | - |
| <code>assignedTeam?</code> | <code>number</code> | The ID of the Team assigned to the Conversation. |
| <code>channel?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.conversations.partiallyUpdateAConversation(request)`

- **OnSuccess**: <code>[ConversationEdit](src/models/conversation-edit.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.conversations.partiallyUpdateAConversation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConversationEdit, ApiError&gt;</code>, with `result.value` of type <code>[ConversationEdit](src/models/conversation-edit.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAConversation(request: Conversations.UpdateAConversationRequest, options?: RequestOptions): ApiPromise&lt;ConversationEdit, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a Conversation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.conversations.updateAConversation({
    idTemplate: "00000000-0000-0000-0000-000000000000",
    id: "some example string",
    contact: "00000000-0000-0000-0000-000000000000",
    assigned: [{ id: 1 }],
    createdOn: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    source: ConversationSourceEnum.Inbox,
  });
  // TODO: Handle 'response' of type ConversationEdit
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.conversations
  .updateAConversation({
    idTemplate: "00000000-0000-0000-0000-000000000000",
    id: "some example string",
    contact: "00000000-0000-0000-0000-000000000000",
    assigned: [{ id: 1 }],
    createdOn: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    source: ConversationSourceEnum.Inbox,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConversationEdit
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idTemplate</code> | <code>string</code> | - |
| <code>id</code> | <code>string</code> | The UUID of the Conversation. |
| <code>contact</code> | <code>string</code> | - |
| <code>assigned</code> | <code>[UserBasicEdit](src/models/user-basic-edit.ts)[]</code> | The Users assigned to the Conversation. |
| <code>createdOn</code> | <code>Date</code> (date-time) | - |
| <code>source</code> | <code>[ConversationSourceEnum](src/models/conversation-source-enum.ts)</code> | - |
| <code>status?</code> | <code>[ConversationStatusEnum](src/models/conversation-status-enum.ts)</code> | * `CREATED` - Created<br>* `FLOW` - Flow<br>* `NEW` - New<br>* `IN_PROGRESS` - In Progress<br>* `RESOLVED` - Resolved<br>* `CLOSED` - Closed |
| <code>tags?</code> | <code>[ConversationTag](src/models/conversation-tag.ts)[]</code> | The Tags assigned to the Conversation. |
| <code>assignedTeam?</code> | <code>number</code> | The ID of the Team assigned to the Conversation. |
| <code>channel?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.conversations.updateAConversation(request)`

- **OnSuccess**: <code>[ConversationEdit](src/models/conversation-edit.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.conversations.updateAConversation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConversationEdit, ApiError&gt;</code>, with `result.value` of type <code>[ConversationEdit](src/models/conversation-edit.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CountHistory

> Source: [CountHistory](src/resources/count-history.ts)

<details>
<summary><code>getCountHistoryBySegmentId(request: CountHistory.GetCountHistoryBySegmentIdRequest, options?: RequestOptions): ApiPromise&lt;SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryBySegmentIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Up to 50 results will be returned at once. To get the next page, request again with the last result's timestamp formatted as an EPOCH seconds value

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.countHistory.getCountHistoryBySegmentId({ segmentId: "some example string" });
  // TODO: Handle 'response' of type SegmentCountHistoryResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type CountHistory.GetCountHistoryBySegmentIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.countHistory
  .getCountHistoryBySegmentId({ segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentCountHistoryResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | A segment id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.countHistory.getCountHistoryBySegmentId(request)`

- **OnSuccess**: <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: throws <code>[CountHistory.GetCountHistoryBySegmentIdError](src/resources/count-history.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.countHistory.getCountHistoryBySegmentId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryBySegmentIdError&gt;</code>, with `result.value` of type <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCountHistoryWithTimestamp(request: CountHistory.GetCountHistoryWithTimestampRequest, options?: RequestOptions): ApiPromise&lt;SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryWithTimestampError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Up to 50 results will be returned at once. To get the next page, request again with the last result's timestamp formatted as an EPOCH seconds value

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.countHistory.getCountHistoryWithTimestamp({
    segmentId: "some example string",
    timestamp: 1.5,
  });
  // TODO: Handle 'response' of type SegmentCountHistoryResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type CountHistory.GetCountHistoryWithTimestampError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.countHistory
  .getCountHistoryWithTimestamp({ segmentId: "some example string", timestamp: 1.5 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentCountHistoryResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | A segment id |
| <code>timestamp</code> | <code>number</code> | Epoch seconds. Exclusive. Retrieves up to 50 segment count history records that occurred before this point in time |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.countHistory.getCountHistoryWithTimestamp(request)`

- **OnSuccess**: <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: throws <code>[CountHistory.GetCountHistoryWithTimestampError](src/resources/count-history.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.countHistory.getCountHistoryWithTimestamp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentCountHistoryResponseRootDo, CountHistory.GetCountHistoryWithTimestampError&gt;</code>, with `result.value` of type <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Credits

> Source: [Credits](src/resources/credits.ts)

<details>
<summary><code>getSmsCreditData(options?: RequestOptions): ApiPromise&lt;CreditsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the current period's sms credit usage and remaining balance

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.credits.getSmsCreditData();
  // TODO: Handle 'response' of type CreditsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.credits.getSmsCreditData().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreditsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.credits.getSmsCreditData()`

- **OnSuccess**: <code>[CreditsResponse](src/models/credits-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.credits.getSmsCreditData().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreditsResponse, ApiError&gt;</code>, with `result.value` of type <code>[CreditsResponse](src/models/credits-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CrmReporting

> Source: [CrmReporting](src/resources/crm-reporting.ts)

<details>
<summary><code>getCrmReportingListPipelines(request: CrmReporting.GetCrmReportingListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;PipelinesListResponse, CrmReporting.GetCrmReportingListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmReporting.getCrmReportingListPipelines({
    startDate: "2026-03-01",
    endDate: "2026-03-31",
    timezone: "America/New_York",
  });
  // TODO: Handle 'response' of type PipelinesListResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmReporting.GetCrmReportingListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmReporting
  .getCrmReportingListPipelines({
    startDate: "2026-03-01",
    endDate: "2026-03-31",
    timezone: "America/New_York",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PipelinesListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startDate</code> | <code>string</code> (date) | - |
| <code>endDate</code> | <code>string</code> (date) | - |
| <code>timezone?</code> | <code>string</code> | -<br>**Default**: "UTC" |
| <code>search?</code> | <code>string</code> | - |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 10 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmReporting.getCrmReportingListPipelines(request)`

- **OnSuccess**: <code>[PipelinesListResponse](src/models/pipelines-list-response.ts)</code>
- **OnError**: throws <code>[CrmReporting.GetCrmReportingListPipelinesError](src/resources/crm-reporting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmReporting.getCrmReportingListPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PipelinesListResponse, CrmReporting.GetCrmReportingListPipelinesError&gt;</code>, with `result.value` of type <code>[PipelinesListResponse](src/models/pipelines-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCrmReportingPipelinesSummary(request: CrmReporting.GetCrmReportingPipelinesSummaryRequest, options?: RequestOptions): ApiPromise&lt;PipelinesSummaryResponse, CrmReporting.GetCrmReportingPipelinesSummaryError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmReporting.getCrmReportingPipelinesSummary({
    startDate: "2026-03-01",
    endDate: "2026-03-31",
    timezone: "America/New_York",
  });
  // TODO: Handle 'response' of type PipelinesSummaryResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmReporting.GetCrmReportingPipelinesSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmReporting
  .getCrmReportingPipelinesSummary({
    startDate: "2026-03-01",
    endDate: "2026-03-31",
    timezone: "America/New_York",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PipelinesSummaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startDate</code> | <code>string</code> (date) | - |
| <code>endDate</code> | <code>string</code> (date) | - |
| <code>timezone?</code> | <code>string</code> | -<br>**Default**: "UTC" |
| <code>search?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmReporting.getCrmReportingPipelinesSummary(request)`

- **OnSuccess**: <code>[PipelinesSummaryResponse](src/models/pipelines-summary-response.ts)</code>
- **OnError**: throws <code>[CrmReporting.GetCrmReportingPipelinesSummaryError](src/resources/crm-reporting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmReporting.getCrmReportingPipelinesSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PipelinesSummaryResponse, CrmReporting.GetCrmReportingPipelinesSummaryError&gt;</code>, with `result.value` of type <code>[PipelinesSummaryResponse](src/models/pipelines-summary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CrmSync

> Source: [CrmSync](src/resources/crm-sync.ts)

<details>
<summary><code>getCrmSyncGetPipelineSyncConfig(request: CrmSync.GetCrmSyncGetPipelineSyncConfigRequest, options?: RequestOptions): ApiPromise&lt;PipelineSyncConfigResponse, CrmSync.GetCrmSyncGetPipelineSyncConfigError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmSync.getCrmSyncGetPipelineSyncConfig({ pipelineId: 1 });
  // TODO: Handle 'response' of type PipelineSyncConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmSync.GetCrmSyncGetPipelineSyncConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmSync.getCrmSyncGetPipelineSyncConfig({ pipelineId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PipelineSyncConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmSync.getCrmSyncGetPipelineSyncConfig(request)`

- **OnSuccess**: <code>[PipelineSyncConfigResponse](src/models/pipeline-sync-config-response.ts)</code>
- **OnError**: throws <code>[CrmSync.GetCrmSyncGetPipelineSyncConfigError](src/resources/crm-sync.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmSync.getCrmSyncGetPipelineSyncConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PipelineSyncConfigResponse, CrmSync.GetCrmSyncGetPipelineSyncConfigError&gt;</code>, with `result.value` of type <code>[PipelineSyncConfigResponse](src/models/pipeline-sync-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCrmSyncListPipelines(request?: CrmSync.GetCrmSyncListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;PipelineListResponse, CrmSync.GetCrmSyncListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmSync.getCrmSyncListPipelines();
  // TODO: Handle 'response' of type PipelineListResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmSync.GetCrmSyncListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmSync.getCrmSyncListPipelines().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PipelineListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>search?</code> | <code>string</code> | - |
| <code>page?</code> | <code>number</code> | -<br>**Default**: 1 |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 10 |
| <code>sortBy?</code> | <code>[SortByPartnersCrmSyncApi](src/models/sort-by-partners-crm-sync-api.ts)</code> | -<br>**Default**: "pipeline_name" |
| <code>sortDirection?</code> | <code>[SortDirection](src/models/sort-direction.ts)</code> | -<br>**Default**: "asc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmSync.getCrmSyncListPipelines(request)`

- **OnSuccess**: <code>[PipelineListResponse](src/models/pipeline-list-response.ts)</code>
- **OnError**: throws <code>[CrmSync.GetCrmSyncListPipelinesError](src/resources/crm-sync.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmSync.getCrmSyncListPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PipelineListResponse, CrmSync.GetCrmSyncListPipelinesError&gt;</code>, with `result.value` of type <code>[PipelineListResponse](src/models/pipeline-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCrmSyncPutPipelineSyncConfig(request: CrmSync.PutCrmSyncPutPipelineSyncConfigRequest, options?: RequestOptions): ApiPromise&lt;undefined, CrmSync.PutCrmSyncPutPipelineSyncConfigError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.crmSync.putCrmSyncPutPipelineSyncConfig({ pipelineId: 1, body: { syncEnabled: true } });
} catch (err) {
  // TODO: Handle 'err' of type CrmSync.PutCrmSyncPutPipelineSyncConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmSync
  .putCrmSyncPutPipelineSyncConfig({ pipelineId: 1, body: { syncEnabled: true } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineId</code> | <code>number</code> | - |
| <code>body</code> | <code>[UpsertPipelineSyncRequest](src/models/upsert-pipeline-sync-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmSync.putCrmSyncPutPipelineSyncConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CrmSync.PutCrmSyncPutPipelineSyncConfigError](src/resources/crm-sync.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmSync.putCrmSyncPutPipelineSyncConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CrmSync.PutCrmSyncPutPipelineSyncConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CrmSyncSettings

> Source: [CrmSyncSettings](src/resources/crm-sync-settings.ts)

<details>
<summary><code>getCrmSyncSettingsGet(options?: RequestOptions): ApiPromise&lt;SettingsResponse, CrmSyncSettings.GetCrmSyncSettingsGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmSyncSettings.getCrmSyncSettingsGet();
  // TODO: Handle 'response' of type SettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmSyncSettings.GetCrmSyncSettingsGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmSyncSettings.getCrmSyncSettingsGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmSyncSettings.getCrmSyncSettingsGet()`

- **OnSuccess**: <code>[SettingsResponse](src/models/settings-response.ts)</code>
- **OnError**: throws <code>[CrmSyncSettings.GetCrmSyncSettingsGetError](src/resources/crm-sync-settings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmSyncSettings.getCrmSyncSettingsGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingsResponse, CrmSyncSettings.GetCrmSyncSettingsGetError&gt;</code>, with `result.value` of type <code>[SettingsResponse](src/models/settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCrmSyncSettingsUpdate(request: CrmSyncSettings.PutCrmSyncSettingsUpdateRequest, options?: RequestOptions): ApiPromise&lt;SettingsResponse, CrmSyncSettings.PutCrmSyncSettingsUpdateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crmSyncSettings.putCrmSyncSettingsUpdate({
    body: { syncEvery: SyncEvery.Never },
  });
  // TODO: Handle 'response' of type SettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type CrmSyncSettings.PutCrmSyncSettingsUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crmSyncSettings
  .putCrmSyncSettingsUpdate({ body: { syncEvery: SyncEvery.Never } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[UpdateSettingsRequest](src/models/update-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crmSyncSettings.putCrmSyncSettingsUpdate(request)`

- **OnSuccess**: <code>[SettingsResponse](src/models/settings-response.ts)</code>
- **OnError**: throws <code>[CrmSyncSettings.PutCrmSyncSettingsUpdateError](src/resources/crm-sync-settings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crmSyncSettings.putCrmSyncSettingsUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettingsResponse, CrmSyncSettings.PutCrmSyncSettingsUpdateError&gt;</code>, with `result.value` of type <code>[SettingsResponse](src/models/settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomObjects

> Source: [CustomObjects](src/resources/custom-objects.ts)

<details>
<summary><code>createAChildSchema(request: CustomObjects.CreateAChildSchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasChildResponse, CustomObjects.CreateAChildSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.createAChildSchema({ id: "some example string" });
  // TODO: Handle 'response' of type CustomObjectsSchemasChildResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.CreateAChildSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects.createAChildSchema({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasChildResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Id of the parent schema the new child schema will extend |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.createAChildSchema(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasChildResponse](src/models/custom-objects-schemas-child-response.ts)</code>
- **OnError**: throws <code>[CustomObjects.CreateAChildSchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.createAChildSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasChildResponse, CustomObjects.CreateAChildSchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasChildResponse](src/models/custom-objects-schemas-child-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAPublicSchema(request?: CustomObjects.CreateAPublicSchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasPublicResponse, CustomObjects.CreateAPublicSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.createAPublicSchema({
    body: {
      schema: {
        slug: "event-tickets",
        appId: "cxapp-studio-app-id",
        labels: { singular: "Event Ticket", plural: "Event Tickets" },
        description: "Event Tickets",
        fields: [{ id: "name", labels: { singular: "Name", plural: "Names" }, type: "textarea" }],
        relationships: [
          {
            id: "primary-contact",
            labels: { singular: "Primary Contact", plural: "Primary Contacts" },
            description: "Primary contact that owns a ticket",
            namespace: "contacts",
          },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type CustomObjectsSchemasPublicResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.CreateAPublicSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .createAPublicSchema({
    body: {
      schema: {
        slug: "event-tickets",
        appId: "cxapp-studio-app-id",
        labels: { singular: "Event Ticket", plural: "Event Tickets" },
        description: "Event Tickets",
        fields: [{ id: "name", labels: { singular: "Name", plural: "Names" }, type: "textarea" }],
        relationships: [
          {
            id: "primary-contact",
            labels: { singular: "Primary Contact", plural: "Primary Contacts" },
            description: "Primary contact that owns a ticket",
            namespace: "contacts",
          },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasPublicResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomObjectsSchemasPublicRequest](src/models/custom-objects-schemas-public-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.createAPublicSchema(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasPublicResponse](src/models/custom-objects-schemas-public-response.ts)</code>
- **OnError**: throws <code>[CustomObjects.CreateAPublicSchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.createAPublicSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasPublicResponse, CustomObjects.CreateAPublicSchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasPublicResponse](src/models/custom-objects-schemas-public-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createASchema(request?: CustomObjects.CreateASchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasResponseWithSchema, CustomObjects.CreateASchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.createASchema({
    body: {
      schema: {
        slug: "my-object",
        labels: { singular: "My Object", plural: "My Objects" },
        description: "Sample Schema",
        fields: [
          {
            id: "my-number-field",
            labels: { singular: "Number", plural: "Numbers" },
            type: "number",
            scale: 0,
          },
        ],
        relationships: [
          {
            id: "primary-contact",
            labels: { singular: "Primary Contact", plural: "Primary Contacts" },
            description: "Primary contact to this object",
            namespace: "contacts",
            hasMany: false,
          },
        ],
      },
    },
  });
  // TODO: Handle 'response' of type CustomObjectsSchemasResponseWithSchema
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.CreateASchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .createASchema({
    body: {
      schema: {
        slug: "my-object",
        labels: { singular: "My Object", plural: "My Objects" },
        description: "Sample Schema",
        fields: [
          {
            id: "my-number-field",
            labels: { singular: "Number", plural: "Numbers" },
            type: "number",
            scale: 0,
          },
        ],
        relationships: [
          {
            id: "primary-contact",
            labels: { singular: "Primary Contact", plural: "Primary Contacts" },
            description: "Primary contact to this object",
            namespace: "contacts",
            hasMany: false,
          },
        ],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasResponseWithSchema
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomObjectsSchemasRequest](src/models/custom-objects-schemas-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.createASchema(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasResponseWithSchema](src/models/custom-objects-schemas-response-with-schema.ts)</code>
- **OnError**: throws <code>[CustomObjects.CreateASchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.createASchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasResponseWithSchema, CustomObjects.CreateASchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasResponseWithSchema](src/models/custom-objects-schemas-response-with-schema.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOrUpdateRecord(request: CustomObjects.CreateOrUpdateRecordRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsRecordsResponseCreateOrUpdateRecord, CustomObjects.CreateOrUpdateRecordError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.createOrUpdateRecord({ schemaId: "some example string" });
  // TODO: Handle 'response' of type CustomObjectsRecordsResponseCreateOrUpdateRecord
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.CreateOrUpdateRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .createOrUpdateRecord({ schemaId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsRecordsResponseCreateOrUpdateRecord
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | ID of schema |
| <code>body?</code> | <code>[CustomObjectsRecordsRequest](src/models/custom-objects-records-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.createOrUpdateRecord(request)`

- **OnSuccess**: <code>[CustomObjectsRecordsResponseCreateOrUpdateRecord](src/models/custom-objects-records-response-create-or-update-record.ts)</code>
- **OnError**: throws <code>[CustomObjects.CreateOrUpdateRecordError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.createOrUpdateRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsRecordsResponseCreateOrUpdateRecord, CustomObjects.CreateOrUpdateRecordError&gt;</code>, with `result.value` of type <code>[CustomObjectsRecordsResponseCreateOrUpdateRecord](src/models/custom-objects-records-response-create-or-update-record.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAField1(request: CustomObjects.DeleteAField1Request, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasFieldsResponseDeleteAField1, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deleting a schema field is an irreversible process.

Assuming a valid `202 Accepted` response is received, any associated field data on associated records will immediately be unavailable to the user. There may be a small delay if record requests are in the midst of processing when the field delete request is issued.

The deleted field id will *not* be immediately recycled for reuse. Users are encouraged to leverage the `?showFields=all` query parameter when programmatically creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will contain a `status: marked_for_deletion` attribute.

The field delete operation is only permitted for admin users.
Field deletion is not permitted on public or child schemas (private schemas only).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.deleteAField1({
    schemaId: "some example string",
    fieldId: "some example string",
  });
  // TODO: Handle 'response' of type CustomObjectsSchemasFieldsResponseDeleteAField1
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .deleteAField1({ schemaId: "some example string", fieldId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasFieldsResponseDeleteAField1
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | Schema ID of the field to be deleted |
| <code>fieldId</code> | <code>string</code> | Field ID of the field to be deleted |
| <code>showFields?</code> | <code>string</code> | Toggle which fields are shown in the response body of a schema (if there hidden due to e.g. recently being deleted). Omit this parameter entirely to hide fields by default.<br>**Default**: "all" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.deleteAField1(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasFieldsResponseDeleteAField1](src/models/unions/custom-objects-schemas-fields-response-delete-afield1.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.customObjects.deleteAField1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasFieldsResponseDeleteAField1, ApiError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasFieldsResponseDeleteAField1](src/models/unions/custom-objects-schemas-fields-response-delete-afield1.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteARecord(request: CustomObjects.DeleteARecordRequest, options?: RequestOptions): ApiPromise&lt;unknown, CustomObjects.DeleteARecordError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.deleteARecord({
    schemaId: "some example string",
    recordId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.DeleteARecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .deleteARecord({ schemaId: "some example string", recordId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | ID of schema |
| <code>recordId</code> | <code>string</code> | ID of record |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.deleteARecord(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[CustomObjects.DeleteARecordError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.deleteARecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, CustomObjects.DeleteARecordError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteARecordByExternalId(request: CustomObjects.DeleteARecordByExternalIdRequest, options?: RequestOptions): ApiPromise&lt;unknown, CustomObjects.DeleteARecordByExternalIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.deleteARecordByExternalId({
    schemaId: "some example string",
    externalId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.DeleteARecordByExternalIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .deleteARecordByExternalId({ schemaId: "some example string", externalId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | ID of schema |
| <code>externalId</code> | <code>string</code> | External ID of record |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.deleteARecordByExternalId(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[CustomObjects.DeleteARecordByExternalIdError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.deleteARecordByExternalId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, CustomObjects.DeleteARecordByExternalIdError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteASchema(request: CustomObjects.DeleteASchemaRequest, options?: RequestOptions): ApiPromise&lt;unknown, CustomObjects.DeleteASchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.deleteASchema({ id: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.DeleteASchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects.deleteASchema({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Id of schema to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.deleteASchema(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[CustomObjects.DeleteASchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.deleteASchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, CustomObjects.DeleteASchemaError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getASingleRecord(request: CustomObjects.GetASingleRecordRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsRecordsResponseGetASingleRecord, CustomObjects.GetASingleRecordError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.getASingleRecord({
    schemaId: "some example string",
    recordId: "some example string",
  });
  // TODO: Handle 'response' of type CustomObjectsRecordsResponseGetASingleRecord
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.GetASingleRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .getASingleRecord({ schemaId: "some example string", recordId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsRecordsResponseGetASingleRecord
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | ID of schema |
| <code>recordId</code> | <code>string</code> | ID of record |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.getASingleRecord(request)`

- **OnSuccess**: <code>[CustomObjectsRecordsResponseGetASingleRecord](src/models/custom-objects-records-response-get-asingle-record.ts)</code>
- **OnError**: throws <code>[CustomObjects.GetASingleRecordError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.getASingleRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsRecordsResponseGetASingleRecord, CustomObjects.GetASingleRecordError&gt;</code>, with `result.value` of type <code>[CustomObjectsRecordsResponseGetASingleRecord](src/models/custom-objects-records-response-get-asingle-record.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllSchemas(request?: CustomObjects.ListAllSchemasRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasResponse, CustomObjects.ListAllSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all schemas available within an account.

Users are encouraged to leverage the `?showFields=all` query parameter when programmatically creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will contain a `status: marked_for_deletion` attribute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.listAllSchemas();
  // TODO: Handle 'response' of type CustomObjectsSchemasResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.ListAllSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects.listAllSchemas().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | The number of schemas to retrieve for each API call. Maximum value is 100.<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Offset index of items to return<br>**Default**: 0 |
| <code>orders?</code> | <code>string[]</code> | Array of sorting criteria to fetch items |
| <code>filters?</code> | <code>string</code> | Filters schemas by different criteria |
| <code>showFields?</code> | <code>string</code> | Toggle which fields are shown in the response body of a schema (if there hidden due to e.g. recently being deleted). Omit this parameter entirely to hide fields by default.<br>**Default**: "all" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.listAllSchemas(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasResponse](src/models/custom-objects-schemas-response.ts)</code>
- **OnError**: throws <code>[CustomObjects.ListAllSchemasError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.listAllSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasResponse, CustomObjects.ListAllSchemasError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasResponse](src/models/custom-objects-schemas-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecordsCreatedFromASchema(request: CustomObjects.ListRecordsCreatedFromASchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsRecordsResponse, CustomObjects.ListRecordsCreatedFromASchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.listRecordsCreatedFromASchema({
    schemaId: "some example string",
  });
  // TODO: Handle 'response' of type CustomObjectsRecordsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.ListRecordsCreatedFromASchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects
  .listRecordsCreatedFromASchema({ schemaId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsRecordsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | ID of schema |
| <code>limit?</code> | <code>number</code> | The number of records to return for each call. Maximum value is 100.<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Offset index of records to return<br>**Default**: 0 |
| <code>filters?</code> | <code>string[]</code> | Use ?filters[relationships.{your-contact-relationship}][eq]={contactId} to filter records to a specific contact. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.listRecordsCreatedFromASchema(request)`

- **OnSuccess**: <code>[CustomObjectsRecordsResponse](src/models/custom-objects-records-response.ts)</code>
- **OnError**: throws <code>[CustomObjects.ListRecordsCreatedFromASchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.listRecordsCreatedFromASchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsRecordsResponse, CustomObjects.ListRecordsCreatedFromASchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsRecordsResponse](src/models/custom-objects-records-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveASchema(request: CustomObjects.RetrieveASchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasResponseWithSchema, CustomObjects.RetrieveASchemaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a specific schema by id.

Users are encouraged to leverage the `?showFields=all` query parameter when programmatically creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will contain a `status: marked_for_deletion` attribute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.retrieveASchema({ id: "some example string" });
  // TODO: Handle 'response' of type CustomObjectsSchemasResponseWithSchema
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.RetrieveASchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects.retrieveASchema({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasResponseWithSchema
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Id of the Schema |
| <code>showFields?</code> | <code>string</code> | Toggle which fields are shown in the response body of a schema (if there hidden due to e.g. recently being deleted). Omit this parameter entirely to hide fields by default.<br>**Default**: "all" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.retrieveASchema(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasResponseWithSchema](src/models/custom-objects-schemas-response-with-schema.ts)</code>
- **OnError**: throws <code>[CustomObjects.RetrieveASchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.retrieveASchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasResponseWithSchema, CustomObjects.RetrieveASchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasResponseWithSchema](src/models/custom-objects-schemas-response-with-schema.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateASchema(request: CustomObjects.UpdateASchemaRequest, options?: RequestOptions): ApiPromise&lt;CustomObjectsSchemasResponseUpdateASchema, CustomObjects.UpdateASchemaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Make an update to a given schema.

To delete a schema field, reference the field delete endpoint: https://developers.activecampaign.com/reference/delete-a-field-1

Users are encouraged to leverage the `?showFields=all` query parameter when programmatically creating new schema fields, to ensure field id uniqueness. Fields that have been deleted will contain a `status: marked_for_deletion` attribute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customObjects.updateASchema({ schemaId: "some example string" });
  // TODO: Handle 'response' of type CustomObjectsSchemasResponseUpdateASchema
} catch (err) {
  // TODO: Handle 'err' of type CustomObjects.UpdateASchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customObjects.updateASchema({ schemaId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomObjectsSchemasResponseUpdateASchema
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemaId</code> | <code>string</code> | Id of Schema being updated |
| <code>showFields?</code> | <code>string</code> | Toggle which fields are shown in the response body of a schema (if there hidden due to e.g. recently being deleted). Omit this parameter entirely to hide fields by default.<br>**Default**: "all" |
| <code>validateOnly?</code> | <code>boolean</code> | When set to `true` the API will validate the schema update without saving changes<br>**Default**: false |
| <code>body?</code> | <code>[CustomObjectsSchemasRequestUpdateASchema](src/models/custom-objects-schemas-request-update-aschema.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customObjects.updateASchema(request)`

- **OnSuccess**: <code>[CustomObjectsSchemasResponseUpdateASchema](src/models/custom-objects-schemas-response-update-aschema.ts)</code>
- **OnError**: throws <code>[CustomObjects.UpdateASchemaError](src/resources/custom-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customObjects.updateASchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomObjectsSchemasResponseUpdateASchema, CustomObjects.UpdateASchemaError&gt;</code>, with `result.value` of type <code>[CustomObjectsSchemasResponseUpdateASchema](src/models/custom-objects-schemas-response-update-aschema.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deals

> Source: [Deals](src/resources/deals.ts)

<details>
<summary><code>bulkCreateACustomDealFieldValue(request?: Deals.BulkCreateACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataBulkCreateResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.bulkCreateACustomDealFieldValue();
  // TODO: Handle 'response' of type DealCustomFieldDataBulkCreateResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.bulkCreateACustomDealFieldValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataBulkCreateResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealCustomFieldDataBulkCreateRequest](src/models/deal-custom-field-data-bulk-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.bulkCreateACustomDealFieldValue(request)`

- **OnSuccess**: <code>[DealCustomFieldDataBulkCreateResponse](src/models/deal-custom-field-data-bulk-create-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.bulkCreateACustomDealFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataBulkCreateResponse, ApiError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataBulkCreateResponse](src/models/deal-custom-field-data-bulk-create-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkUpdateACustomFieldValue(request?: Deals.BulkUpdateACustomFieldValueRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataBulkUpdateResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.bulkUpdateACustomFieldValue();
  // TODO: Handle 'response' of type DealCustomFieldDataBulkUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.bulkUpdateACustomFieldValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataBulkUpdateResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealCustomFieldDataBulkUpdateRequest](src/models/deal-custom-field-data-bulk-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.bulkUpdateACustomFieldValue(request)`

- **OnSuccess**: <code>[DealCustomFieldDataBulkUpdateResponse](src/models/deal-custom-field-data-bulk-update-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.bulkUpdateACustomFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataBulkUpdateResponse, ApiError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataBulkUpdateResponse](src/models/deal-custom-field-data-bulk-update-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkUpdateDealOwners(request?: Deals.BulkUpdateDealOwnersRequest, options?: RequestOptions): ApiPromise&lt;DealsBulkUpdateResponse, Deals.BulkUpdateDealOwnersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.bulkUpdateDealOwners({
    body: { deals: [{ id: "1", ownerId: "1" }, { id: "2", ownerId: "1" }, { id: "3", ownerId: "1" }] },
  });
  // TODO: Handle 'response' of type DealsBulkUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.BulkUpdateDealOwnersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .bulkUpdateDealOwners({
    body: { deals: [{ id: "1", ownerId: "1" }, { id: "2", ownerId: "1" }, { id: "3", ownerId: "1" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealsBulkUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealsBulkUpdateRequest](src/models/deals-bulk-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.bulkUpdateDealOwners(request)`

- **OnSuccess**: <code>[DealsBulkUpdateResponse](src/models/deals-bulk-update-response.ts)</code>
- **OnError**: throws <code>[Deals.BulkUpdateDealOwnersError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.bulkUpdateDealOwners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealsBulkUpdateResponse, Deals.BulkUpdateDealOwnersError&gt;</code>, with `result.value` of type <code>[DealsBulkUpdateResponse](src/models/deals-bulk-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createADealNew(request?: Deals.CreateADealNewRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.CreateADealNewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createADealNew();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateADealNewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.createADealNew().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealsRequest](src/models/deals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createADealNew(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.CreateADealNewError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createADealNew(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.CreateADealNewError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createADealNote(request: Deals.CreateADealNoteRequest, options?: RequestOptions): ApiPromise&lt;DealsNotesResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new note for a deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createADealNote({
    id: "some example string",
    body: { note: { note: "Note for the deal" } },
  });
  // TODO: Handle 'response' of type DealsNotesResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .createADealNote({ id: "some example string", body: { note: { note: "Note for the deal" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealsNotesResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The Deal's id to assign new note to |
| <code>body?</code> | <code>[DealsNotesRequest](src/models/deals-notes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createADealNote(request)`

- **OnSuccess**: <code>[DealsNotesResponse](src/models/deals-notes-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.createADealNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealsNotesResponse, ApiError&gt;</code>, with `result.value` of type <code>[DealsNotesResponse](src/models/deals-notes-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createADealRole(request?: Deals.CreateADealRoleRequest, options?: RequestOptions): ApiPromise&lt;DealRolesResponseCreateADealRole, Deals.CreateADealRoleError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createADealRole();
  // TODO: Handle 'response' of type DealRolesResponseCreateADealRole
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateADealRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.createADealRole().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealRolesResponseCreateADealRole
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealRolesRequest](src/models/deal-roles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createADealRole(request)`

- **OnSuccess**: <code>[DealRolesResponseCreateADealRole](src/models/deal-roles-response-create-adeal-role.ts)</code>
- **OnError**: throws <code>[Deals.CreateADealRoleError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createADealRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealRolesResponseCreateADealRole, Deals.CreateADealRoleError&gt;</code>, with `result.value` of type <code>[DealRolesResponseCreateADealRole](src/models/deal-roles-response-create-adeal-role.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createADealStage(request?: Deals.CreateADealStageRequest, options?: RequestOptions): ApiPromise&lt;DealStagesResponse, Deals.CreateADealStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new stage for a pipeline

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createADealStage({
    body: {
      dealStage: {
        title: "Initial Contact",
        group: "4",
        order: 1,
        dealOrder: "next-action DESC",
        cardRegion1: "title",
        cardRegion2: "next-action",
        cardRegion3: "show-avatar",
        cardRegion4: "contact-fullname-orgname",
        cardRegion5: "value",
        color: "32B0FC",
        width: 360,
      },
    },
  });
  // TODO: Handle 'response' of type DealStagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateADealStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .createADealStage({
    body: {
      dealStage: {
        title: "Initial Contact",
        group: "4",
        order: 1,
        dealOrder: "next-action DESC",
        cardRegion1: "title",
        cardRegion2: "next-action",
        cardRegion3: "show-avatar",
        cardRegion4: "contact-fullname-orgname",
        cardRegion5: "value",
        color: "32B0FC",
        width: 360,
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealStagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reorder?</code> | <code>number</code> | Whether to reorder stages within the pipeline after creating a new deal stage. Can be one of `0` and `1`. If set to `1`, new order values will be assigned to all stages within the same pipeline. If deal stages with the same order exists, the stage with the highest `id` will be assigned with the lowest `order` |
| <code>body?</code> | <code>[DealStagesRequest](src/models/deal-stages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createADealStage(request)`

- **OnSuccess**: <code>[DealStagesResponse](src/models/deal-stages-response.ts)</code>
- **OnError**: throws <code>[Deals.CreateADealStageError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createADealStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealStagesResponse, Deals.CreateADealStageError&gt;</code>, with `result.value` of type <code>[DealStagesResponse](src/models/deal-stages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createADealTaskType(request?: Deals.CreateADealTaskTypeRequest, options?: RequestOptions): ApiPromise&lt;DealTasktypesResponse, Deals.CreateADealTaskTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createADealTaskType();
  // TODO: Handle 'response' of type DealTasktypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateADealTaskTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.createADealTaskType().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasktypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealTasktypesRequest](src/models/deal-tasktypes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createADealTaskType(request)`

- **OnSuccess**: <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: throws <code>[Deals.CreateADealTaskTypeError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createADealTaskType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasktypesResponse, Deals.CreateADealTaskTypeError&gt;</code>, with `result.value` of type <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAPipeline(request?: Deals.CreateAPipelineRequest, options?: RequestOptions): ApiPromise&lt;DealGroupsResponse, Deals.CreateAPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new pipeline

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createAPipeline({
    body: {
      dealGroup: {
        title: "Qualifications",
        currency: "eur",
        allgroups: 1,
        allusers: 0,
        autoassign: 1,
        users: ["3", "4"],
      },
    },
  });
  // TODO: Handle 'response' of type DealGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateAPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .createAPipeline({
    body: {
      dealGroup: {
        title: "Qualifications",
        currency: "eur",
        allgroups: 1,
        allusers: 0,
        autoassign: 1,
        users: ["3", "4"],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealGroupsRequest](src/models/deal-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createAPipeline(request)`

- **OnSuccess**: <code>[DealGroupsResponse](src/models/deal-groups-response.ts)</code>
- **OnError**: throws <code>[Deals.CreateAPipelineError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createAPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealGroupsResponse, Deals.CreateAPipelineError&gt;</code>, with `result.value` of type <code>[DealGroupsResponse](src/models/deal-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomDealFieldMeta(request?: Deals.CreateCustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldMetaResponse, Deals.CreateCustomDealFieldMetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createCustomDealFieldMeta();
  // TODO: Handle 'response' of type DealCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateCustomDealFieldMetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.createCustomDealFieldMeta().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealCustomFieldMetaRequest](src/models/deal-custom-field-meta-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createCustomDealFieldMeta(request)`

- **OnSuccess**: <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Deals.CreateCustomDealFieldMetaError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createCustomDealFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldMetaResponse, Deals.CreateCustomDealFieldMetaError&gt;</code>, with `result.value` of type <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomDealFieldValue(request?: Deals.CreateCustomDealFieldValueRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataResponse, Deals.CreateCustomDealFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createCustomDealFieldValue({
    body: { dealCustomFieldDatum: { dealId: 2, customFieldId: 1, fieldValue: "test title" } },
  });
  // TODO: Handle 'response' of type DealCustomFieldDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateCustomDealFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .createCustomDealFieldValue({
    body: { dealCustomFieldDatum: { dealId: 2, customFieldId: 1, fieldValue: "test title" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealCustomFieldDataRequest](src/models/deal-custom-field-data-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createCustomDealFieldValue(request)`

- **OnSuccess**: <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: throws <code>[Deals.CreateCustomDealFieldValueError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createCustomDealFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataResponse, Deals.CreateCustomDealFieldValueError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTask(request?: Deals.CreateTaskRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.CreateTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.createTask();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.CreateTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.createTask().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DealTasksRequest](src/models/deal-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.createTask(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.CreateTaskError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.createTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.CreateTaskError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteACustomDealFieldData(request: Deals.DeleteACustomDealFieldDataRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataResponseDeleteACustomDealFieldData, Deals.DeleteACustomDealFieldDataError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteACustomDealFieldData({ id: 1 });
  // TODO: Handle 'response' of type DealCustomFieldDataResponseDeleteACustomDealFieldData
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteACustomDealFieldDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteACustomDealFieldData({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataResponseDeleteACustomDealFieldData
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the dealCustomFieldData to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteACustomDealFieldData(request)`

- **OnSuccess**: <code>[DealCustomFieldDataResponseDeleteACustomDealFieldData](src/models/deal-custom-field-data-response-delete-acustom-deal-field-data.ts)</code>
- **OnError**: throws <code>[Deals.DeleteACustomDealFieldDataError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteACustomDealFieldData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataResponseDeleteACustomDealFieldData, Deals.DeleteACustomDealFieldDataError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataResponseDeleteACustomDealFieldData](src/models/deal-custom-field-data-response-delete-acustom-deal-field-data.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteACustomDealFieldMeta(request: Deals.DeleteACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldMetaResponseDeleteACustomDealFieldMeta, Deals.DeleteACustomDealFieldMetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteACustomDealFieldMeta({ id: 1 });
  // TODO: Handle 'response' of type DealCustomFieldMetaResponseDeleteACustomDealFieldMeta
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteACustomDealFieldMetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteACustomDealFieldMeta({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldMetaResponseDeleteACustomDealFieldMeta
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteACustomDealFieldMeta(request)`

- **OnSuccess**: <code>[DealCustomFieldMetaResponseDeleteACustomDealFieldMeta](src/models/deal-custom-field-meta-response-delete-acustom-deal-field-meta.ts)</code>
- **OnError**: throws <code>[Deals.DeleteACustomDealFieldMetaError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteACustomDealFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldMetaResponseDeleteACustomDealFieldMeta, Deals.DeleteACustomDealFieldMetaError&gt;</code>, with `result.value` of type <code>[DealCustomFieldMetaResponseDeleteACustomDealFieldMeta](src/models/deal-custom-field-meta-response-delete-acustom-deal-field-meta.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteADeal(request: Deals.DeleteADealRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.DeleteADealError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteADeal({ id: 1 });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteADealError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteADeal({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The Deal's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteADeal(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.DeleteADealError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteADeal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.DeleteADealError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteADealRole(request: Deals.DeleteADealRoleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Deals.DeleteADealRoleError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteADealRole({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteADealRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteADealRole({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Deal role's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteADealRole(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Deals.DeleteADealRoleError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteADealRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Deals.DeleteADealRoleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteADealStage(request: Deals.DeleteADealStageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing stage

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteADealStage({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteADealStage({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal stage's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteADealStage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.deleteADealStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteADealTaskType(request: Deals.DeleteADealTaskTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Deals.DeleteADealTaskTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deals.deleteADealTaskType({ id: 1 });
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteADealTaskTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteADealTaskType({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal task type's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteADealTaskType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Deals.DeleteADealTaskTypeError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteADealTaskType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Deals.DeleteADealTaskTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAPipeline(request: Deals.DeleteAPipelineRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing pipeline

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteAPipeline({ id: 1 });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteAPipeline({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Pipeline's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteAPipeline(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.deleteAPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTask(request: Deals.DeleteTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Deals.DeleteTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.deleteTask({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Deals.DeleteTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.deleteTask({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The task id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.deleteTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Deals.DeleteTaskError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.deleteTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Deals.DeleteTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTask(request: Deals.GetTaskRequest, options?: RequestOptions): ApiPromise&lt;DealTasksResponseGetTask, Deals.GetTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.getTask({ id: 1 });
  // TODO: Handle 'response' of type DealTasksResponseGetTask
} catch (err) {
  // TODO: Handle 'err' of type Deals.GetTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.getTask({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasksResponseGetTask
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The ID of the task |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.getTask(request)`

- **OnSuccess**: <code>[DealTasksResponseGetTask](src/models/deal-tasks-response-get-task.ts)</code>
- **OnError**: throws <code>[Deals.GetTaskError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.getTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasksResponseGetTask, Deals.GetTaskError&gt;</code>, with `result.value` of type <code>[DealTasksResponseGetTask](src/models/deal-tasks-response-get-task.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCustomFielddataFieldValues(request?: Deals.ListAllCustomFielddataFieldValuesRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataResponseListAllCustomFielddataFieldValues, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllCustomFielddataFieldValues();
  // TODO: Handle 'response' of type DealCustomFieldDataResponseListAllCustomFielddataFieldValues
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllCustomFielddataFieldValues().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataResponseListAllCustomFielddataFieldValues
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersDealId?</code> | <code>string</code> | Filter results by a specific deal (note that Id uses a capital I) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllCustomFielddataFieldValues(request)`

- **OnSuccess**: <code>[DealCustomFieldDataResponseListAllCustomFielddataFieldValues](src/models/deal-custom-field-data-response-list-all-custom-fielddata-field-values.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.listAllCustomFielddataFieldValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataResponseListAllCustomFielddataFieldValues, ApiError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataResponseListAllCustomFielddataFieldValues](src/models/deal-custom-field-data-response-list-all-custom-fielddata-field-values.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDealActivities(request?: Deals.ListAllDealActivitiesRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.ListAllDealActivitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

View a recent activity for Deals. A specific deal's activity can also be viewed using /api/3/deals/[dealID]/dealActivities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllDealActivities();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllDealActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllDealActivities().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>exclude?</code> | <code>string</code> | Include this param to exclude "email", "connection_email", and "LinkData" activity types |
| <code>deal?</code> | <code>string</code> | Filter by deal ID |
| <code>filtersDataType?</code> | <code>string</code> | Enter any dataType (see Response Details) to filter by that type. Examples: "userid" or task" or "note" |
| <code>filtersDataId?</code> | <code>string</code> | Enter any dataId (see Response details) to filter by related object. Example "291" for a note with ID 291 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllDealActivities(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.ListAllDealActivitiesError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllDealActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.ListAllDealActivitiesError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDealRoles(request?: Deals.ListAllDealRolesRequest, options?: RequestOptions): ApiPromise&lt;DealRolesResponse, Deals.ListAllDealRolesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllDealRoles();
  // TODO: Handle 'response' of type DealRolesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllDealRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllDealRoles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealRolesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>search?</code> | <code>string</code> | (optional string used to search for matching titles) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllDealRoles(request)`

- **OnSuccess**: <code>[DealRolesResponse](src/models/deal-roles-response.ts)</code>
- **OnError**: throws <code>[Deals.ListAllDealRolesError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllDealRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealRolesResponse, Deals.ListAllDealRolesError&gt;</code>, with `result.value` of type <code>[DealRolesResponse](src/models/deal-roles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDealStages(request?: Deals.ListAllDealStagesRequest, options?: RequestOptions): ApiPromise&lt;DealStagesResponseListAllDealStages, Deals.ListAllDealStagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing stages

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllDealStages();
  // TODO: Handle 'response' of type DealStagesResponseListAllDealStages
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllDealStagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllDealStages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealStagesResponseListAllDealStages
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersTitle?</code> | <code>string</code> | Filter by deal stages' titles. Any stages whose titles partial-match the filter value are returned |
| <code>filtersDGroupid?</code> | <code>string</code> | Filter by pipeline's id |
| <code>ordersTitle?</code> | <code>string</code> | Order by deal stage's title |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllDealStages(request)`

- **OnSuccess**: <code>[DealStagesResponseListAllDealStages](src/models/deal-stages-response-list-all-deal-stages.ts)</code>
- **OnError**: throws <code>[Deals.ListAllDealStagesError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllDealStages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealStagesResponseListAllDealStages, Deals.ListAllDealStagesError&gt;</code>, with `result.value` of type <code>[DealStagesResponseListAllDealStages](src/models/deal-stages-response-list-all-deal-stages.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDealTaskTypes(options?: RequestOptions): ApiPromise&lt;DealTasktypesResponseListAllDealTaskTypes, Deals.ListAllDealTaskTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing task types

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllDealTaskTypes();
  // TODO: Handle 'response' of type DealTasktypesResponseListAllDealTaskTypes
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllDealTaskTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllDealTaskTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasktypesResponseListAllDealTaskTypes
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllDealTaskTypes()`

- **OnSuccess**: <code>[DealTasktypesResponseListAllDealTaskTypes](src/models/deal-tasktypes-response-list-all-deal-task-types.ts)</code>
- **OnError**: throws <code>[Deals.ListAllDealTaskTypesError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllDealTaskTypes().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasktypesResponseListAllDealTaskTypes, Deals.ListAllDealTaskTypesError&gt;</code>, with `result.value` of type <code>[DealTasktypesResponseListAllDealTaskTypes](src/models/deal-tasktypes-response-list-all-deal-task-types.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDeals(request?: Deals.ListAllDealsRequest, options?: RequestOptions): ApiPromise&lt;DealsResponse, Deals.ListAllDealsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing deals

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllDeals();
  // TODO: Handle 'response' of type DealsResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllDealsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllDeals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersSearch?</code> | <code>string</code> | Search text to use with `search_field` parameter. |
| <code>filtersSearchField?</code> | <code>string</code> | Field to search for. See [available values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values). |
| <code>filtersTitle?</code> | <code>string</code> | Filter by deal's title |
| <code>filtersStage?</code> | <code>number</code> | Filter by deal's stage |
| <code>filtersGroup?</code> | <code>number</code> | Filter by deal's pipeline |
| <code>filtersStatus?</code> | <code>number</code> | Filter by deal's status.  See [available values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values) |
| <code>filtersOwner?</code> | <code>number</code> | Filter by deal's owner |
| <code>filtersNextdateRange?</code> | <code>string</code> | Filter by deal's tasks due dates. See [available values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values) |
| <code>filtersTag?</code> | <code>string</code> | Filter by tag names associated with deal's primary contact. See [available values](https://developers.activecampaign.com/reference/deal#deals-parameters-available-values). |
| <code>filtersTasktype?</code> | <code>string</code> | Filter by deals that have tasks with given type |
| <code>filtersCreatedBefore?</code> | <code>string</code> (date) | Returns deals that are created less than given date |
| <code>filtersCreatedAfter?</code> | <code>string</code> (date) | Returns deals that are created greater than or equal to given date |
| <code>filtersUpdatedBefore?</code> | <code>string</code> (date) | Returns deals that are updated less than given date |
| <code>filtersUpdatedAfter?</code> | <code>string</code> (date) | Returns deals that are updated greater than or equal to given date |
| <code>filtersOrganization?</code> | <code>number</code> | Filter by deal's primary contact's organization's id |
| <code>filtersMinimumValue?</code> | <code>number</code> | In USD with dollar portion. Returns deals whose values are greater than or equal to given value |
| <code>filtersMaximumValue?</code> | <code>number</code> | In USD with dollar portion. Returns deals whose values are less than or equal to given value |
| <code>filtersScoreGreaterThan?</code> | <code>string</code> | In a format of `<score_id>:<score_value>`. Returns deals whose score value is greater than given value |
| <code>filtersScoreLessThan?</code> | <code>string</code> | In a format of `<score_id>:<score_value>`. Returns deals whose score value is less than given value |
| <code>filtersScore?</code> | <code>string</code> | In a format of `<score_id>:<score_value>`. Returns deals whose score value is equal to given value |
| <code>ordersTitle?</code> | <code>string</code> | Order by deal's title.<br>**Default**: "ASC" |
| <code>ordersValue?</code> | <code>string</code> | Order by deal's value.<br>**Default**: "ASC" |
| <code>ordersCdate?</code> | <code>string</code> | Order by deal's created date.<br>**Default**: "ASC" |
| <code>ordersContactName?</code> | <code>string</code> | Order by deal's primary contact's first name.<br>**Default**: "ASC" |
| <code>ordersContactOrgname?</code> | <code>string</code> | Order by deal's primary contact's organization name.<br>**Default**: "ASC" |
| <code>ordersNextAction?</code> | <code>string</code> | Order by deal's next task's due date first. Then append deals with no next task. Lastly append deals with overdue tasks. If dates are the same, order by deal's id.<br>**Default**: "ASC" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllDeals(request)`

- **OnSuccess**: <code>[DealsResponse](src/models/deals-response.ts)</code>
- **OnError**: throws <code>[Deals.ListAllDealsError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllDeals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealsResponse, Deals.ListAllDealsError&gt;</code>, with `result.value` of type <code>[DealsResponse](src/models/deals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllPipelines(request?: Deals.ListAllPipelinesRequest, options?: RequestOptions): ApiPromise&lt;DealGroupsResponseListAllPipelines, Deals.ListAllPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing pipelines

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllPipelines();
  // TODO: Handle 'response' of type DealGroupsResponseListAllPipelines
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllPipelines().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealGroupsResponseListAllPipelines
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersTitle?</code> | <code>string</code> | Filter by pipeline's title. The filter matches any pipeline titles that contain the provided title (i.e. "Contact" matches all of "In Contact", "To Contact", and "Contact Pipeline"). |
| <code>filtersHaveStages?</code> | <code>number</code> | Filter by whether pipelines have deal stages. Can be either `1` or `0`. If `1`, only pipelines with at least one stage will be returned. |
| <code>ordersTitle?</code> | <code>string</code> | Order by Pipeline's title<br>**Default**: "ASC" |
| <code>ordersPopular?</code> | <code>string</code> | Order by number of deals each pipeline has. If pipelines have same number of deals, pipelines' created dates are used to determine the order.<br>**Default**: "ASC" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllPipelines(request)`

- **OnSuccess**: <code>[DealGroupsResponseListAllPipelines](src/models/deal-groups-response-list-all-pipelines.ts)</code>
- **OnError**: throws <code>[Deals.ListAllPipelinesError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealGroupsResponseListAllPipelines, Deals.ListAllPipelinesError&gt;</code>, with `result.value` of type <code>[DealGroupsResponseListAllPipelines](src/models/deal-groups-response-list-all-pipelines.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllTasks(request?: Deals.ListAllTasksRequest, options?: RequestOptions): ApiPromise&lt;DealTasksResponse, Deals.ListAllTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a list of existing tasks

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.listAllTasks();
  // TODO: Handle 'response' of type DealTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.ListAllTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.listAllTasks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersTitle?</code> | <code>string</code> | The title to be assigned to the task |
| <code>filtersReltype?</code> | <code>string</code> | The name of the relating object (see relationships table) |
| <code>filtersRelid?</code> | <code>number</code> | The id of the relational object for this task |
| <code>filtersStatus?</code> | <code>number</code> | Task status means complete or incomplete. 1 is complete and 0 is incomplete. |
| <code>filtersNote?</code> | <code>string</code> | The content describing the task |
| <code>filtersDuedate?</code> | <code>string</code> (date) | Due date of the task |
| <code>filtersDTasktypeid?</code> | <code>number</code> | The type of the task based on the available Task Types in the account |
| <code>filtersUserid?</code> | <code>number</code> | User ID this task belongs to |
| <code>filtersDueAfter?</code> | <code>string</code> | Filter deal tasks that are due after a specific date |
| <code>fitlersDueBefore?</code> | <code>string</code> | Filter deal tasks that are due before a specific date |
| <code>filtersDuedateRange?</code> | <code>string</code> | Filter deal tasks that are due between specific date range (YYYY-MM-DD+YYYY-MM-DD format) or get categorized tasks (upcoming, scheduled, overdue values) |
| <code>filtersAssigneeUserid?</code> | <code>number</code> | The id of the user a task is assigned to |
| <code>filtersOutcomeId?</code> | <code>number</code> | The id of a task outcome that the task belongs to. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.listAllTasks(request)`

- **OnSuccess**: <code>[DealTasksResponse](src/models/deal-tasks-response.ts)</code>
- **OnError**: throws <code>[Deals.ListAllTasksError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.listAllTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasksResponse, Deals.ListAllTasksError&gt;</code>, with `result.value` of type <code>[DealTasksResponse](src/models/deal-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>moveDealTasksToAnotherDealTaskType(request: Deals.MoveDealTasksToAnotherDealTaskTypeRequest, options?: RequestOptions): ApiPromise&lt;DealTasktypesDealTasksResponse, Deals.MoveDealTasksToAnotherDealTaskTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Move tasks to a different task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.moveDealTasksToAnotherDealTaskType({
    id: 1,
    body: { dealTask: { dealTasktype: "2" } },
  });
  // TODO: Handle 'response' of type DealTasktypesDealTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.MoveDealTasksToAnotherDealTaskTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .moveDealTasksToAnotherDealTaskType({ id: 1, body: { dealTask: { dealTasktype: "2" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasktypesDealTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal task type's id |
| <code>body?</code> | <code>[DealTasktypesDealTasksRequest](src/models/deal-tasktypes-deal-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.moveDealTasksToAnotherDealTaskType(request)`

- **OnSuccess**: <code>[DealTasktypesDealTasksResponse](src/models/deal-tasktypes-deal-tasks-response.ts)</code>
- **OnError**: throws <code>[Deals.MoveDealTasksToAnotherDealTaskTypeError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.moveDealTasksToAnotherDealTaskType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasktypesDealTasksResponse, Deals.MoveDealTasksToAnotherDealTaskTypeError&gt;</code>, with `result.value` of type <code>[DealTasktypesDealTasksResponse](src/models/deal-tasktypes-deal-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>moveDealsToAnotherDealStage(request: Deals.MoveDealsToAnotherDealStageRequest, options?: RequestOptions): ApiPromise&lt;DealStagesDealsResponse, Deals.MoveDealsToAnotherDealStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Move all deals in one stage to another stage

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.moveDealsToAnotherDealStage({ id: 1, body: { deal: { stage: "3" } } });
  // TODO: Handle 'response' of type DealStagesDealsResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.MoveDealsToAnotherDealStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .moveDealsToAnotherDealStage({ id: 1, body: { deal: { stage: "3" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealStagesDealsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal stage's id whose deals are to be moved to another deal stage |
| <code>body?</code> | <code>[DealStagesDealsRequest](src/models/deal-stages-deals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.moveDealsToAnotherDealStage(request)`

- **OnSuccess**: <code>[DealStagesDealsResponse](src/models/deal-stages-deals-response.ts)</code>
- **OnError**: throws <code>[Deals.MoveDealsToAnotherDealStageError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.moveDealsToAnotherDealStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealStagesDealsResponse, Deals.MoveDealsToAnotherDealStageError&gt;</code>, with `result.value` of type <code>[DealStagesDealsResponse](src/models/deal-stages-deals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACustomDealFieldMeta(request: Deals.RetrieveACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldMetaResponse, Deals.RetrieveACustomDealFieldMetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveACustomDealFieldMeta({ id: 1 });
  // TODO: Handle 'response' of type DealCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveACustomDealFieldMetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveACustomDealFieldMeta({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveACustomDealFieldMeta(request)`

- **OnSuccess**: <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveACustomDealFieldMetaError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveACustomDealFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldMetaResponse, Deals.RetrieveACustomDealFieldMetaError&gt;</code>, with `result.value` of type <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACustomDealFieldValue(request: Deals.RetrieveACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataResponse, Deals.RetrieveACustomDealFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveACustomDealFieldValue({ id: 1 });
  // TODO: Handle 'response' of type DealCustomFieldDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveACustomDealFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveACustomDealFieldValue({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the dealCustomFieldData to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveACustomDealFieldValue(request)`

- **OnSuccess**: <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveACustomDealFieldValueError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveACustomDealFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataResponse, Deals.RetrieveACustomDealFieldValueError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveADeal(request: Deals.RetrieveADealRequest, options?: RequestOptions): ApiPromise&lt;DealsResponseRetrieveADeal, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveADeal({ id: 1 });
  // TODO: Handle 'response' of type DealsResponseRetrieveADeal
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveADeal({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealsResponseRetrieveADeal
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The Deal's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveADeal(request)`

- **OnSuccess**: <code>[DealsResponseRetrieveADeal](src/models/deals-response-retrieve-adeal.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.retrieveADeal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealsResponseRetrieveADeal, ApiError&gt;</code>, with `result.value` of type <code>[DealsResponseRetrieveADeal](src/models/deals-response-retrieve-adeal.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveADealStage(request: Deals.RetrieveADealStageRequest, options?: RequestOptions): ApiPromise&lt;DealStagesResponseRetrieveADealStage, Deals.RetrieveADealStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing stage

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveADealStage({ id: 1 });
  // TODO: Handle 'response' of type DealStagesResponseRetrieveADealStage
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveADealStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveADealStage({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealStagesResponseRetrieveADealStage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal stage's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveADealStage(request)`

- **OnSuccess**: <code>[DealStagesResponseRetrieveADealStage](src/models/deal-stages-response-retrieve-adeal-stage.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveADealStageError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveADealStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealStagesResponseRetrieveADealStage, Deals.RetrieveADealStageError&gt;</code>, with `result.value` of type <code>[DealStagesResponseRetrieveADealStage](src/models/deal-stages-response-retrieve-adeal-stage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveADealTaskType(request: Deals.RetrieveADealTaskTypeRequest, options?: RequestOptions): ApiPromise&lt;DealTasktypesResponse, Deals.RetrieveADealTaskTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveADealTaskType({ id: 1 });
  // TODO: Handle 'response' of type DealTasktypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveADealTaskTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveADealTaskType({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasktypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal task type's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveADealTaskType(request)`

- **OnSuccess**: <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveADealTaskTypeError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveADealTaskType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasktypesResponse, Deals.RetrieveADealTaskTypeError&gt;</code>, with `result.value` of type <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAPipeline(request: Deals.RetrieveAPipelineRequest, options?: RequestOptions): ApiPromise&lt;DealGroupsResponseRetrieveAPipeline, Deals.RetrieveAPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing pipeline

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveAPipeline({ id: "some example string" });
  // TODO: Handle 'response' of type DealGroupsResponseRetrieveAPipeline
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveAPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveAPipeline({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealGroupsResponseRetrieveAPipeline
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Pipeline's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveAPipeline(request)`

- **OnSuccess**: <code>[DealGroupsResponseRetrieveAPipeline](src/models/deal-groups-response-retrieve-apipeline.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveAPipelineError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveAPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealGroupsResponseRetrieveAPipeline, Deals.RetrieveAPipelineError&gt;</code>, with `result.value` of type <code>[DealGroupsResponseRetrieveAPipeline](src/models/deal-groups-response-retrieve-apipeline.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAllCustomDealFieldMeta(request?: Deals.RetrieveAllCustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveAllCustomDealFieldMeta();
  // TODO: Handle 'response' of type DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.retrieveAllCustomDealFieldMeta().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | The number of fields returned per request.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveAllCustomDealFieldMeta(request)`

- **OnSuccess**: <code>[DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta](src/models/deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.retrieveAllCustomDealFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta, ApiError&gt;</code>, with `result.value` of type <code>[DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta](src/models/deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveInaccessiblePipelinesByUser(request: Deals.RetrieveInaccessiblePipelinesByUserRequest, options?: RequestOptions): ApiPromise&lt;DealGroupGetInaccessibleDealGroupsResponse, Deals.RetrieveInaccessiblePipelinesByUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve pipelines that given user doesn't have access to

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.retrieveInaccessiblePipelinesByUser({ dealIds: [1], userId: 1 });
  // TODO: Handle 'response' of type DealGroupGetInaccessibleDealGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.RetrieveInaccessiblePipelinesByUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .retrieveInaccessiblePipelinesByUser({ dealIds: [1], userId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealGroupGetInaccessibleDealGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dealIds</code> | <code>number[]</code> | Deal Ids |
| <code>userId</code> | <code>number</code> | User's Id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.retrieveInaccessiblePipelinesByUser(request)`

- **OnSuccess**: <code>[DealGroupGetInaccessibleDealGroupsResponse](src/models/deal-group-get-inaccessible-deal-groups-response.ts)</code>
- **OnError**: throws <code>[Deals.RetrieveInaccessiblePipelinesByUserError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.retrieveInaccessiblePipelinesByUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealGroupGetInaccessibleDealGroupsResponse, Deals.RetrieveInaccessiblePipelinesByUserError&gt;</code>, with `result.value` of type <code>[DealGroupGetInaccessibleDealGroupsResponse](src/models/deal-group-get-inaccessible-deal-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACustomDealFieldMeta(request: Deals.UpdateACustomDealFieldMetaRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldMetaResponse, Deals.UpdateACustomDealFieldMetaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateACustomDealFieldMeta({ id: 1 });
  // TODO: Handle 'response' of type DealCustomFieldMetaResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateACustomDealFieldMetaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.updateACustomDealFieldMeta({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldMetaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the custom field to update |
| <code>body?</code> | <code>[DealCustomFieldMetaRequestUpdateACustomDealFieldMeta](src/models/deal-custom-field-meta-request-update-acustom-deal-field-meta.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateACustomDealFieldMeta(request)`

- **OnSuccess**: <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: throws <code>[Deals.UpdateACustomDealFieldMetaError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateACustomDealFieldMeta(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldMetaResponse, Deals.UpdateACustomDealFieldMetaError&gt;</code>, with `result.value` of type <code>[DealCustomFieldMetaResponse](src/models/deal-custom-field-meta-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACustomDealFieldValue(request: Deals.UpdateACustomDealFieldValueRequest, options?: RequestOptions): ApiPromise&lt;DealCustomFieldDataResponse, Deals.UpdateACustomDealFieldValueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateACustomDealFieldValue({
    id: 1,
    body: { dealCustomFieldDatum: { fieldValue: "New title" } },
  });
  // TODO: Handle 'response' of type DealCustomFieldDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateACustomDealFieldValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .updateACustomDealFieldValue({ id: 1, body: { dealCustomFieldDatum: { fieldValue: "New title" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealCustomFieldDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the custom fields value to update |
| <code>body?</code> | <code>[DealCustomFieldDataRequestUpdateACustomDealFieldValue](src/models/deal-custom-field-data-request-update-acustom-deal-field-value.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateACustomDealFieldValue(request)`

- **OnSuccess**: <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: throws <code>[Deals.UpdateACustomDealFieldValueError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateACustomDealFieldValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealCustomFieldDataResponse, Deals.UpdateACustomDealFieldValueError&gt;</code>, with `result.value` of type <code>[DealCustomFieldDataResponse](src/models/deal-custom-field-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateADealNew(request: Deals.UpdateADealNewRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.UpdateADealNewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateADealNew({ id: 1 });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateADealNewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.updateADealNew({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The Deal's id |
| <code>body?</code> | <code>[DealsRequestUpdateADealNew](src/models/deals-request-update-adeal-new.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateADealNew(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.UpdateADealNewError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateADealNew(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.UpdateADealNewError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateADealNote(request: Deals.UpdateADealNoteRequest, options?: RequestOptions): ApiPromise&lt;DealsNotesResponseUpdateADealNote, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing note for a deal

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateADealNote({
    id: "some example string",
    noteId: "some example string",
    body: { note: { note: "Update with more info" } },
  });
  // TODO: Handle 'response' of type DealsNotesResponseUpdateADealNote
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .updateADealNote({
    id: "some example string",
    noteId: "some example string",
    body: { note: { note: "Update with more info" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealsNotesResponseUpdateADealNote
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Deal's id to assign new note to |
| <code>noteId</code> | <code>string</code> | Deal note's id to update |
| <code>body?</code> | <code>[DealsNotesRequestUpdateADealNote](src/models/deals-notes-request-update-adeal-note.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateADealNote(request)`

- **OnSuccess**: <code>[DealsNotesResponseUpdateADealNote](src/models/deals-notes-response-update-adeal-note.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deals.updateADealNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealsNotesResponseUpdateADealNote, ApiError&gt;</code>, with `result.value` of type <code>[DealsNotesResponseUpdateADealNote](src/models/deals-notes-response-update-adeal-note.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateADealStage(request: Deals.UpdateADealStageRequest, options?: RequestOptions): ApiPromise&lt;DealStagesResponse, Deals.UpdateADealStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing stage

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateADealStage({
    id: 1,
    body: {
      dealStage: {
        title: "Qualifications - Low",
        group: "4",
        order: 1,
        dealOrder: "title ASC",
        cardRegion1: "contact-orgname",
        cardRegion2: "next-action",
        cardRegion3: "hide-avatar",
        cardRegion4: "contact-fullname-orgname",
        cardRegion5: "value",
        color: "696969",
        width: 270,
      },
    },
  });
  // TODO: Handle 'response' of type DealStagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateADealStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .updateADealStage({
    id: 1,
    body: {
      dealStage: {
        title: "Qualifications - Low",
        group: "4",
        order: 1,
        dealOrder: "title ASC",
        cardRegion1: "contact-orgname",
        cardRegion2: "next-action",
        cardRegion3: "hide-avatar",
        cardRegion4: "contact-fullname-orgname",
        cardRegion5: "value",
        color: "696969",
        width: 270,
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealStagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal stage's id |
| <code>reorder?</code> | <code>number</code> | Whether to reorder stages within the pipeline after creating a new deal stage. Can be one of `0` and `1`. If set to `1`, new order values will be assigned to all stages within the same pipeline. If deal stages with the same order exists, the stage with the highest `id` will be assigned with the lowest `order` |
| <code>body?</code> | <code>[DealStagesRequestUpdateADealStage](src/models/deal-stages-request-update-adeal-stage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateADealStage(request)`

- **OnSuccess**: <code>[DealStagesResponse](src/models/deal-stages-response.ts)</code>
- **OnError**: throws <code>[Deals.UpdateADealStageError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateADealStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealStagesResponse, Deals.UpdateADealStageError&gt;</code>, with `result.value` of type <code>[DealStagesResponse](src/models/deal-stages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateADealTaskType(request: Deals.UpdateADealTaskTypeRequest, options?: RequestOptions): ApiPromise&lt;DealTasktypesResponse, Deals.UpdateADealTaskTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateADealTaskType({ id: 1 });
  // TODO: Handle 'response' of type DealTasktypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateADealTaskTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.updateADealTaskType({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealTasktypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Deal task type's id |
| <code>body?</code> | <code>[DealTasktypesRequestUpdateADealTaskType](src/models/deal-tasktypes-request-update-adeal-task-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateADealTaskType(request)`

- **OnSuccess**: <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: throws <code>[Deals.UpdateADealTaskTypeError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateADealTaskType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealTasktypesResponse, Deals.UpdateADealTaskTypeError&gt;</code>, with `result.value` of type <code>[DealTasktypesResponse](src/models/deal-tasktypes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAPipeline(request: Deals.UpdateAPipelineRequest, options?: RequestOptions): ApiPromise&lt;DealGroupsResponseUpdateAPipeline, Deals.UpdateAPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing pipeline

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateAPipeline({
    id: 1,
    body: {
      dealGroup: {
        title: "Qualifications",
        currency: "eur",
        allgroups: 1,
        allusers: 0,
        autoassign: 1,
        users: ["3"],
        groups: [],
      },
    },
  });
  // TODO: Handle 'response' of type DealGroupsResponseUpdateAPipeline
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateAPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals
  .updateAPipeline({
    id: 1,
    body: {
      dealGroup: {
        title: "Qualifications",
        currency: "eur",
        allgroups: 1,
        allusers: 0,
        autoassign: 1,
        users: ["3"],
        groups: [],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DealGroupsResponseUpdateAPipeline
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Pipeline's id |
| <code>body?</code> | <code>[DealGroupsRequestUpdateAPipeline](src/models/deal-groups-request-update-apipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateAPipeline(request)`

- **OnSuccess**: <code>[DealGroupsResponseUpdateAPipeline](src/models/deal-groups-response-update-apipeline.ts)</code>
- **OnError**: throws <code>[Deals.UpdateAPipelineError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateAPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DealGroupsResponseUpdateAPipeline, Deals.UpdateAPipelineError&gt;</code>, with `result.value` of type <code>[DealGroupsResponseUpdateAPipeline](src/models/deal-groups-response-update-apipeline.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTask(request: Deals.UpdateTaskRequest, options?: RequestOptions): ApiPromise&lt;unknown, Deals.UpdateTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deals.updateTask({ id: 1 });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Deals.UpdateTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deals.updateTask({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The ID of the task |
| <code>body?</code> | <code>[DealTasksRequestUpdateTask](src/models/deal-tasks-request-update-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deals.updateTask(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Deals.UpdateTaskError](src/resources/deals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deals.updateTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Deals.UpdateTaskError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ecommerce

> Source: [Ecommerce](src/resources/ecommerce.ts)

<details>
<summary><code>createCustomer(request?: Ecommerce.CreateCustomerRequest, options?: RequestOptions): ApiPromise&lt;EcomCustomersResponse, Ecommerce.CreateCustomerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new e-commerce customer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.createCustomer({
    body: {
      ecomCustomer: {
        connectionid: "1",
        externalid: "56789",
        email: "alice@example.com",
        acceptsMarketing: "1",
      },
    },
  });
  // TODO: Handle 'response' of type EcomCustomersResponse
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.CreateCustomerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce
  .createCustomer({
    body: {
      ecomCustomer: {
        connectionid: "1",
        externalid: "56789",
        email: "alice@example.com",
        acceptsMarketing: "1",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomCustomersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EcomCustomersRequest](src/models/ecom-customers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.createCustomer(request)`

- **OnSuccess**: <code>[EcomCustomersResponse](src/models/ecom-customers-response.ts)</code>
- **OnError**: throws <code>[Ecommerce.CreateCustomerError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.createCustomer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomCustomersResponse, Ecommerce.CreateCustomerError&gt;</code>, with `result.value` of type <code>[EcomCustomersResponse](src/models/ecom-customers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOrder(request?: Ecommerce.CreateOrderRequest, options?: RequestOptions): ApiPromise&lt;EcomOrdersResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new e-commerce order resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.createOrder();
  // TODO: Handle 'response' of type EcomOrdersResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.createOrder().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrdersResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EcomOrdersRequest](src/models/ecom-orders-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.createOrder(request)`

- **OnSuccess**: <code>[EcomOrdersResponse](src/models/ecom-orders-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.createOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrdersResponse, ApiError&gt;</code>, with `result.value` of type <code>[EcomOrdersResponse](src/models/ecom-orders-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomer(request: Ecommerce.DeleteCustomerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ecommerce.DeleteCustomerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing e-commerce customer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.deleteCustomer({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.DeleteCustomerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.deleteCustomer({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the customer to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.deleteCustomer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ecommerce.DeleteCustomerError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.deleteCustomer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ecommerce.DeleteCustomerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOrder(request: Ecommerce.DeleteOrderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing e-commerce order resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.deleteOrder({ ecomOrderId: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.deleteOrder({ ecomOrderId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ecomOrderId</code> | <code>number</code> | The id of the order to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.deleteOrder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.deleteOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomer(request: Ecommerce.GetCustomerRequest, options?: RequestOptions): ApiPromise&lt;EcomCustomersResponseGetCustomer, Ecommerce.GetCustomerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing e-commerce customer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.getCustomer({ id: "some example string" });
  // TODO: Handle 'response' of type EcomCustomersResponseGetCustomer
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.GetCustomerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.getCustomer({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomCustomersResponseGetCustomer
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the customer to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.getCustomer(request)`

- **OnSuccess**: <code>[EcomCustomersResponseGetCustomer](src/models/ecom-customers-response-get-customer.ts)</code>
- **OnError**: throws <code>[Ecommerce.GetCustomerError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.getCustomer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomCustomersResponseGetCustomer, Ecommerce.GetCustomerError&gt;</code>, with `result.value` of type <code>[EcomCustomersResponseGetCustomer](src/models/ecom-customers-response-get-customer.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrder(request: Ecommerce.GetOrderRequest, options?: RequestOptions): ApiPromise&lt;EcomOrdersResponseGetOrder, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing e-commerce order resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.getOrder({ ecomOrderId: 1 });
  // TODO: Handle 'response' of type EcomOrdersResponseGetOrder
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.getOrder({ ecomOrderId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrdersResponseGetOrder
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ecomOrderId</code> | <code>number</code> | The id of the order to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.getOrder(request)`

- **OnSuccess**: <code>[EcomOrdersResponseGetOrder](src/models/ecom-orders-response-get-order.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.getOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrdersResponseGetOrder, ApiError&gt;</code>, with `result.value` of type <code>[EcomOrdersResponseGetOrder](src/models/ecom-orders-response-get-order.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCustomers(request?: Ecommerce.ListAllCustomersRequest, options?: RequestOptions): ApiPromise&lt;EcomCustomersResponseListAllCustomers, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all e-commerce customer resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.listAllCustomers();
  // TODO: Handle 'response' of type EcomCustomersResponseListAllCustomers
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.listAllCustomers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomCustomersResponseListAllCustomers
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersEmail?</code> | <code>string</code> | Filter by the email address of a customer. |
| <code>filtersExternalid?</code> | <code>string</code> | Filter by the id of the customer in the external service. |
| <code>filtersConnectionid?</code> | <code>string</code> | Filter by the id of the connection object for the service where the customer originates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.listAllCustomers(request)`

- **OnSuccess**: <code>[EcomCustomersResponseListAllCustomers](src/models/ecom-customers-response-list-all-customers.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.listAllCustomers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomCustomersResponseListAllCustomers, ApiError&gt;</code>, with `result.value` of type <code>[EcomCustomersResponseListAllCustomers](src/models/ecom-customers-response-list-all-customers.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllOrders(request?: Ecommerce.ListAllOrdersRequest, options?: RequestOptions): ApiPromise&lt;unknown, Ecommerce.ListAllOrdersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all existing e-commerce order resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.listAllOrders();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.ListAllOrdersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.listAllOrders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersConnectionid?</code> | <code>number</code> | Filter by the connection id. Must be greater than 0. |
| <code>filtersExternalid?</code> | <code>number</code> | Filter by the external id of the order. |
| <code>filtersExternalcheckoutid?</code> | <code>string</code> | Filter by the external checkout id |
| <code>filtersEmail?</code> | <code>string</code> | Filter by the customer email address. |
| <code>filtersState?</code> | <code>number</code> | Filter by the state of the order. 0 = Pending, 1 = Completed, 2 = Abandoned, 3 = Recovered, 4 = Waiting (Customer checked out but payment is not yet completed) |
| <code>filtersCustomerid?</code> | <code>string</code> | Filter by the customer id |
| <code>filtersExternalCreatedDate?</code> | <code>string</code> (date) | Filter by the external created date |
| <code>ordersConnectionid?</code> | <code>number</code> | Order by connection ID. Accepted values are ASC or DESC. |
| <code>ordersExternalid?</code> | <code>number</code> | Order by external ID. Accepted values are ASC or DESC. |
| <code>ordersExternalcheckoutid?</code> | <code>string</code> | Order by external checkout ID. Accepted values are ASC or DESC. |
| <code>ordersEmail?</code> | <code>string</code> | Order by email. Accepted values are ASC or DESC. |
| <code>ordersState?</code> | <code>number</code> | Order by state. Accepted values are ASC or DESC. |
| <code>ordersCustomerid?</code> | <code>string</code> | Order by customer ID. Accepted values are ASC or DESC. |
| <code>ordersExternalCreatedDate?</code> | <code>string</code> (date) | Order by external created date. Accepted values are ASC or DESC. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.listAllOrders(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Ecommerce.ListAllOrdersError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.listAllOrders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Ecommerce.ListAllOrdersError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEcomorderproducts(options?: RequestOptions): ApiPromise&lt;EcomOrderProductsResponse, Ecommerce.ListEcomorderproductsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.listEcomorderproducts();
  // TODO: Handle 'response' of type EcomOrderProductsResponse
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.ListEcomorderproductsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.listEcomorderproducts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrderProductsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.listEcomorderproducts()`

- **OnSuccess**: <code>[EcomOrderProductsResponse](src/models/ecom-order-products-response.ts)</code>
- **OnError**: throws <code>[Ecommerce.ListEcomorderproductsError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.listEcomorderproducts().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrderProductsResponse, Ecommerce.ListEcomorderproductsError&gt;</code>, with `result.value` of type <code>[EcomOrderProductsResponse](src/models/ecom-order-products-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProductsForOrder(request: Ecommerce.ListProductsForOrderRequest, options?: RequestOptions): ApiPromise&lt;EcomOrdersOrderProductsResponse, Ecommerce.ListProductsForOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.listProductsForOrder({ id: "some example string" });
  // TODO: Handle 'response' of type EcomOrdersOrderProductsResponse
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.ListProductsForOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.listProductsForOrder({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrdersOrderProductsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the order whose products you'd like returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.listProductsForOrder(request)`

- **OnSuccess**: <code>[EcomOrdersOrderProductsResponse](src/models/ecom-orders-order-products-response.ts)</code>
- **OnError**: throws <code>[Ecommerce.ListProductsForOrderError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.listProductsForOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrdersOrderProductsResponse, Ecommerce.ListProductsForOrderError&gt;</code>, with `result.value` of type <code>[EcomOrdersOrderProductsResponse](src/models/ecom-orders-order-products-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAnEcomorderproduct(request: Ecommerce.RetrieveAnEcomorderproductRequest, options?: RequestOptions): ApiPromise&lt;EcomOrderProductsResponseRetrieveAnEcomorderproduct, Ecommerce.RetrieveAnEcomorderproductError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.retrieveAnEcomorderproduct({ id: "some example string" });
  // TODO: Handle 'response' of type EcomOrderProductsResponseRetrieveAnEcomorderproduct
} catch (err) {
  // TODO: Handle 'err' of type Ecommerce.RetrieveAnEcomorderproductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.retrieveAnEcomorderproduct({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrderProductsResponseRetrieveAnEcomorderproduct
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the product you'd like returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.retrieveAnEcomorderproduct(request)`

- **OnSuccess**: <code>[EcomOrderProductsResponseRetrieveAnEcomorderproduct](src/models/ecom-order-products-response-retrieve-an-ecomorderproduct.ts)</code>
- **OnError**: throws <code>[Ecommerce.RetrieveAnEcomorderproductError](src/resources/ecommerce.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ecommerce.retrieveAnEcomorderproduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrderProductsResponseRetrieveAnEcomorderproduct, Ecommerce.RetrieveAnEcomorderproductError&gt;</code>, with `result.value` of type <code>[EcomOrderProductsResponseRetrieveAnEcomorderproduct](src/models/ecom-order-products-response-retrieve-an-ecomorderproduct.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomer(request: Ecommerce.UpdateCustomerRequest, options?: RequestOptions): ApiPromise&lt;EcomCustomersResponseUpdateCustomer, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing e-commerce customer resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.updateCustomer({
    id: "some example string",
    body: { ecomCustomer: { externalid: "98765" } },
  });
  // TODO: Handle 'response' of type EcomCustomersResponseUpdateCustomer
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce
  .updateCustomer({ id: "some example string", body: { ecomCustomer: { externalid: "98765" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomCustomersResponseUpdateCustomer
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the customer to update |
| <code>body?</code> | <code>[EcomCustomersRequestUpdateCustomer](src/models/ecom-customers-request-update-customer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.updateCustomer(request)`

- **OnSuccess**: <code>[EcomCustomersResponseUpdateCustomer](src/models/ecom-customers-response-update-customer.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.updateCustomer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomCustomersResponseUpdateCustomer, ApiError&gt;</code>, with `result.value` of type <code>[EcomCustomersResponseUpdateCustomer](src/models/ecom-customers-response-update-customer.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrder(request: Ecommerce.UpdateOrderRequest, options?: RequestOptions): ApiPromise&lt;EcomOrdersResponseUpdateOrder, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing ecommerce order/cart resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ecommerce.updateOrder({ id: "some example string" });
  // TODO: Handle 'response' of type EcomOrdersResponseUpdateOrder
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ecommerce.updateOrder({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EcomOrdersResponseUpdateOrder
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the order to update |
| <code>body?</code> | <code>[EcomOrdersRequestUpdateOrder](src/models/ecom-orders-request-update-order.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ecommerce.updateOrder(request)`

- **OnSuccess**: <code>[EcomOrdersResponseUpdateOrder](src/models/ecom-orders-response-update-order.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ecommerce.updateOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EcomOrdersResponseUpdateOrder, ApiError&gt;</code>, with `result.value` of type <code>[EcomOrdersResponseUpdateOrder](src/models/ecom-orders-response-update-order.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Event

> Source: [Event](src/resources/event.ts)

<details>
<summary><code>trackEvent(request?: Event.TrackEventRequest, options?: RequestOptions): ApiPromise&lt;EventResponse, Event.TrackEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Track an event using event tracking. Event Tracking must be toggled on in your ActiveCampaign account on "Website" -> "Site Tracking" (scroll down to Event tracking) in order for this call to work.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.event.trackEvent();
  // TODO: Handle 'response' of type EventResponse
} catch (err) {
  // TODO: Handle 'err' of type Event.TrackEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.event.trackEvent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EventRequest](src/models/event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.event.trackEvent(request)`

- **OnSuccess**: <code>[EventResponse](src/models/event-response.ts)</code>
- **OnError**: throws <code>[Event.TrackEventError](src/resources/event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.event.trackEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventResponse, Event.TrackEventError&gt;</code>, with `result.value` of type <code>[EventResponse](src/models/event-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventTrackingApi

> Source: [EventTrackingApi](src/resources/event-tracking-api.ts)

<details>
<summary><code>createANewEventNameOnly(request?: EventTrackingApi.CreateANewEventNameOnlyRequest, options?: RequestOptions): ApiPromise&lt;EventTrackingEventsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new event tracking event (name only)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventTrackingApi.createANewEventNameOnly({
    body: { eventTrackingEvent: { name: "my new fab event" } },
  });
  // TODO: Handle 'response' of type EventTrackingEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTrackingApi
  .createANewEventNameOnly({ body: { eventTrackingEvent: { name: "my new fab event" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventTrackingEventsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EventTrackingEventsRequest](src/models/event-tracking-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTrackingApi.createANewEventNameOnly(request)`

- **OnSuccess**: <code>[EventTrackingEventsResponse](src/models/event-tracking-events-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.eventTrackingApi.createANewEventNameOnly(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventTrackingEventsResponse, ApiError&gt;</code>, with `result.value` of type <code>[EventTrackingEventsResponse](src/models/event-tracking-events-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableDisableEventTracking(request?: EventTrackingApi.EnableDisableEventTrackingRequest, options?: RequestOptions): ApiPromise&lt;unknown, EventTrackingApi.EnableDisableEventTrackingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enable or disable event tracking

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventTrackingApi.enableDisableEventTracking({
    body: { eventTracking: { enabled: true } },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type EventTrackingApi.EnableDisableEventTrackingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTrackingApi
  .enableDisableEventTracking({ body: { eventTracking: { enabled: true } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EventTrackingRequest](src/models/event-tracking-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTrackingApi.enableDisableEventTracking(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[EventTrackingApi.EnableDisableEventTrackingError](src/resources/event-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTrackingApi.enableDisableEventTracking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, EventTrackingApi.EnableDisableEventTrackingError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllEventTypes(options?: RequestOptions): ApiPromise&lt;unknown, EventTrackingApi.ListAllEventTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the names of tracked events

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventTrackingApi.listAllEventTypes();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type EventTrackingApi.ListAllEventTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTrackingApi.listAllEventTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTrackingApi.listAllEventTypes()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[EventTrackingApi.ListAllEventTypesError](src/resources/event-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTrackingApi.listAllEventTypes().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, EventTrackingApi.ListAllEventTypesError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeEventNameOnly(request: EventTrackingApi.RemoveEventNameOnlyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, EventTrackingApi.RemoveEventNameOnlyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove an existing event tracking event (name only)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventTrackingApi.removeEventNameOnly({ eventName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type EventTrackingApi.RemoveEventNameOnlyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTrackingApi
  .removeEventNameOnly({ eventName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventName</code> | <code>string</code> | Name of event to delete. Spaces in names are allowed, but must be encoded (for example, "my%20event"). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTrackingApi.removeEventNameOnly(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[EventTrackingApi.RemoveEventNameOnlyError](src/resources/event-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventTrackingApi.removeEventNameOnly(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, EventTrackingApi.RemoveEventNameOnlyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveEventTrackingStatus(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get event tracking status (enabled or disabled)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventTrackingApi.retrieveEventTrackingStatus();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventTrackingApi.retrieveEventTrackingStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventTrackingApi.retrieveEventTrackingStatus()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.eventTrackingApi.retrieveEventTrackingStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Failures

> Source: [Failures](src/resources/failures.ts)

<details>
<summary><code>getBroadcastFailures(request: Failures.GetBroadcastFailuresRequest, options?: RequestOptions): ApiPromise&lt;FailureDetailsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns grouping and counts of failures for the broadcast

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.failures.getBroadcastFailures({ broadcastId: 1 });
  // TODO: Handle 'response' of type FailureDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.failures.getBroadcastFailures({ broadcastId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FailureDetailsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>broadcastId</code> | <code>number</code> | Broadcast ID |
| <code>startDate?</code> | <code>string</code> (date) | Start date (YYYY-MM-DD) |
| <code>endDate?</code> | <code>string</code> (date) | End date (YYYY-MM-DD) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.failures.getBroadcastFailures(request)`

- **OnSuccess**: <code>[FailureDetailsResponse](src/models/failure-details-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.failures.getBroadcastFailures(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FailureDetailsResponse, ApiError&gt;</code>, with `result.value` of type <code>[FailureDetailsResponse](src/models/failure-details-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Fields

> Source: [Fields](src/resources/fields.ts)

<details>
<summary><code>createAContactCustomField(request?: Fields.CreateAContactCustomFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldsResponse, Fields.CreateAContactCustomFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.createAContactCustomField();
  // TODO: Handle 'response' of type FieldsResponse
} catch (err) {
  // TODO: Handle 'err' of type Fields.CreateAContactCustomFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.createAContactCustomField().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FieldsRequest](src/models/fields-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.createAContactCustomField(request)`

- **OnSuccess**: <code>[FieldsResponse](src/models/fields-response.ts)</code>
- **OnError**: throws <code>[Fields.CreateAContactCustomFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.createAContactCustomField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldsResponse, Fields.CreateAContactCustomFieldError&gt;</code>, with `result.value` of type <code>[FieldsResponse](src/models/fields-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createACustomFieldRelationshipToLists(request?: Fields.CreateACustomFieldRelationshipToListsRequest, options?: RequestOptions): ApiPromise&lt;FieldRelsResponse, Fields.CreateACustomFieldRelationshipToListsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.createACustomFieldRelationshipToLists({
    body: { fieldRel: { field: 8, relid: 2 } },
  });
  // TODO: Handle 'response' of type FieldRelsResponse
} catch (err) {
  // TODO: Handle 'err' of type Fields.CreateACustomFieldRelationshipToListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields
  .createACustomFieldRelationshipToLists({ body: { fieldRel: { field: 8, relid: 2 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldRelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FieldRelsRequest](src/models/field-rels-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.createACustomFieldRelationshipToLists(request)`

- **OnSuccess**: <code>[FieldRelsResponse](src/models/field-rels-response.ts)</code>
- **OnError**: throws <code>[Fields.CreateACustomFieldRelationshipToListsError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.createACustomFieldRelationshipToLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldRelsResponse, Fields.CreateACustomFieldRelationshipToListsError&gt;</code>, with `result.value` of type <code>[FieldRelsResponse](src/models/field-rels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomFieldOptions(request?: Fields.CreateCustomFieldOptionsRequest, options?: RequestOptions): ApiPromise&lt;FieldOptionBulkResponse, Fields.CreateCustomFieldOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.createCustomFieldOptions();
  // TODO: Handle 'response' of type FieldOptionBulkResponse
} catch (err) {
  // TODO: Handle 'err' of type Fields.CreateCustomFieldOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.createCustomFieldOptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldOptionBulkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FieldOptionBulkRequest](src/models/field-option-bulk-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.createCustomFieldOptions(request)`

- **OnSuccess**: <code>[FieldOptionBulkResponse](src/models/field-option-bulk-response.ts)</code>
- **OnError**: throws <code>[Fields.CreateCustomFieldOptionsError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.createCustomFieldOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldOptionBulkResponse, Fields.CreateCustomFieldOptionsError&gt;</code>, with `result.value` of type <code>[FieldOptionBulkResponse](src/models/field-option-bulk-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFieldvalue(request?: Fields.CreateFieldvalueRequest, options?: RequestOptions): ApiPromise&lt;FieldValuesResponse, Fields.CreateFieldvalueError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.createFieldvalue({
    body: { fieldValue: { contact: "2", field: "3", value: "Blue" }, useDefaults: true },
  });
  // TODO: Handle 'response' of type FieldValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Fields.CreateFieldvalueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields
  .createFieldvalue({ body: { fieldValue: { contact: "2", field: "3", value: "Blue" }, useDefaults: true } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FieldValuesRequest](src/models/field-values-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.createFieldvalue(request)`

- **OnSuccess**: <code>[FieldValuesResponse](src/models/field-values-response.ts)</code>
- **OnError**: throws <code>[Fields.CreateFieldvalueError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.createFieldvalue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldValuesResponse, Fields.CreateFieldvalueError&gt;</code>, with `result.value` of type <code>[FieldValuesResponse](src/models/field-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteACustomFieldRelationshipToLists(request: Fields.DeleteACustomFieldRelationshipToListsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Fields.DeleteACustomFieldRelationshipToListsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.deleteACustomFieldRelationshipToLists({ fieldRelId: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Fields.DeleteACustomFieldRelationshipToListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.deleteACustomFieldRelationshipToLists({ fieldRelId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fieldRelId</code> | <code>number</code> | Field relationship ID to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.deleteACustomFieldRelationshipToLists(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Fields.DeleteACustomFieldRelationshipToListsError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.deleteACustomFieldRelationshipToLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Fields.DeleteACustomFieldRelationshipToListsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAField(request: Fields.DeleteAFieldRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Fields.DeleteAFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.deleteAField({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Fields.DeleteAFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.deleteAField({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field option to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.deleteAField(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Fields.DeleteAFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.deleteAField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Fields.DeleteAFieldError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAFieldvalue1(request: Fields.DeleteAFieldvalue1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Fields.DeleteAFieldvalue1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.deleteAFieldvalue1({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Fields.DeleteAFieldvalue1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.deleteAFieldvalue1({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the fieldValue to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.deleteAFieldvalue1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Fields.DeleteAFieldvalue1Error](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.deleteAFieldvalue1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Fields.DeleteAFieldvalue1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllCustomFieldValues(request?: Fields.ListAllCustomFieldValuesRequest, options?: RequestOptions): ApiPromise&lt;FieldValuesResponseListAllCustomFieldValues, Fields.ListAllCustomFieldValuesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.listAllCustomFieldValues();
  // TODO: Handle 'response' of type FieldValuesResponseListAllCustomFieldValues
} catch (err) {
  // TODO: Handle 'err' of type Fields.ListAllCustomFieldValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.listAllCustomFieldValues().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldValuesResponseListAllCustomFieldValues
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersFieldid?</code> | <code>string</code> | ID of the field the value belongs to. |
| <code>filtersVal?</code> | <code>string</code> | Value of the custom field for a specific contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.listAllCustomFieldValues(request)`

- **OnSuccess**: <code>[FieldValuesResponseListAllCustomFieldValues](src/models/field-values-response-list-all-custom-field-values.ts)</code>
- **OnError**: throws <code>[Fields.ListAllCustomFieldValuesError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.listAllCustomFieldValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldValuesResponseListAllCustomFieldValues, Fields.ListAllCustomFieldValuesError&gt;</code>, with `result.value` of type <code>[FieldValuesResponseListAllCustomFieldValues](src/models/field-values-response-list-all-custom-field-values.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveACustomFieldContact(request: Fields.RetrieveACustomFieldContactRequest, options?: RequestOptions): ApiPromise&lt;FieldsResponseRetrieveACustomFieldContact, Fields.RetrieveACustomFieldContactError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.retrieveACustomFieldContact({ id: 1 });
  // TODO: Handle 'response' of type FieldsResponseRetrieveACustomFieldContact
} catch (err) {
  // TODO: Handle 'err' of type Fields.RetrieveACustomFieldContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.retrieveACustomFieldContact({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldsResponseRetrieveACustomFieldContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.retrieveACustomFieldContact(request)`

- **OnSuccess**: <code>[FieldsResponseRetrieveACustomFieldContact](src/models/fields-response-retrieve-acustom-field-contact.ts)</code>
- **OnError**: throws <code>[Fields.RetrieveACustomFieldContactError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.retrieveACustomFieldContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldsResponseRetrieveACustomFieldContact, Fields.RetrieveACustomFieldContactError&gt;</code>, with `result.value` of type <code>[FieldsResponseRetrieveACustomFieldContact](src/models/fields-response-retrieve-acustom-field-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAFieldvalues(request: Fields.RetrieveAFieldvaluesRequest, options?: RequestOptions): ApiPromise&lt;FieldValuesResponseRetrieveAFieldvalues, Fields.RetrieveAFieldvaluesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.retrieveAFieldvalues({ id: "some example string" });
  // TODO: Handle 'response' of type FieldValuesResponseRetrieveAFieldvalues
} catch (err) {
  // TODO: Handle 'err' of type Fields.RetrieveAFieldvaluesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.retrieveAFieldvalues({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldValuesResponseRetrieveAFieldvalues
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the fieldValue to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.retrieveAFieldvalues(request)`

- **OnSuccess**: <code>[FieldValuesResponseRetrieveAFieldvalues](src/models/field-values-response-retrieve-afieldvalues.ts)</code>
- **OnError**: throws <code>[Fields.RetrieveAFieldvaluesError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.retrieveAFieldvalues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldValuesResponseRetrieveAFieldvalues, Fields.RetrieveAFieldvaluesError&gt;</code>, with `result.value` of type <code>[FieldValuesResponseRetrieveAFieldvalues](src/models/field-values-response-retrieve-afieldvalues.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveFields(request?: Fields.RetrieveFieldsRequest, options?: RequestOptions): ApiPromise&lt;FieldsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.retrieveFields();
  // TODO: Handle 'response' of type FieldsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.retrieveFields().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | The number of fields returned per request.<br>**Default**: 100 |
| <code>filtersPerstag?</code> | <code>string</code> | The custom field's persistant tag to filter by (Ex: CUSTOMER_GROUP) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.retrieveFields(request)`

- **OnSuccess**: <code>[FieldsResponse](src/models/fields-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.fields.retrieveFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldsResponse, ApiError&gt;</code>, with `result.value` of type <code>[FieldsResponse](src/models/fields-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateACustomFieldValueForContact(request: Fields.UpdateACustomFieldValueForContactRequest, options?: RequestOptions): ApiPromise&lt;FieldValuesResponseUpdateACustomFieldValueForContact, Fields.UpdateACustomFieldValueForContactError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.updateACustomFieldValueForContact({
    id: "some example string",
    body: { fieldValue: { contact: "4", field: "24", value: "Blue" }, useDefaults: true },
  });
  // TODO: Handle 'response' of type FieldValuesResponseUpdateACustomFieldValueForContact
} catch (err) {
  // TODO: Handle 'err' of type Fields.UpdateACustomFieldValueForContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields
  .updateACustomFieldValueForContact({
    id: "some example string",
    body: { fieldValue: { contact: "4", field: "24", value: "Blue" }, useDefaults: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldValuesResponseUpdateACustomFieldValueForContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the fieldValue to update |
| <code>body?</code> | <code>[FieldValuesRequestUpdateACustomFieldValueForContact](src/models/field-values-request-update-acustom-field-value-for-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.updateACustomFieldValueForContact(request)`

- **OnSuccess**: <code>[FieldValuesResponseUpdateACustomFieldValueForContact](src/models/field-values-response-update-acustom-field-value-for-contact.ts)</code>
- **OnError**: throws <code>[Fields.UpdateACustomFieldValueForContactError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.updateACustomFieldValueForContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldValuesResponseUpdateACustomFieldValueForContact, Fields.UpdateACustomFieldValueForContactError&gt;</code>, with `result.value` of type <code>[FieldValuesResponseUpdateACustomFieldValueForContact](src/models/field-values-response-update-acustom-field-value-for-contact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAField(request: Fields.UpdateAFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldsResponseUpdateAField, Fields.UpdateAFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.updateAField({ id: 1 });
  // TODO: Handle 'response' of type FieldsResponseUpdateAField
} catch (err) {
  // TODO: Handle 'err' of type Fields.UpdateAFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.updateAField({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldsResponseUpdateAField
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the field to update |
| <code>body?</code> | <code>[FieldsRequestUpdateAField](src/models/fields-request-update-afield.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.updateAField(request)`

- **OnSuccess**: <code>[FieldsResponseUpdateAField](src/models/fields-response-update-afield.ts)</code>
- **OnError**: throws <code>[Fields.UpdateAFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.updateAField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldsResponseUpdateAField, Fields.UpdateAFieldError&gt;</code>, with `result.value` of type <code>[FieldsResponseUpdateAField](src/models/fields-response-update-afield.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Files

> Source: [Files](src/resources/files.ts)

<details>
<summary><code>getFilesQuotaStatus(options?: RequestOptions): ApiPromise&lt;QuotaStatusResponse, Files.GetFilesQuotaStatusError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.files.getFilesQuotaStatus();
  // TODO: Handle 'response' of type QuotaStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Files.GetFilesQuotaStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.files.getFilesQuotaStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type QuotaStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.files.getFilesQuotaStatus()`

- **OnSuccess**: <code>[QuotaStatusResponse](src/models/quota-status-response.ts)</code>
- **OnError**: throws <code>[Files.GetFilesQuotaStatusError](src/resources/files.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.files.getFilesQuotaStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;QuotaStatusResponse, Files.GetFilesQuotaStatusError&gt;</code>, with `result.value` of type <code>[QuotaStatusResponse](src/models/quota-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Flows

> Source: [Flows](src/resources/flows.ts)

<details>
<summary><code>createAFlowExecution(request: Flows.CreateAFlowExecutionRequest, options?: RequestOptions): ApiPromise&lt;FlowExecutionEdit, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Flow Execution of a Flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.createAFlowExecution({
    id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    executeFor: FlowExecutionCreateRequestExecuteForEnum.List,
    contactList: [{}],
  });
  // TODO: Handle 'response' of type FlowExecutionEdit
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .createAFlowExecution({
    id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    executeFor: FlowExecutionCreateRequestExecuteForEnum.List,
    contactList: [{}],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FlowExecutionEdit
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | A Flow Id to create a Flow Execution. |
| <code>executeFor</code> | <code>[FlowExecutionCreateRequestExecuteForEnum](src/models/flow-execution-create-request-execute-for-enum.ts)</code> | * `LIST` - LIST |
| <code>contactList</code> | <code>[PatchedContactEdit](src/models/patched-contact-edit.ts)[]</code> | - |
| <code>hasPriority?</code> | <code>boolean</code> | Specify as True if you want this execution to                 close any other running flows or conversations.<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.createAFlowExecution(request)`

- **OnSuccess**: <code>[FlowExecutionEdit](src/models/flow-execution-edit.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.flows.createAFlowExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FlowExecutionEdit, ApiError&gt;</code>, with `result.value` of type <code>[FlowExecutionEdit](src/models/flow-execution-edit.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFlowExecution(request: Flows.GetFlowExecutionRequest, options?: RequestOptions): ApiPromise&lt;FlowExecutionReadDetail, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Flow Execution by Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.getFlowExecution({ id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1" });
  // TODO: Handle 'response' of type FlowExecutionReadDetail
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .getFlowExecution({ id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FlowExecutionReadDetail
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | A Flow Execution Id to retrive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.getFlowExecution(request)`

- **OnSuccess**: <code>[FlowExecutionReadDetail](src/models/flow-execution-read-detail.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.flows.getFlowExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FlowExecutionReadDetail, ApiError&gt;</code>, with `result.value` of type <code>[FlowExecutionReadDetail](src/models/flow-execution-read-detail.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFlowExecutionContact(request: Flows.GetFlowExecutionContactRequest, options?: RequestOptions): ApiPromise&lt;FlowExecutionContactReadDetail, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Flow Execution Contact by Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.getFlowExecutionContact({ id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1" });
  // TODO: Handle 'response' of type FlowExecutionContactReadDetail
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .getFlowExecutionContact({ id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FlowExecutionContactReadDetail
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | A Flow Execution Contact Id to Retrive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.getFlowExecutionContact(request)`

- **OnSuccess**: <code>[FlowExecutionContactReadDetail](src/models/flow-execution-contact-read-detail.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.flows.getFlowExecutionContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FlowExecutionContactReadDetail, ApiError&gt;</code>, with `result.value` of type <code>[FlowExecutionContactReadDetail](src/models/flow-execution-contact-read-detail.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlowExecution(request?: Flows.ListFlowExecutionRequest, options?: RequestOptions): ApiPromise&lt;PaginatedFlowExecutionListList, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Flow Executions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.listFlowExecution({
    flow: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    search: "erik@hilos.io",
  });
  // TODO: Handle 'response' of type PaginatedFlowExecutionListList
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .listFlowExecution({ flow: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1", search: "erik@hilos.io" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedFlowExecutionListList
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>flow?</code> | <code>string</code> | A Flow Id to filter the Flow Executions and only get those from that Flow. |
| <code>flowVersion?</code> | <code>string</code> | - |
| <code>page?</code> | <code>number</code> | A page number within the paginated result set. |
| <code>search?</code> | <code>string</code> | You can search with the `status`, `created_by__email` fields. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.listFlowExecution(request)`

- **OnSuccess**: <code>[PaginatedFlowExecutionListList](src/models/paginated-flow-execution-list-list.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.flows.listFlowExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedFlowExecutionListList, ApiError&gt;</code>, with `result.value` of type <code>[PaginatedFlowExecutionListList](src/models/paginated-flow-execution-list-list.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlowExecutionContact(request?: Flows.ListFlowExecutionContactRequest, options?: RequestOptions): ApiPromise&lt;PaginatedFlowExecutionContactListSimpleList, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Flow Execution Contacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.flows.listFlowExecutionContact({
    contact: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    flow: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    flowExecution: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    search: "erik@hilos.io",
  });
  // TODO: Handle 'response' of type PaginatedFlowExecutionContactListSimpleList
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.flows
  .listFlowExecutionContact({
    contact: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    flow: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    flowExecution: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    search: "erik@hilos.io",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedFlowExecutionContactListSimpleList
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contact?</code> | <code>string</code> | A Contact Id to filter the Flow Execution Contacts and only get those from that Contact. |
| <code>executionStepsStepId?</code> | <code>string</code> | - |
| <code>flow?</code> | <code>string</code> | A Flow Id to filter the Flow Execution Contacts and only get those from that Flow. |
| <code>flowExecution?</code> | <code>string</code> | A Flow Execution Id to filter the Flow Execution Contacts and only get those from that Flow Execution. |
| <code>flowVersion?</code> | <code>string</code> | - |
| <code>id?</code> | <code>string</code> | - |
| <code>isActive?</code> | <code>boolean</code> | A boolean param to filter between active/in progress Flow Execution Contacs.<br><br> If the parameter is omitted it will respond with Flow Execution Contacts with any `status`. |
| <code>page?</code> | <code>number</code> | A page number within the paginated result set. |
| <code>pageSize?</code> | <code>number</code> | Number of results to return per page. |
| <code>search?</code> | <code>string</code> | You can search with the `contact__phone`, `contact__first_name`, `contact__last_name`, `contact__email` fields. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.flows.listFlowExecutionContact(request)`

- **OnSuccess**: <code>[PaginatedFlowExecutionContactListSimpleList](src/models/paginated-flow-execution-contact-list-simple-list.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.flows.listFlowExecutionContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedFlowExecutionContactListSimpleList, ApiError&gt;</code>, with `result.value` of type <code>[PaginatedFlowExecutionContactListSimpleList](src/models/paginated-flow-execution-contact-list-simple-list.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Forms

> Source: [Forms](src/resources/forms.ts)

<details>
<summary><code>deleteFormsId(request: Forms.DeleteFormsIdRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.forms.deleteFormsId({ id: 1 });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.deleteFormsId({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | form id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.deleteFormsId(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.forms.deleteFormsId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>forms1(options?: RequestOptions): ApiPromise&lt;FormsResponseForms1, Forms.Forms1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.forms.forms1();
  // TODO: Handle 'response' of type FormsResponseForms1
} catch (err) {
  // TODO: Handle 'err' of type Forms.Forms1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.forms1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FormsResponseForms1
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.forms1()`

- **OnSuccess**: <code>[FormsResponseForms1](src/models/forms-response-forms1.ts)</code>
- **OnError**: throws <code>[Forms.Forms1Error](src/resources/forms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.forms.forms1().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FormsResponseForms1, Forms.Forms1Error&gt;</code>, with `result.value` of type <code>[FormsResponseForms1](src/models/forms-response-forms1.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postFormoptin(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.forms.postFormoptin();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.postFormoptin().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.postFormoptin()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.forms.postFormoptin().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postForms(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.forms.postForms();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.postForms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.postForms()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.forms.postForms().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putFormsId(request: Forms.PutFormsIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.forms.putFormsId({ id: 1 });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.putFormsId({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.putFormsId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.forms.putFormsId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveForms(request: Forms.RetrieveFormsRequest, options?: RequestOptions): ApiPromise&lt;FormsResponse, Forms.RetrieveFormsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.forms.retrieveForms({ id: "some example string" });
  // TODO: Handle 'response' of type FormsResponse
} catch (err) {
  // TODO: Handle 'err' of type Forms.RetrieveFormsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forms.retrieveForms({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FormsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the form to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forms.retrieveForms(request)`

- **OnSuccess**: <code>[FormsResponse](src/models/forms-response.ts)</code>
- **OnError**: throws <code>[Forms.RetrieveFormsError](src/resources/forms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.forms.retrieveForms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FormsResponse, Forms.RetrieveFormsError&gt;</code>, with `result.value` of type <code>[FormsResponse](src/models/forms-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groups

> Source: [Groups](src/resources/groups.ts)

<details>
<summary><code>addCustomFieldToFieldGroup(request?: Groups.AddCustomFieldToFieldGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupMembersResponse, Groups.AddCustomFieldToFieldGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.addCustomFieldToFieldGroup();
  // TODO: Handle 'response' of type GroupMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Groups.AddCustomFieldToFieldGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.addCustomFieldToFieldGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupMembersRequest](src/models/group-members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.addCustomFieldToFieldGroup(request)`

- **OnSuccess**: <code>[GroupMembersResponse](src/models/group-members-response.ts)</code>
- **OnError**: throws <code>[Groups.AddCustomFieldToFieldGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.addCustomFieldToFieldGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupMembersResponse, Groups.AddCustomFieldToFieldGroupError&gt;</code>, with `result.value` of type <code>[GroupMembersResponse](src/models/group-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createACustomFieldGroup(request?: Groups.CreateACustomFieldGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupDefinitionsResponse, Groups.CreateACustomFieldGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Custom Field Group

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.createACustomFieldGroup();
  // TODO: Handle 'response' of type GroupDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Groups.CreateACustomFieldGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.createACustomFieldGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupDefinitionLabel?</code> | <code>string</code> | Field Group Name |
| <code>groupDefinitionOrdernum?</code> | <code>number</code> | The order the custom field group will be shown |
| <code>groupDefinitionGroupType?</code> | <code>number</code> | The group type (see note) |
| <code>body?</code> | <code>[GroupDefinitionsRequest](src/models/group-definitions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.createACustomFieldGroup(request)`

- **OnSuccess**: <code>[GroupDefinitionsResponse](src/models/group-definitions-response.ts)</code>
- **OnError**: throws <code>[Groups.CreateACustomFieldGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.createACustomFieldGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupDefinitionsResponse, Groups.CreateACustomFieldGroupError&gt;</code>, with `result.value` of type <code>[GroupDefinitionsResponse](src/models/group-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createANewGroup(request?: Groups.CreateANewGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.createANewGroup();
  // TODO: Handle 'response' of type GroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.createANewGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupsRequest](src/models/groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.createANewGroup(request)`

- **OnSuccess**: <code>[GroupsResponse](src/models/groups-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.groups.createANewGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupsResponse, ApiError&gt;</code>, with `result.value` of type <code>[GroupsResponse](src/models/groups-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAGroup1(request: Groups.DeleteAGroup1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groups.DeleteAGroup1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.deleteAGroup1({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groups.DeleteAGroup1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.deleteAGroup1({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the group to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.deleteAGroup1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groups.DeleteAGroup1Error](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.deleteAGroup1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groups.DeleteAGroup1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomFieldFieldGroup(request: Groups.DeleteCustomFieldFieldGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groups.DeleteCustomFieldFieldGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.deleteCustomFieldFieldGroup({
    groupId: "some example string",
    body: { groupMember: { rel_id: "10", ordernum: null, group_id: "1" } },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groups.DeleteCustomFieldFieldGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .deleteCustomFieldFieldGroup({
    groupId: "some example string",
    body: { groupMember: { rel_id: "10", ordernum: null, group_id: "1" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | Group ID |
| <code>body?</code> | <code>unknown</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.deleteCustomFieldFieldGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groups.DeleteCustomFieldFieldGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.deleteCustomFieldFieldGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groups.DeleteCustomFieldFieldGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllCustomFieldGroups(options?: RequestOptions): ApiPromise&lt;GroupMembersResponseGetAllCustomFieldGroups, Groups.GetAllCustomFieldGroupsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.getAllCustomFieldGroups();
  // TODO: Handle 'response' of type GroupMembersResponseGetAllCustomFieldGroups
} catch (err) {
  // TODO: Handle 'err' of type Groups.GetAllCustomFieldGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.getAllCustomFieldGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupMembersResponseGetAllCustomFieldGroups
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.getAllCustomFieldGroups()`

- **OnSuccess**: <code>[GroupMembersResponseGetAllCustomFieldGroups](src/models/group-members-response-get-all-custom-field-groups.ts)</code>
- **OnError**: throws <code>[Groups.GetAllCustomFieldGroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.getAllCustomFieldGroups().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupMembersResponseGetAllCustomFieldGroups, Groups.GetAllCustomFieldGroupsError&gt;</code>, with `result.value` of type <code>[GroupMembersResponseGetAllCustomFieldGroups](src/models/group-members-response-get-all-custom-field-groups.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomFieldToFieldGroup(request: Groups.GetCustomFieldToFieldGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupMembersResponseGetCustomFieldToFieldGroup, Groups.GetCustomFieldToFieldGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.getCustomFieldToFieldGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type GroupMembersResponseGetCustomFieldToFieldGroup
} catch (err) {
  // TODO: Handle 'err' of type Groups.GetCustomFieldToFieldGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .getCustomFieldToFieldGroup({ groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupMembersResponseGetCustomFieldToFieldGroup
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | Group ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.getCustomFieldToFieldGroup(request)`

- **OnSuccess**: <code>[GroupMembersResponseGetCustomFieldToFieldGroup](src/models/group-members-response-get-custom-field-to-field-group.ts)</code>
- **OnError**: throws <code>[Groups.GetCustomFieldToFieldGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.getCustomFieldToFieldGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupMembersResponseGetCustomFieldToFieldGroup, Groups.GetCustomFieldToFieldGroupError&gt;</code>, with `result.value` of type <code>[GroupMembersResponseGetCustomFieldToFieldGroup](src/models/group-members-response-get-custom-field-to-field-group.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllGroupLimits(options?: RequestOptions): ApiPromise&lt;GroupLimitsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.listAllGroupLimits();
  // TODO: Handle 'response' of type GroupLimitsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.listAllGroupLimits().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupLimitsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.listAllGroupLimits()`

- **OnSuccess**: <code>[GroupLimitsResponse](src/models/group-limits-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.groups.listAllGroupLimits().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupLimitsResponse, ApiError&gt;</code>, with `result.value` of type <code>[GroupLimitsResponse](src/models/group-limits-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllGroups(options?: RequestOptions): ApiPromise&lt;GroupsResponseListAllGroups, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.listAllGroups();
  // TODO: Handle 'response' of type GroupsResponseListAllGroups
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.listAllGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupsResponseListAllGroups
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.listAllGroups()`

- **OnSuccess**: <code>[GroupsResponseListAllGroups](src/models/groups-response-list-all-groups.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.groups.listAllGroups().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupsResponseListAllGroups, ApiError&gt;</code>, with `result.value` of type <code>[GroupsResponseListAllGroups](src/models/groups-response-list-all-groups.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAGroup(request: Groups.RetrieveAGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupsResponseRetrieveAGroup, Groups.RetrieveAGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.retrieveAGroup({ id: "some example string" });
  // TODO: Handle 'response' of type GroupsResponseRetrieveAGroup
} catch (err) {
  // TODO: Handle 'err' of type Groups.RetrieveAGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.retrieveAGroup({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupsResponseRetrieveAGroup
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the group to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.retrieveAGroup(request)`

- **OnSuccess**: <code>[GroupsResponseRetrieveAGroup](src/models/groups-response-retrieve-agroup.ts)</code>
- **OnError**: throws <code>[Groups.RetrieveAGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.retrieveAGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupsResponseRetrieveAGroup, Groups.RetrieveAGroupError&gt;</code>, with `result.value` of type <code>[GroupsResponseRetrieveAGroup](src/models/groups-response-retrieve-agroup.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAGroup(request: Groups.UpdateAGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupsResponse, Groups.UpdateAGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.updateAGroup({ id: 1 });
  // TODO: Handle 'response' of type GroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Groups.UpdateAGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.updateAGroup({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the group to update |
| <code>body?</code> | <code>[GroupsRequestUpdateAGroup](src/models/groups-request-update-agroup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.updateAGroup(request)`

- **OnSuccess**: <code>[GroupsResponse](src/models/groups-response.ts)</code>
- **OnError**: throws <code>[Groups.UpdateAGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.updateAGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupsResponse, Groups.UpdateAGroupError&gt;</code>, with `result.value` of type <code>[GroupsResponse](src/models/groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomFieldFieldGroup(request: Groups.UpdateCustomFieldFieldGroupRequest, options?: RequestOptions): ApiPromise&lt;GroupMembersResponse, Groups.UpdateCustomFieldFieldGroupError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.updateCustomFieldFieldGroup({
    groupId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type GroupMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Groups.UpdateCustomFieldFieldGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .updateCustomFieldFieldGroup({ groupId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | Field group ID (see notes) |
| <code>body?</code> | <code>[GroupMembersRequestUpdateCustomFieldFieldGroup](src/models/group-members-request-update-custom-field-field-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.updateCustomFieldFieldGroup(request)`

- **OnSuccess**: <code>[GroupMembersResponse](src/models/group-members-response.ts)</code>
- **OnError**: throws <code>[Groups.UpdateCustomFieldFieldGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.updateCustomFieldFieldGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupMembersResponse, Groups.UpdateCustomFieldFieldGroupError&gt;</code>, with `result.value` of type <code>[GroupMembersResponse](src/models/group-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InsightCards

> Source: [InsightCards](src/resources/insight-cards.ts)

<details>
<summary><code>getInsightCardsGetListLatest(options?: RequestOptions): ApiPromise&lt;InsightCardResponse[], InsightCards.GetInsightCardsGetListLatestError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightCards.getInsightCardsGetListLatest();
  // TODO: Handle 'response' of type InsightCardResponse[]
} catch (err) {
  // TODO: Handle 'err' of type InsightCards.GetInsightCardsGetListLatestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightCards.getInsightCardsGetListLatest().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsightCardResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightCards.getInsightCardsGetListLatest()`

- **OnSuccess**: <code>[InsightCardResponse](src/models/insight-card-response.ts)[]</code>
- **OnError**: throws <code>[InsightCards.GetInsightCardsGetListLatestError](src/resources/insight-cards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightCards.getInsightCardsGetListLatest().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsightCardResponse[], InsightCards.GetInsightCardsGetListLatestError&gt;</code>, with `result.value` of type <code>[InsightCardResponse](src/models/insight-card-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchInsightCardsUpdateState(request: InsightCards.PatchInsightCardsUpdateStateRequest, options?: RequestOptions): ApiPromise&lt;InsightCardResponse, InsightCards.PatchInsightCardsUpdateStateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insightCards.patchInsightCardsUpdateState({
    id: "some example string",
    body: {
      insight: "some example string",
      metadata: { conversationId: "00000000-0000-0000-0000-000000000000" },
    },
  });
  // TODO: Handle 'response' of type InsightCardResponse
} catch (err) {
  // TODO: Handle 'err' of type InsightCards.PatchInsightCardsUpdateStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightCards
  .patchInsightCardsUpdateState({
    id: "some example string",
    body: {
      insight: "some example string",
      metadata: { conversationId: "00000000-0000-0000-0000-000000000000" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsightCardResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |
| <code>body</code> | <code>[UpdateStateInsightCardRequest](src/models/update-state-insight-card-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightCards.patchInsightCardsUpdateState(request)`

- **OnSuccess**: <code>[InsightCardResponse](src/models/insight-card-response.ts)</code>
- **OnError**: throws <code>[InsightCards.PatchInsightCardsUpdateStateError](src/resources/insight-cards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightCards.patchInsightCardsUpdateState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsightCardResponse, InsightCards.PatchInsightCardsUpdateStateError&gt;</code>, with `result.value` of type <code>[InsightCardResponse](src/models/insight-card-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Lists

> Source: [Lists](src/resources/lists.ts)

<details>
<summary><code>createAListGroupPermission(request?: Lists.CreateAListGroupPermissionRequest, options?: RequestOptions): ApiPromise&lt;ListGroupsResponse, Lists.CreateAListGroupPermissionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.createAListGroupPermission({
    body: { listGroup: { listid: 19, groupid: 1 } },
  });
  // TODO: Handle 'response' of type ListGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.CreateAListGroupPermissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists
  .createAListGroupPermission({ body: { listGroup: { listid: 19, groupid: 1 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListGroupsRequest](src/models/list-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.createAListGroupPermission(request)`

- **OnSuccess**: <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: throws <code>[Lists.CreateAListGroupPermissionError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.createAListGroupPermission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsResponse, Lists.CreateAListGroupPermissionError&gt;</code>, with `result.value` of type <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createNewList(request?: Lists.CreateNewListRequest, options?: RequestOptions): ApiPromise&lt;ListsResponse, Lists.CreateNewListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.createNewList();
  // TODO: Handle 'response' of type ListsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.CreateNewListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.createNewList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListsRequest](src/models/lists-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.createNewList(request)`

- **OnSuccess**: <code>[ListsResponse](src/models/lists-response.ts)</code>
- **OnError**: throws <code>[Lists.CreateNewListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.createNewList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsResponse, Lists.CreateNewListError&gt;</code>, with `result.value` of type <code>[ListsResponse](src/models/lists-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAList(request: Lists.DeleteAListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Lists.DeleteAListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.deleteAList({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Lists.DeleteAListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.deleteAList({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the list to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.deleteAList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Lists.DeleteAListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.deleteAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Lists.DeleteAListError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exclusionsRetrieveAList(request?: Lists.ExclusionsRetrieveAListRequest, options?: RequestOptions): ApiPromise&lt;ListsExclusionsResponseExclusionsRetrieveAList, Lists.ExclusionsRetrieveAListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.exclusionsRetrieveAList();
  // TODO: Handle 'response' of type ListsExclusionsResponseExclusionsRetrieveAList
} catch (err) {
  // TODO: Handle 'err' of type Lists.ExclusionsRetrieveAListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.exclusionsRetrieveAList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsExclusionsResponseExclusionsRetrieveAList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersMatchPhrase?</code> | <code>string</code> | Filters by the match phrase, for example `filters[matchPhrase]=.com` |
| <code>filtersLists?</code> | <code>number[]</code> | Filters by the list ID, for example `filters[lists][]=1`. You can filter by many list IDs |
| <code>ordersMatchPhrase?</code> | <code>[OrdersMatchPhrase](src/models/orders-match-phrase.ts)</code> | Sort by the matchPhrase |
| <code>ordersLists?</code> | <code>[OrdersLists](src/models/orders-lists.ts)</code> | Sort by lists IDs |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.exclusionsRetrieveAList(request)`

- **OnSuccess**: <code>[ListsExclusionsResponseExclusionsRetrieveAList](src/models/lists-exclusions-response-exclusions-retrieve-alist.ts)</code>
- **OnError**: throws <code>[Lists.ExclusionsRetrieveAListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.exclusionsRetrieveAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsExclusionsResponseExclusionsRetrieveAList, Lists.ExclusionsRetrieveAListError&gt;</code>, with `result.value` of type <code>[ListsExclusionsResponseExclusionsRetrieveAList](src/models/lists-exclusions-response-exclusions-retrieve-alist.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exclusionsRetrieveAnExclusion(request: Lists.ExclusionsRetrieveAnExclusionRequest, options?: RequestOptions): ApiPromise&lt;ListsExclusionsResponse, Lists.ExclusionsRetrieveAnExclusionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.exclusionsRetrieveAnExclusion({ id: "some example string" });
  // TODO: Handle 'response' of type ListsExclusionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.ExclusionsRetrieveAnExclusionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.exclusionsRetrieveAnExclusion({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsExclusionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the exclusion to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.exclusionsRetrieveAnExclusion(request)`

- **OnSuccess**: <code>[ListsExclusionsResponse](src/models/lists-exclusions-response.ts)</code>
- **OnError**: throws <code>[Lists.ExclusionsRetrieveAnExclusionError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.exclusionsRetrieveAnExclusion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsExclusionsResponse, Lists.ExclusionsRetrieveAnExclusionError&gt;</code>, with `result.value` of type <code>[ListsExclusionsResponse](src/models/lists-exclusions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAList(request: Lists.RetrieveAListRequest, options?: RequestOptions): ApiPromise&lt;ListsResponseRetrieveAList, Lists.RetrieveAListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.retrieveAList({ id: "some example string" });
  // TODO: Handle 'response' of type ListsResponseRetrieveAList
} catch (err) {
  // TODO: Handle 'err' of type Lists.RetrieveAListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.retrieveAList({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsResponseRetrieveAList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the lists to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.retrieveAList(request)`

- **OnSuccess**: <code>[ListsResponseRetrieveAList](src/models/lists-response-retrieve-alist.ts)</code>
- **OnError**: throws <code>[Lists.RetrieveAListError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.retrieveAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsResponseRetrieveAList, Lists.RetrieveAListError&gt;</code>, with `result.value` of type <code>[ListsResponseRetrieveAList](src/models/lists-response-retrieve-alist.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAllLists(request?: Lists.RetrieveAllListsRequest, options?: RequestOptions): ApiPromise&lt;ListsResponseRetrieveAllLists, Lists.RetrieveAllListsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.retrieveAllLists();
  // TODO: Handle 'response' of type ListsResponseRetrieveAllLists
} catch (err) {
  // TODO: Handle 'err' of type Lists.RetrieveAllListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.retrieveAllLists().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsResponseRetrieveAllLists
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersName?</code> | <code>string</code> | Filter by the name of the list |
| <code>limit?</code> | <code>number</code> | Limit the number of returned results |
| <code>filtersNameOperator?</code> | <code>string</code> | Filters lists by list name according to the operator specified. (See supported operators below) |
| <code>ordersName?</code> | <code>string</code> | Orders filtered results by weight, ascending order, or descending order. If weight is used, exact matches are returned first, followed by matches starting with what was filtered by, followed by the rest of the results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.retrieveAllLists(request)`

- **OnSuccess**: <code>[ListsResponseRetrieveAllLists](src/models/lists-response-retrieve-all-lists.ts)</code>
- **OnError**: throws <code>[Lists.RetrieveAllListsError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.retrieveAllLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsResponseRetrieveAllLists, Lists.RetrieveAllListsError&gt;</code>, with `result.value` of type <code>[ListsResponseRetrieveAllLists](src/models/lists-response-retrieve-all-lists.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnExclusion(request: Lists.UpdateAnExclusionRequest, options?: RequestOptions): ApiPromise&lt;ListsExclusionsResponse, Lists.UpdateAnExclusionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lists.updateAnExclusion({ id: 1 });
  // TODO: Handle 'response' of type ListsExclusionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Lists.UpdateAnExclusionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lists.updateAnExclusion({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListsExclusionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The Exclusion's ID |
| <code>body?</code> | <code>[ListsExclusionsRequest](src/models/lists-exclusions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lists.updateAnExclusion(request)`

- **OnSuccess**: <code>[ListsExclusionsResponse](src/models/lists-exclusions-response.ts)</code>
- **OnError**: throws <code>[Lists.UpdateAnExclusionError](src/resources/lists.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lists.updateAnExclusion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListsExclusionsResponse, Lists.UpdateAnExclusionError&gt;</code>, with `result.value` of type <code>[ListsExclusionsResponse](src/models/lists-exclusions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Locales

> Source: [Locales](src/resources/locales.ts)

<details>
<summary><code>getLocalesGetCatalogs(options?: RequestOptions): ApiPromise&lt;LocaleCatalogsResponse, Locales.GetLocalesGetCatalogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the same catalogs ARC uses to validate the language and timezone fields on the child-account PUT endpoint, so dropdowns and write-side validation stay in sync.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.locales.getLocalesGetCatalogs();
  // TODO: Handle 'response' of type LocaleCatalogsResponse
} catch (err) {
  // TODO: Handle 'err' of type Locales.GetLocalesGetCatalogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.locales.getLocalesGetCatalogs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LocaleCatalogsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.locales.getLocalesGetCatalogs()`

- **OnSuccess**: <code>[LocaleCatalogsResponse](src/models/locale-catalogs-response.ts)</code>
- **OnError**: throws <code>[Locales.GetLocalesGetCatalogsError](src/resources/locales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.locales.getLocalesGetCatalogs().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LocaleCatalogsResponse, Locales.GetLocalesGetCatalogsError&gt;</code>, with `result.value` of type <code>[LocaleCatalogsResponse](src/models/locale-catalogs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MatchAll

> Source: [MatchAll](src/resources/match-all.ts)

<details>
<summary><code>createMatchAllRequest(request: MatchAll.CreateMatchAllRequestRequest, options?: RequestOptions): ApiPromise&lt;MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Find all Contact Id's that match the given Segment. The provided segment will be saved with a 24 hour TTL. A new match-all request will be initiated. If results are not ready within 4 seconds, a response that lacks a result-set will be returned. Use the returned segmentId and runId to poll and check back later to see if the result-set is ready.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchAll.createMatchAllRequest({ body: {} });
  // TODO: Handle 'response' of type MatchAllResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchAll.CreateMatchAllRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchAll.createMatchAllRequest({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchAllResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Comma delimited list of fields for which to sort the results. Optionally prepended with a dash sign to indicate descending order. Allowed fields: id, email, phone, first_name, last_name, full_name, cdate, udate, account_name, score, score<score-id>, field<custom-field-id>. The score<score-id> option will sort off of the value of a particular score. The field<custom-field-id> option will sort off of the value of a particular custom field.<br>**Default**: "id" |
| <code>page?</code> | <code>number</code> | Page Number<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | Page Size. Maximum: 10,000<br>**Default**: 20 |
| <code>instant?</code> | <code>[Instant](src/models/instant.ts)</code> | If present, API will return instantly with a runId without waiting for up to 4 seconds for the results to be ready. Useful if you want to kick off a match-all request but don't need the results immediately |
| <code>body</code> | <code>[RootDo](src/models/root-do.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchAll.createMatchAllRequest(request)`

- **OnSuccess**: <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchAll.CreateMatchAllRequestError](src/resources/match-all.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchAll.createMatchAllRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestError&gt;</code>, with `result.value` of type <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMatchAllRequestWithSegmentId(request: MatchAll.CreateMatchAllRequestWithSegmentIdRequest, options?: RequestOptions): ApiPromise&lt;MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestWithSegmentIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A new match-all request will be initiated. If results are not ready within 4 seconds, a response that lacks a result-set will be returned and the response's `is_ready` attribute will be equal to `false`. Use the returned segmentId and runId to poll and check back later to see if the result-set is ready

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchAll.createMatchAllRequestWithSegmentId({
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type MatchAllResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchAll.CreateMatchAllRequestWithSegmentIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchAll
  .createMatchAllRequestWithSegmentId({ segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchAllResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | A segment id |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Comma delimited list of fields for which to sort the results. Optionally prepended with a dash sign to indicate descending order. Allowed fields: id, email, phone, first_name, last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id> option will sort off of the value of a particular score.<br><br>Examples: "email", "-phone", "score2", "last_name,-first_name"<br>**Default**: "id" |
| <code>page?</code> | <code>number</code> | Page Number<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | Page Size. Maximum: 10,000<br>**Default**: 20 |
| <code>instant?</code> | <code>[Instant](src/models/instant.ts)</code> | If present, API will return instantly with a runId without waiting for up to 4 seconds for the results to be ready. Useful if you want to kick off a match-all request but don't need the results immediately |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchAll.createMatchAllRequestWithSegmentId(request)`

- **OnSuccess**: <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchAll.CreateMatchAllRequestWithSegmentIdError](src/resources/match-all.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchAll.createMatchAllRequestWithSegmentId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchAllResponseRootDo, MatchAll.CreateMatchAllRequestWithSegmentIdError&gt;</code>, with `result.value` of type <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>findContactIdByAcPlayload(request: MatchAll.FindContactIdByAcPlayloadRequest, options?: RequestOptions): ApiPromise&lt;MatchAllResponseRootDo, MatchAll.FindContactIdByAcPlayloadError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchAll.findContactIdByAcPlayload({
    segmentId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type MatchAllResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchAll.FindContactIdByAcPlayloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchAll
  .findContactIdByAcPlayload({ segmentId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchAllResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | segmentId |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Comma delimited list of fields for which to sort the results. Optionally prepended with a dash sign to indicate descending order. Allowed fields: id, email, phone, first_name, last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id> option will sort off of the value of a particular score.<br><br>Examples: "email", "-phone", "score2", "last_name,-first_name"<br>**Default**: "id" |
| <code>page?</code> | <code>number</code> | Page Number<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | Page Size. Maximum: 10,000<br>**Default**: 20 |
| <code>instant?</code> | <code>[Instant](src/models/instant.ts)</code> | If present, response will return instantly without waiting for the results to be ready |
| <code>body</code> | <code>[AdditionalCriteriaRootDo](src/models/additional-criteria-root-do.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchAll.findContactIdByAcPlayload(request)`

- **OnSuccess**: <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchAll.FindContactIdByAcPlayloadError](src/resources/match-all.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchAll.findContactIdByAcPlayload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchAllResponseRootDo, MatchAll.FindContactIdByAcPlayloadError&gt;</code>, with `result.value` of type <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResultSetById(request: MatchAll.GetResultSetByIdRequest, options?: RequestOptions): ApiPromise&lt;MatchAllResponseRootDo, MatchAll.GetResultSetByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

If the result-set is not ready yet, the response's `is_ready` attribute will be equal to `false`. The match-all request has errored out if the `is_ready` attribute is false and the `run_id_end` attribute contains a valid timestamp`; when this occurs please try your request again or alert the support team. If either the RunId or the SegmentId have expired or otherwise do not exist, a 404 with error details will be returned.

result-sets are cached and returned in the same `sort` order that's requested. If the `sort` param is not provided it defaults to `id`. You can specify a different `sort` order than the original request, however this will break the result's cache for this `runId` and re-kick-off a new search for results using the same `runId`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchAll.getResultSetById({
    segmentId: "some example string",
    runId: "some example string",
  });
  // TODO: Handle 'response' of type MatchAllResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchAll.GetResultSetByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchAll
  .getResultSetById({ segmentId: "some example string", runId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchAllResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | segmentId |
| <code>runId</code> | <code>string</code> | A run id |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Comma delimited list of fields for which to sort the results. Optionally prepended with a dash sign to indicate descending order. Allowed fields: id, email, phone, first_name, last_name, full_name, cdate, udate, account_name, score, score<score-id>. The score<score-id> option will sort off of the value of a particular score.<br><br>Examples: "email", "-phone", "score2", "last_name,-first_name"<br>**Default**: "id" |
| <code>page?</code> | <code>number</code> | Page Number<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | Page Size. Maximum: 10,000<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchAll.getResultSetById(request)`

- **OnSuccess**: <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchAll.GetResultSetByIdError](src/resources/match-all.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchAll.getResultSetById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchAllResponseRootDo, MatchAll.GetResultSetByIdError&gt;</code>, with `result.value` of type <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResultSetByRunId(request: MatchAll.GetResultSetByRunIdRequest, options?: RequestOptions): ApiPromise&lt;MatchAllResponseRootDo, MatchAll.GetResultSetByRunIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

If the result-set is not ready yet, the response's `is_ready` attribute will be equal to `false`. The match-all request has errored out if the `is_ready` attribute is false and the `run_id_end` attribute contains a valid timestamp`; when this occurs please try your request again or alert the support team. If either the RunId or the SegmentId have expired or otherwise do not exist, a 404 with error details will be returned.

Sorting is not supported for this endpoint. This endpoint can be used to pull results from a Match All or a Match Some request. The original sort value will be preserved and there is no risk kicking off a new request

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchAll.getResultSetByRunId({
    segmentId: "some example string",
    runId: "some example string",
  });
  // TODO: Handle 'response' of type MatchAllResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchAll.GetResultSetByRunIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchAll
  .getResultSetByRunId({ segmentId: "some example string", runId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchAllResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | segmentId |
| <code>runId</code> | <code>string</code> | A run id |
| <code>page?</code> | <code>number</code> | Page Number<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | Page Size. Maximum: 10,000<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchAll.getResultSetByRunId(request)`

- **OnSuccess**: <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchAll.GetResultSetByRunIdError](src/resources/match-all.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchAll.getResultSetByRunId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchAllResponseRootDo, MatchAll.GetResultSetByRunIdError&gt;</code>, with `result.value` of type <code>[MatchAllResponseRootDo](src/models/match-all-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MatchOne

> Source: [MatchOne](src/resources/match-one.ts)

<details>
<summary><code>createMatchOneRequest(request: MatchOne.CreateMatchOneRequestRequest, options?: RequestOptions): ApiPromise&lt;MatchResponseRootDo, MatchOne.CreateMatchOneRequestError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchOne.createMatchOneRequest({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195",
    contactId: "1524",
  });
  // TODO: Handle 'response' of type MatchResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchOne.CreateMatchOneRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchOne
  .createMatchOneRequest({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195", contactId: "1524" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |
| <code>contactId</code> | <code>string</code> | ContactId |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchOne.createMatchOneRequest(request)`

- **OnSuccess**: <code>[MatchResponseRootDo](src/models/match-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchOne.CreateMatchOneRequestError](src/resources/match-one.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchOne.createMatchOneRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchResponseRootDo, MatchOne.CreateMatchOneRequestError&gt;</code>, with `result.value` of type <code>[MatchResponseRootDo](src/models/match-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>segmentMatchCheckByExternalId(request: MatchOne.SegmentMatchCheckByExternalIdRequest, options?: RequestOptions): ApiPromise&lt;MatchResponseRootDo, MatchOne.SegmentMatchCheckByExternalIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.matchOne.segmentMatchCheckByExternalId({
    segmentId: "some example string",
    contactId: 1.5,
    externalId: "some example string",
  });
  // TODO: Handle 'response' of type MatchResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MatchOne.SegmentMatchCheckByExternalIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.matchOne
  .segmentMatchCheckByExternalId({
    segmentId: "some example string",
    contactId: 1.5,
    externalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MatchResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |
| <code>contactId</code> | <code>number</code> | ContactId |
| <code>externalId</code> | <code>string</code> | externalId |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.matchOne.segmentMatchCheckByExternalId(request)`

- **OnSuccess**: <code>[MatchResponseRootDo](src/models/match-response-root-do.ts)</code>
- **OnError**: throws <code>[MatchOne.SegmentMatchCheckByExternalIdError](src/resources/match-one.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.matchOne.segmentMatchCheckByExternalId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MatchResponseRootDo, MatchOne.SegmentMatchCheckByExternalIdError&gt;</code>, with `result.value` of type <code>[MatchResponseRootDo](src/models/match-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Messages

> Source: [Messages](src/resources/messages.ts)

<details>
<summary><code>createANewMessage(request?: Messages.CreateANewMessageRequest, options?: RequestOptions): ApiPromise&lt;MessagesResponse, Messages.CreateANewMessageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.createANewMessage();
  // TODO: Handle 'response' of type MessagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Messages.CreateANewMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages.createANewMessage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MessagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MessagesRequest](src/models/messages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.createANewMessage(request)`

- **OnSuccess**: <code>[MessagesResponse](src/models/messages-response.ts)</code>
- **OnError**: throws <code>[Messages.CreateANewMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.createANewMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MessagesResponse, Messages.CreateANewMessageError&gt;</code>, with `result.value` of type <code>[MessagesResponse](src/models/messages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAMessage(request: Messages.DeleteAMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messages.DeleteAMessageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.deleteAMessage({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messages.DeleteAMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages.deleteAMessage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the message to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.deleteAMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messages.DeleteAMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.deleteAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messages.DeleteAMessageError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllMessages(options?: RequestOptions): ApiPromise&lt;MessagesResponseListAllMessages, Messages.ListAllMessagesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.listAllMessages();
  // TODO: Handle 'response' of type MessagesResponseListAllMessages
} catch (err) {
  // TODO: Handle 'err' of type Messages.ListAllMessagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages.listAllMessages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MessagesResponseListAllMessages
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.listAllMessages()`

- **OnSuccess**: <code>[MessagesResponseListAllMessages](src/models/messages-response-list-all-messages.ts)</code>
- **OnError**: throws <code>[Messages.ListAllMessagesError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.listAllMessages().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MessagesResponseListAllMessages, Messages.ListAllMessagesError&gt;</code>, with `result.value` of type <code>[MessagesResponseListAllMessages](src/models/messages-response-list-all-messages.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAMessage(request: Messages.RetrieveAMessageRequest, options?: RequestOptions): ApiPromise&lt;MessagesResponseRetrieveAMessage, Messages.RetrieveAMessageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.retrieveAMessage({ id: "some example string" });
  // TODO: Handle 'response' of type MessagesResponseRetrieveAMessage
} catch (err) {
  // TODO: Handle 'err' of type Messages.RetrieveAMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages.retrieveAMessage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MessagesResponseRetrieveAMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the message to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.retrieveAMessage(request)`

- **OnSuccess**: <code>[MessagesResponseRetrieveAMessage](src/models/messages-response-retrieve-amessage.ts)</code>
- **OnError**: throws <code>[Messages.RetrieveAMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.retrieveAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MessagesResponseRetrieveAMessage, Messages.RetrieveAMessageError&gt;</code>, with `result.value` of type <code>[MessagesResponseRetrieveAMessage](src/models/messages-response-retrieve-amessage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAMessage(request: Messages.UpdateAMessageRequest, options?: RequestOptions): ApiPromise&lt;MessagesResponseUpdateAMessage, Messages.UpdateAMessageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messages.updateAMessage({
    id: "some example string",
    body: {
      message: {
        fromname: "John Doe",
        fromemail: "noreply@example.com",
        reply2: "hello@example.com",
        subject: "You are subscribing to %LISTNAME%",
        preheaderText: "Pre-header Text",
      },
    },
  });
  // TODO: Handle 'response' of type MessagesResponseUpdateAMessage
} catch (err) {
  // TODO: Handle 'err' of type Messages.UpdateAMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messages
  .updateAMessage({
    id: "some example string",
    body: {
      message: {
        fromname: "John Doe",
        fromemail: "noreply@example.com",
        reply2: "hello@example.com",
        subject: "You are subscribing to %LISTNAME%",
        preheaderText: "Pre-header Text",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MessagesResponseUpdateAMessage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the message to update |
| <code>body?</code> | <code>[MessagesRequestUpdateAMessage](src/models/messages-request-update-amessage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messages.updateAMessage(request)`

- **OnSuccess**: <code>[MessagesResponseUpdateAMessage](src/models/messages-response-update-amessage.ts)</code>
- **OnError**: throws <code>[Messages.UpdateAMessageError](src/resources/messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messages.updateAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MessagesResponseUpdateAMessage, Messages.UpdateAMessageError&gt;</code>, with `result.value` of type <code>[MessagesResponseUpdateAMessage](src/models/messages-response-update-amessage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Metrics

> Source: [Metrics](src/resources/metrics.ts)

<details>
<summary><code>exportBroadcastMetrics(request: Metrics.ExportBroadcastMetricsRequest, options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export broadcast performance metrics as CSV

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.exportBroadcastMetrics({ body: {} });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics.exportBroadcastMetrics({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SmsBroadcastsExportRequest](src/models/sms-broadcasts-export-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.exportBroadcastMetrics(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.metrics.exportBroadcastMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBroadcastMetrics(request: Metrics.GetBroadcastMetricsRequest, options?: RequestOptions): ApiPromise&lt;BroadcastMetricsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns metrics for specified broadcast IDs

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.getBroadcastMetrics({ body: {} });
  // TODO: Handle 'response' of type BroadcastMetricsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics.getBroadcastMetrics({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BroadcastMetricsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startDate?</code> | <code>string</code> (date) | Start date for metrics (YYYY-MM-DD) |
| <code>endDate?</code> | <code>string</code> (date) | End date for metrics (YYYY-MM-DD) |
| <code>body</code> | <code>[SmsBroadcastsMetricsRequest](src/models/sms-broadcasts-metrics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getBroadcastMetrics(request)`

- **OnSuccess**: <code>[BroadcastMetricsResponse](src/models/broadcast-metrics-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.metrics.getBroadcastMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BroadcastMetricsResponse, ApiError&gt;</code>, with `result.value` of type <code>[BroadcastMetricsResponse](src/models/broadcast-metrics-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBroadcastSnapshot(request?: Metrics.GetBroadcastSnapshotRequest, options?: RequestOptions): ApiPromise&lt;SnapshotResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns snapshot data for all broadcasts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.getBroadcastSnapshot();
  // TODO: Handle 'response' of type SnapshotResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics.getBroadcastSnapshot().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SnapshotResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startDate?</code> | <code>string</code> (date) | Start date for snapshot (YYYY-MM-DD) |
| <code>endDate?</code> | <code>string</code> (date) | End date for snapshot (YYYY-MM-DD) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getBroadcastSnapshot(request)`

- **OnSuccess**: <code>[SnapshotResponse](src/models/snapshot-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.metrics.getBroadcastSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SnapshotResponse, ApiError&gt;</code>, with `result.value` of type <code>[SnapshotResponse](src/models/snapshot-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBroadcastSnapshotByIds(request: Metrics.GetBroadcastSnapshotByIdsRequest, options?: RequestOptions): ApiPromise&lt;SnapshotResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns snapshot for specified broadcast IDs

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.getBroadcastSnapshotByIds({ body: {} });
  // TODO: Handle 'response' of type SnapshotResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics.getBroadcastSnapshotByIds({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SnapshotResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SmsBroadcastsMetricsSnapshotRequest](src/models/sms-broadcasts-metrics-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getBroadcastSnapshotByIds(request)`

- **OnSuccess**: <code>[SnapshotResponse](src/models/snapshot-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.metrics.getBroadcastSnapshotByIds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SnapshotResponse, ApiError&gt;</code>, with `result.value` of type <code>[SnapshotResponse](src/models/snapshot-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MostRecentCountHistory

> Source: [MostRecentCountHistory](src/resources/most-recent-count-history.ts)

<details>
<summary><code>getRecentCountHistory(request: MostRecentCountHistory.GetRecentCountHistoryRequest, options?: RequestOptions): ApiPromise&lt;SegmentCountHistoryResponseRootDo, MostRecentCountHistory.GetRecentCountHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One result per segment will be returned. Pagination not supported. Maximum 100 segmentIds per request. SegmentIds in the request that doesn't exist, will simply be ignored

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mostRecentCountHistory.getRecentCountHistory({
    segmentIds: "some example string",
  });
  // TODO: Handle 'response' of type SegmentCountHistoryResponseRootDo
} catch (err) {
  // TODO: Handle 'err' of type MostRecentCountHistory.GetRecentCountHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mostRecentCountHistory
  .getRecentCountHistory({ segmentIds: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentCountHistoryResponseRootDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentIds</code> | <code>string</code> | A comma separated list of segmentId's. Example: id1,id2,id24,uuid-string,id5454 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mostRecentCountHistory.getRecentCountHistory(request)`

- **OnSuccess**: <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: throws <code>[MostRecentCountHistory.GetRecentCountHistoryError](src/resources/most-recent-count-history.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mostRecentCountHistory.getRecentCountHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentCountHistoryResponseRootDo, MostRecentCountHistory.GetRecentCountHistoryError&gt;</code>, with `result.value` of type <code>[SegmentCountHistoryResponseRootDo](src/models/segment-count-history-response-root-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Notes

> Source: [Notes](src/resources/notes.ts)

<details>
<summary><code>createANote(request?: Notes.CreateANoteRequest, options?: RequestOptions): ApiPromise&lt;NotesResponseCreateANote, Notes.CreateANoteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notes.createANote({
    body: { note: { note: "This is the text of the note", reltype: "Subscriber", relid: 2 } },
  });
  // TODO: Handle 'response' of type NotesResponseCreateANote
} catch (err) {
  // TODO: Handle 'err' of type Notes.CreateANoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notes
  .createANote({ body: { note: { note: "This is the text of the note", reltype: "Subscriber", relid: 2 } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NotesResponseCreateANote
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NotesRequest](src/models/notes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notes.createANote(request)`

- **OnSuccess**: <code>[NotesResponseCreateANote](src/models/notes-response-create-anote.ts)</code>
- **OnError**: throws <code>[Notes.CreateANoteError](src/resources/notes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notes.createANote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NotesResponseCreateANote, Notes.CreateANoteError&gt;</code>, with `result.value` of type <code>[NotesResponseCreateANote](src/models/notes-response-create-anote.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNote(request: Notes.DeleteNoteRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notes.DeleteNoteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notes.deleteNote({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notes.DeleteNoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notes.deleteNote({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the note to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notes.deleteNote(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notes.DeleteNoteError](src/resources/notes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notes.deleteNote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notes.DeleteNoteError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveANote(request: Notes.RetrieveANoteRequest, options?: RequestOptions): ApiPromise&lt;NotesResponseRetrieveANote, Notes.RetrieveANoteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notes.retrieveANote({ id: "some example string" });
  // TODO: Handle 'response' of type NotesResponseRetrieveANote
} catch (err) {
  // TODO: Handle 'err' of type Notes.RetrieveANoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notes.retrieveANote({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NotesResponseRetrieveANote
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the note to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notes.retrieveANote(request)`

- **OnSuccess**: <code>[NotesResponseRetrieveANote](src/models/notes-response-retrieve-anote.ts)</code>
- **OnError**: throws <code>[Notes.RetrieveANoteError](src/resources/notes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notes.retrieveANote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NotesResponseRetrieveANote, Notes.RetrieveANoteError&gt;</code>, with `result.value` of type <code>[NotesResponseRetrieveANote](src/models/notes-response-retrieve-anote.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveListOfAllNotes(options?: RequestOptions): ApiPromise&lt;NotesResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notes.retrieveListOfAllNotes();
  // TODO: Handle 'response' of type NotesResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notes.retrieveListOfAllNotes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NotesResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notes.retrieveListOfAllNotes()`

- **OnSuccess**: <code>[NotesResponse](src/models/notes-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.notes.retrieveListOfAllNotes().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NotesResponse, ApiError&gt;</code>, with `result.value` of type <code>[NotesResponse](src/models/notes-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateANote(request: Notes.UpdateANoteRequest, options?: RequestOptions): ApiPromise&lt;NotesResponseUpdateANote, Notes.UpdateANoteError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notes.updateANote({
    id: "some example string",
    body: { note: { note: "This is the text of the note", reltype: "Subscriber", relid: "2" } },
  });
  // TODO: Handle 'response' of type NotesResponseUpdateANote
} catch (err) {
  // TODO: Handle 'err' of type Notes.UpdateANoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notes
  .updateANote({
    id: "some example string",
    body: { note: { note: "This is the text of the note", reltype: "Subscriber", relid: "2" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NotesResponseUpdateANote
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the note to update |
| <code>body?</code> | <code>[NotesRequestUpdateANote](src/models/notes-request-update-anote.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notes.updateANote(request)`

- **OnSuccess**: <code>[NotesResponseUpdateANote](src/models/notes-response-update-anote.ts)</code>
- **OnError**: throws <code>[Notes.UpdateANoteError](src/resources/notes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notes.updateANote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NotesResponseUpdateANote, Notes.UpdateANoteError&gt;</code>, with `result.value` of type <code>[NotesResponseUpdateANote](src/models/notes-response-update-anote.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Other

> Source: [Other](src/resources/other.ts)

<details>
<summary><code>addDomainToWhitelist(request?: Other.AddDomainToWhitelistRequest, options?: RequestOptions): ApiPromise&lt;unknown, Other.AddDomainToWhitelistError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a domain to the site tracking whitelist

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.addDomainToWhitelist();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Other.AddDomainToWhitelistError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.addDomainToWhitelist().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PrismUrlWhitelistingsRequest](src/models/prism-url-whitelistings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.addDomainToWhitelist(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Other.AddDomainToWhitelistError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.addDomainToWhitelist(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Other.AddDomainToWhitelistError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConnection(request?: Other.CreateConnectionRequest, options?: RequestOptions): ApiPromise&lt;ConnectionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new connection resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.createConnection({
    body: {
      connection: {
        service: "fooCommerce",
        externalid: "toystore123",
        name: "Toystore, Inc.",
        logoUrl: "http://example.com/i/foo.png",
        linkUrl: "http://example.com/foo/",
        listId: "1",
      },
    },
  });
  // TODO: Handle 'response' of type ConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other
  .createConnection({
    body: {
      connection: {
        service: "fooCommerce",
        externalid: "toystore123",
        name: "Toystore, Inc.",
        logoUrl: "http://example.com/i/foo.png",
        linkUrl: "http://example.com/foo/",
        listId: "1",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectionsRequest](src/models/connections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.createConnection(request)`

- **OnSuccess**: <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.other.createConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnection(request: Other.DeleteConnectionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Other.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing connection resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.deleteConnection({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Other.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.deleteConnection({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the connection to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.deleteConnection(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Other.DeleteConnectionError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Other.DeleteConnectionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getASingleRecordUsingExternalId(request: Other.GetASingleRecordUsingExternalIdRequest, options?: RequestOptions): ApiPromise&lt;RecordsExternalResponse, Other.GetASingleRecordUsingExternalIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.getASingleRecordUsingExternalId({
    schemdId: "some example string",
    externalId: "some example string",
  });
  // TODO: Handle 'response' of type RecordsExternalResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.GetASingleRecordUsingExternalIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other
  .getASingleRecordUsingExternalId({ schemdId: "some example string", externalId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordsExternalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>schemdId</code> | <code>string</code> | ID of schema |
| <code>externalId</code> | <code>string</code> | External ID for record |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.getASingleRecordUsingExternalId(request)`

- **OnSuccess**: <code>[RecordsExternalResponse](src/models/records-external-response.ts)</code>
- **OnError**: throws <code>[Other.GetASingleRecordUsingExternalIdError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.getASingleRecordUsingExternalId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordsExternalResponse, Other.GetASingleRecordUsingExternalIdError&gt;</code>, with `result.value` of type <code>[RecordsExternalResponse](src/models/records-external-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnection(request: Other.GetConnectionRequest, options?: RequestOptions): ApiPromise&lt;ConnectionsResponse, Other.GetConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing connection resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.getConnection({ id: "some example string" });
  // TODO: Handle 'response' of type ConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.GetConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.getConnection({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the connection to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.getConnection(request)`

- **OnSuccess**: <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: throws <code>[Other.GetConnectionError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.getConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectionsResponse, Other.GetConnectionError&gt;</code>, with `result.value` of type <code>[ConnectionsResponse](src/models/connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactByEventId(request: Other.GetContactByEventIdRequest, options?: RequestOptions): ApiPromise&lt;TrackingLogsContactResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the contact that was involved in an event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.getContactByEventId({ eventId: "some example string" });
  // TODO: Handle 'response' of type TrackingLogsContactResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.getContactByEventId({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrackingLogsContactResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>string</code> | The Event's ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.getContactByEventId(request)`

- **OnSuccess**: <code>[TrackingLogsContactResponse](src/models/tracking-logs-contact-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.other.getContactByEventId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrackingLogsContactResponse, ApiError&gt;</code>, with `result.value` of type <code>[TrackingLogsContactResponse](src/models/tracking-logs-contact-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEditorMarkup(request: Other.GetEditorMarkupRequest, options?: RequestOptions): ApiPromise&lt;ContentEditorMarkupResponse, Other.GetEditorMarkupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Editor Markup

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.getEditorMarkup({ messageId: 1 });
  // TODO: Handle 'response' of type ContentEditorMarkupResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.GetEditorMarkupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.getEditorMarkup({ messageId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContentEditorMarkupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>messageId</code> | <code>number</code> | required |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.getEditorMarkup(request)`

- **OnSuccess**: <code>[ContentEditorMarkupResponse](src/models/content-editor-markup-response.ts)</code>
- **OnError**: throws <code>[Other.GetEditorMarkupError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.getEditorMarkup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContentEditorMarkupResponse, Other.GetEditorMarkupError&gt;</code>, with `result.value` of type <code>[ContentEditorMarkupResponse](src/models/content-editor-markup-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllConnections(request?: Other.ListAllConnectionsRequest, options?: RequestOptions): ApiPromise&lt;ConnectionsResponseListAllConnections, Other.ListAllConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all existing connection resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.listAllConnections();
  // TODO: Handle 'response' of type ConnectionsResponseListAllConnections
} catch (err) {
  // TODO: Handle 'err' of type Other.ListAllConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.listAllConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectionsResponseListAllConnections
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersService?</code> | <code>string</code> | Filter by the external service name. |
| <code>filtersExternalid?</code> | <code>string</code> | Filter by the external id associated with a connection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.listAllConnections(request)`

- **OnSuccess**: <code>[ConnectionsResponseListAllConnections](src/models/connections-response-list-all-connections.ts)</code>
- **OnError**: throws <code>[Other.ListAllConnectionsError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.listAllConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectionsResponseListAllConnections, Other.ListAllConnectionsError&gt;</code>, with `result.value` of type <code>[ConnectionsResponseListAllConnections](src/models/connections-response-list-all-connections.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllEmailActivities(request?: Other.ListAllEmailActivitiesRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Other.ListAllEmailActivitiesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.listAllEmailActivities();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Other.ListAllEmailActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.listAllEmailActivities().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersSubscriberid?</code> | <code>number</code> | Set this parameter to return only email activities belonging to a given subscriber. |
| <code>filtersDealId?</code> | <code>number</code> | Set this parameter to return only email activities belonging to a given deal. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.listAllEmailActivities(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Other.ListAllEmailActivitiesError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.listAllEmailActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Other.ListAllEmailActivitiesError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllWhitelistedDomains(options?: RequestOptions): ApiPromise&lt;PrismUrlWhitelistingsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List of all whitelisted site tracking domains

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.listAllWhitelistedDomains();
  // TODO: Handle 'response' of type PrismUrlWhitelistingsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.listAllWhitelistedDomains().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PrismUrlWhitelistingsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.listAllWhitelistedDomains()`

- **OnSuccess**: <code>[PrismUrlWhitelistingsResponse](src/models/prism-url-whitelistings-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.other.listAllWhitelistedDomains().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PrismUrlWhitelistingsResponse, ApiError&gt;</code>, with `result.value` of type <code>[PrismUrlWhitelistingsResponse](src/models/prism-url-whitelistings-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContactActivities(request?: Other.ListContactActivitiesRequest, options?: RequestOptions): ApiPromise&lt;unknown, Other.ListContactActivitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

View your contact's recent activity. The activity is generated when a contact is retrieved via /api/3/contacts/[contactID]. This endpoint should be used after retrieving a contact to obtain the latest data. This is useful for searching for contacts that match certain criteria - such as being part of a certain list, or having a specific custom field value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.listContactActivities();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Other.ListContactActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.listContactActivities().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contact?</code> | <code>number</code> | Required Contact ID |
| <code>after?</code> | <code>string</code> (date) | Filter for activities after a specific DateTime |
| <code>include?</code> | <code>string</code> | Activities to include: notes, notes.user, recipients, recipients.recipient, reference, reference.automation, reference.campaign, reference.campaign.campaignList, reference.campaign.campaignMessage, reference.campaignMessage, reference.contact, reference.contactList, reference.contactList.list, reference.deal, reference.deal.contact, reference.dealTasktype, reference.link, reference.list, reference.log, reference.log.campaign, reference.log.contact, reference.log.message, reference.message, reference.note, reference.sms, reference.sms.automation, user<br>**Default**: "activities to include" |
| <code>ordersTstamp?</code> | <code>string</code> | Order activities by tstamp |
| <code>emails?</code> | <code>boolean</code> | FALSE: Excludes email data fields under each activity. No specific connection to emails is mentioned in the JSON data.​ TRUE: Returns deal activities that include email data fields like "connection_email." Each deal activity specifies the addition of email connection information along with timestamps and relevant metadata.<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.listContactActivities(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Other.ListContactActivitiesError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.listContactActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Other.ListContactActivitiesError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>localEvents(request?: Other.LocalEventsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Other.LocalEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Published by TrackCmp. Creates an em_local_event row in production database.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.localEvents();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Other.LocalEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.localEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[LocaleventRequest](src/models/localevent-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.localEvents(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Other.LocalEventsError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.localEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Other.LocalEventsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>personalizationTags(request?: Other.PersonalizationTagsRequest, options?: RequestOptions): ApiPromise&lt;StripoPersonalizationTagsResponse[], Other.PersonalizationTagsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.personalizationTags();
  // TODO: Handle 'response' of type StripoPersonalizationTagsResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Other.PersonalizationTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.personalizationTags().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StripoPersonalizationTagsResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scope?</code> | <code>string</code> | (optional) Comma separated values: contacts,accounts,deals,customobjects,message,messageVariables,social,surveymonkey,dropbox,ecom |
| <code>campaignId?</code> | <code>number</code> | (optional) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.personalizationTags(request)`

- **OnSuccess**: <code>[StripoPersonalizationTagsResponse](src/models/stripo-personalization-tags-response.ts)[]</code>
- **OnError**: throws <code>[Other.PersonalizationTagsError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.personalizationTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StripoPersonalizationTagsResponse[], Other.PersonalizationTagsError&gt;</code>, with `result.value` of type <code>[StripoPersonalizationTagsResponse](src/models/stripo-personalization-tags-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeDomainFromWhitelist(request: Other.RemoveDomainFromWhitelistRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove a domain from the site tracking whitelist

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.removeDomainFromWhitelist({ domainId: "" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.removeDomainFromWhitelist({ domainId: "" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainId</code> | <code>string</code> | The id of the whitelisted domain. Can be retrieved using the GET /prism/urlWhitelistings endpoint |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.removeDomainFromWhitelist(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.other.removeDomainFromWhitelist(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAContactsGeoIpAddress(request: Other.RetrieveAContactsGeoIpAddressRequest, options?: RequestOptions): ApiPromise&lt;GeoIpsGeoAddressResponse, Other.RetrieveAContactsGeoIpAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.retrieveAContactsGeoIpAddress({ geoAddressId: 1 });
  // TODO: Handle 'response' of type GeoIpsGeoAddressResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.RetrieveAContactsGeoIpAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.retrieveAContactsGeoIpAddress({ geoAddressId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GeoIpsGeoAddressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>geoAddressId</code> | <code>number</code> | ID of the contact |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.retrieveAContactsGeoIpAddress(request)`

- **OnSuccess**: <code>[GeoIpsGeoAddressResponse](src/models/geo-ips-geo-address-response.ts)</code>
- **OnError**: throws <code>[Other.RetrieveAContactsGeoIpAddressError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.retrieveAContactsGeoIpAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GeoIpsGeoAddressResponse, Other.RetrieveAContactsGeoIpAddressError&gt;</code>, with `result.value` of type <code>[GeoIpsGeoAddressResponse](src/models/geo-ips-geo-address-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setConfig(request: Other.SetConfigRequest, options?: RequestOptions): ApiPromise&lt;ConfigsResponse, Other.SetConfigError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.setConfig({ id: "some example string" });
  // TODO: Handle 'response' of type ConfigsResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.SetConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.setConfig({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfigsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the config to edit |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.setConfig(request)`

- **OnSuccess**: <code>[ConfigsResponse](src/models/configs-response.ts)</code>
- **OnError**: throws <code>[Other.SetConfigError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.setConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfigsResponse, Other.SetConfigError&gt;</code>, with `result.value` of type <code>[ConfigsResponse](src/models/configs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stripoConfig(request?: Other.StripoConfigRequest, options?: RequestOptions): ApiPromise&lt;StripoConfigResponse, Other.StripoConfigError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.stripoConfig();
  // TODO: Handle 'response' of type StripoConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Other.StripoConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other.stripoConfig().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StripoConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>campaignId?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.stripoConfig(request)`

- **OnSuccess**: <code>[StripoConfigResponse](src/models/stripo-config-response.ts)</code>
- **OnError**: throws <code>[Other.StripoConfigError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.stripoConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StripoConfigResponse, Other.StripoConfigError&gt;</code>, with `result.value` of type <code>[StripoConfigResponse](src/models/stripo-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnection(request: Other.UpdateConnectionRequest, options?: RequestOptions): ApiPromise&lt;ConnectionsResponseUpdateConnection, Other.UpdateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing connection resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.other.updateConnection({
    id: "some example string",
    body: { connection: { externalid: "johndoe@example.com", name: "Acme, Inc." } },
  });
  // TODO: Handle 'response' of type ConnectionsResponseUpdateConnection
} catch (err) {
  // TODO: Handle 'err' of type Other.UpdateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.other
  .updateConnection({
    id: "some example string",
    body: { connection: { externalid: "johndoe@example.com", name: "Acme, Inc." } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConnectionsResponseUpdateConnection
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the connection to update |
| <code>body?</code> | <code>[ConnectionsRequestUpdateConnection](src/models/connections-request-update-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.other.updateConnection(request)`

- **OnSuccess**: <code>[ConnectionsResponseUpdateConnection](src/models/connections-response-update-connection.ts)</code>
- **OnError**: throws <code>[Other.UpdateConnectionError](src/resources/other.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.other.updateConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConnectionsResponseUpdateConnection, Other.UpdateConnectionError&gt;</code>, with `result.value` of type <code>[ConnectionsResponseUpdateConnection](src/models/connections-response-update-connection.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Personalizations

> Source: [Personalizations](src/resources/personalizations.ts)

<details>
<summary><code>bulkDeleteVariables(request?: Personalizations.BulkDeleteVariablesRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Bulk delete personalization variables

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.bulkDeleteVariables();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.bulkDeleteVariables().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ids?</code> | <code>string</code> | List of variables to be deleted, ie: 1,2,3 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.bulkDeleteVariables(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.personalizations.bulkDeleteVariables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVariable(request?: Personalizations.CreateVariableRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsResponseCreateVariable, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a personalization variable

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.createVariable();
  // TODO: Handle 'response' of type PersonalizationsResponseCreateVariable
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.createVariable().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsResponseCreateVariable
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PersonalizationsRequest](src/models/personalizations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.createVariable(request)`

- **OnSuccess**: <code>[PersonalizationsResponseCreateVariable](src/models/personalizations-response-create-variable.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.personalizations.createVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsResponseCreateVariable, ApiError&gt;</code>, with `result.value` of type <code>[PersonalizationsResponseCreateVariable](src/models/personalizations-response-create-variable.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVariable(request: Personalizations.DeleteVariableRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Personalizations.DeleteVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a personalization variable

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.deleteVariable({ variableId: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Personalizations.DeleteVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.deleteVariable({ variableId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>variableId</code> | <code>number</code> | ID (int) of personalization/variable |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.deleteVariable(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Personalizations.DeleteVariableError](src/resources/personalizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.personalizations.deleteVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Personalizations.DeleteVariableError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>editVariable(request: Personalizations.EditVariableRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsResponseEditVariable, Personalizations.EditVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Edit a personalization variable

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.editVariable({ variableId: 1 });
  // TODO: Handle 'response' of type PersonalizationsResponseEditVariable
} catch (err) {
  // TODO: Handle 'err' of type Personalizations.EditVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.editVariable({ variableId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsResponseEditVariable
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>variableId</code> | <code>number</code> | ID (int) of personalization/variable |
| <code>body?</code> | <code>[PersonalizationsRequest](src/models/personalizations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.editVariable(request)`

- **OnSuccess**: <code>[PersonalizationsResponseEditVariable](src/models/personalizations-response-edit-variable.ts)</code>
- **OnError**: throws <code>[Personalizations.EditVariableError](src/resources/personalizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.personalizations.editVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsResponseEditVariable, Personalizations.EditVariableError&gt;</code>, with `result.value` of type <code>[PersonalizationsResponseEditVariable](src/models/personalizations-response-edit-variable.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPersonalizationIdLock(request: Personalizations.GetPersonalizationIdLockRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsLockResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.getPersonalizationIdLock({
    variableId: "some example string",
  });
  // TODO: Handle 'response' of type PersonalizationsLockResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations
  .getPersonalizationIdLock({ variableId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsLockResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>variableId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.getPersonalizationIdLock(request)`

- **OnSuccess**: <code>[PersonalizationsLockResponse](src/models/personalizations-lock-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.personalizations.getPersonalizationIdLock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsLockResponse, ApiError&gt;</code>, with `result.value` of type <code>[PersonalizationsLockResponse](src/models/personalizations-lock-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVariables(request?: Personalizations.ListVariablesRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsResponse, Personalizations.ListVariablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a list of personalization variables

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.listVariables();
  // TODO: Handle 'response' of type PersonalizationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Personalizations.ListVariablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.listVariables().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ordersFormat?</code> | <code>string</code> | Order variables by format (ASC/DESC) |
| <code>ordersTag?</code> | <code>string</code> | Order variables by tag (ASC/DESC) |
| <code>ordersName?</code> | <code>string</code> | Order variables by name (ASC/DESC) |
| <code>ordersContent?</code> | <code>string</code> | Order variables by content (ASC/DESC) |
| <code>filterName?</code> | <code>string</code> | Filter by variable name |
| <code>filterTag?</code> | <code>string</code> | Filter by variable tag |
| <code>filterListName?</code> | <code>string</code> | Filter by name of list |
| <code>filterContent?</code> | <code>string</code> | Contents of variable |
| <code>filterFormat?</code> | <code>string</code> | Filter by tag format (html, text) |
| <code>limit?</code> | <code>number</code> | Result limit (Default: 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.listVariables(request)`

- **OnSuccess**: <code>[PersonalizationsResponse](src/models/personalizations-response.ts)</code>
- **OnError**: throws <code>[Personalizations.ListVariablesError](src/resources/personalizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.personalizations.listVariables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsResponse, Personalizations.ListVariablesError&gt;</code>, with `result.value` of type <code>[PersonalizationsResponse](src/models/personalizations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchNewEndpoint(request: Personalizations.PatchNewEndpointRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsUnlockResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.patchNewEndpoint({ variableId: "some example string" });
  // TODO: Handle 'response' of type PersonalizationsUnlockResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations
  .patchNewEndpoint({ variableId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsUnlockResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>variableId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.patchNewEndpoint(request)`

- **OnSuccess**: <code>[PersonalizationsUnlockResponse](src/models/personalizations-unlock-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.personalizations.patchNewEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsUnlockResponse, ApiError&gt;</code>, with `result.value` of type <code>[PersonalizationsUnlockResponse](src/models/personalizations-unlock-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveVariable(request: Personalizations.RetrieveVariableRequest, options?: RequestOptions): ApiPromise&lt;PersonalizationsResponseRetrieveVariable, Personalizations.RetrieveVariableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an individual personalization variable

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.personalizations.retrieveVariable({ variableId: 1 });
  // TODO: Handle 'response' of type PersonalizationsResponseRetrieveVariable
} catch (err) {
  // TODO: Handle 'err' of type Personalizations.RetrieveVariableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.personalizations.retrieveVariable({ variableId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonalizationsResponseRetrieveVariable
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>variableId</code> | <code>number</code> | ID (int) of variable |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.personalizations.retrieveVariable(request)`

- **OnSuccess**: <code>[PersonalizationsResponseRetrieveVariable](src/models/personalizations-response-retrieve-variable.ts)</code>
- **OnError**: throws <code>[Personalizations.RetrieveVariableError](src/resources/personalizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.personalizations.retrieveVariable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonalizationsResponseRetrieveVariable, Personalizations.RetrieveVariableError&gt;</code>, with `result.value` of type <code>[PersonalizationsResponseRetrieveVariable](src/models/personalizations-response-retrieve-variable.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recipients

> Source: [Recipients](src/resources/recipients.ts)

<details>
<summary><code>exportBroadcastRecipients(request: Recipients.ExportBroadcastRecipientsRequest, options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export recipient data as CSV including full contact records

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipients.exportBroadcastRecipients({ broadcastId: 1, body: {} });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipients.exportBroadcastRecipients({ broadcastId: 1, body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>broadcastId</code> | <code>number</code> | Broadcast ID |
| <code>body</code> | <code>[SmsBroadcastsRecipientsExportRequest](src/models/sms-broadcasts-recipients-export-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipients.exportBroadcastRecipients(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.recipients.exportBroadcastRecipients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBroadcastRecipients(request: Recipients.GetBroadcastRecipientsRequest, options?: RequestOptions): ApiPromise&lt;RecipientsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetch all contacts who were sent a specific broadcast

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipients.getBroadcastRecipients({ broadcastId: 1 });
  // TODO: Handle 'response' of type RecipientsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipients.getBroadcastRecipients({ broadcastId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecipientsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>broadcastId</code> | <code>number</code> | Broadcast ID |
| <code>startDate?</code> | <code>string</code> (date) | Start date (YYYY-MM-DD) |
| <code>endDate?</code> | <code>string</code> (date) | End date (YYYY-MM-DD) |
| <code>filtersDeliverability?</code> | <code>[FiltersDeliverability](src/models/filters-deliverability.ts)[]</code> | Filter by deliverability status |
| <code>filtersEngagement?</code> | <code>[FiltersEngagement](src/models/filters-engagement.ts)[]</code> | Filter by engagement type |
| <code>search?</code> | <code>string</code> | Search contacts by name or phone |
| <code>orderField?</code> | <code>[OrderField](src/models/order-field.ts)</code> | Order by field |
| <code>offset?</code> | <code>number</code> | Offset for pagination<br>**Default**: 0 |
| <code>limit?</code> | <code>number</code> | Number of items to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipients.getBroadcastRecipients(request)`

- **OnSuccess**: <code>[RecipientsResponse](src/models/recipients-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.recipients.getBroadcastRecipients(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecipientsResponse, ApiError&gt;</code>, with `result.value` of type <code>[RecipientsResponse](src/models/recipients-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SavedResponses

> Source: [SavedResponses](src/resources/saved-responses.ts)

<details>
<summary><code>getASavedresponse(request: SavedResponses.GetASavedresponseRequest, options?: RequestOptions): ApiPromise&lt;SavedResponsesResponseGetASavedresponse, SavedResponses.GetASavedresponseError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedResponses.getASavedresponse({ id: 1 });
  // TODO: Handle 'response' of type SavedResponsesResponseGetASavedresponse
} catch (err) {
  // TODO: Handle 'err' of type SavedResponses.GetASavedresponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedResponses.getASavedresponse({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SavedResponsesResponseGetASavedresponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the saved Response to recieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedResponses.getASavedresponse(request)`

- **OnSuccess**: <code>[SavedResponsesResponseGetASavedresponse](src/models/saved-responses-response-get-asavedresponse.ts)</code>
- **OnError**: throws <code>[SavedResponses.GetASavedresponseError](src/resources/saved-responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedResponses.getASavedresponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SavedResponsesResponseGetASavedresponse, SavedResponses.GetASavedresponseError&gt;</code>, with `result.value` of type <code>[SavedResponsesResponseGetASavedresponse](src/models/saved-responses-response-get-asavedresponse.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllSavedResponses(options?: RequestOptions): ApiPromise&lt;SavedResponsesResponseListAllSavedResponses, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedResponses.listAllSavedResponses();
  // TODO: Handle 'response' of type SavedResponsesResponseListAllSavedResponses
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedResponses.listAllSavedResponses().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SavedResponsesResponseListAllSavedResponses
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedResponses.listAllSavedResponses()`

- **OnSuccess**: <code>[SavedResponsesResponseListAllSavedResponses](src/models/saved-responses-response-list-all-saved-responses.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.savedResponses.listAllSavedResponses().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SavedResponsesResponseListAllSavedResponses, ApiError&gt;</code>, with `result.value` of type <code>[SavedResponsesResponseListAllSavedResponses](src/models/saved-responses-response-list-all-saved-responses.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveASavedresponse(request: SavedResponses.RetrieveASavedresponseRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SavedResponses.RetrieveASavedresponseError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedResponses.retrieveASavedresponse({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SavedResponses.RetrieveASavedresponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedResponses.retrieveASavedresponse({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the saved response to remove |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedResponses.retrieveASavedresponse(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SavedResponses.RetrieveASavedresponseError](src/resources/saved-responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedResponses.retrieveASavedresponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SavedResponses.RetrieveASavedresponseError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>savedResponses(request?: SavedResponses.SavedResponsesRequestParams, options?: RequestOptions): ApiPromise&lt;SavedResponsesResponse, SavedResponses.SavedResponsesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedResponses.savedResponses({
    body: { savedResponse: { title: "Response Title", subject: "Response Subject", body: "Response Body" } },
  });
  // TODO: Handle 'response' of type SavedResponsesResponse
} catch (err) {
  // TODO: Handle 'err' of type SavedResponses.SavedResponsesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedResponses
  .savedResponses({
    body: { savedResponse: { title: "Response Title", subject: "Response Subject", body: "Response Body" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SavedResponsesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SavedResponsesRequest](src/models/saved-responses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedResponses.savedResponses(request)`

- **OnSuccess**: <code>[SavedResponsesResponse](src/models/saved-responses-response.ts)</code>
- **OnError**: throws <code>[SavedResponses.SavedResponsesError](src/resources/saved-responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedResponses.savedResponses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SavedResponsesResponse, SavedResponses.SavedResponsesError&gt;</code>, with `result.value` of type <code>[SavedResponsesResponse](src/models/saved-responses-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateASavedResponse(request: SavedResponses.UpdateASavedResponseRequest, options?: RequestOptions): ApiPromise&lt;SavedResponsesResponseUpdateASavedResponse, SavedResponses.UpdateASavedResponseError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedResponses.updateASavedResponse({
    id: 1,
    body: { savedResponse: { title: "Response title", subject: "Response subject", body: "Response body" } },
  });
  // TODO: Handle 'response' of type SavedResponsesResponseUpdateASavedResponse
} catch (err) {
  // TODO: Handle 'err' of type SavedResponses.UpdateASavedResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedResponses
  .updateASavedResponse({
    id: 1,
    body: { savedResponse: { title: "Response title", subject: "Response subject", body: "Response body" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SavedResponsesResponseUpdateASavedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the saved response to update |
| <code>body?</code> | <code>[SavedResponsesRequestUpdateASavedResponse](src/models/saved-responses-request-update-asaved-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedResponses.updateASavedResponse(request)`

- **OnSuccess**: <code>[SavedResponsesResponseUpdateASavedResponse](src/models/saved-responses-response-update-asaved-response.ts)</code>
- **OnError**: throws <code>[SavedResponses.UpdateASavedResponseError](src/resources/saved-responses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedResponses.updateASavedResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SavedResponsesResponseUpdateASavedResponse, SavedResponses.UpdateASavedResponseError&gt;</code>, with `result.value` of type <code>[SavedResponsesResponseUpdateASavedResponse](src/models/saved-responses-response-update-asaved-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SavedSegmentSummaries

> Source: [SavedSegmentSummaries](src/resources/saved-segment-summaries.ts)

<details>
<summary><code>getSavedSegmentSummaries(request?: SavedSegmentSummaries.GetSavedSegmentSummariesRequest, options?: RequestOptions): ApiPromise&lt;SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedSegmentSummaries.getSavedSegmentSummaries({ page: 1, pageSize: 10 });
  // TODO: Handle 'response' of type SegmentSummaryRootDoWithData
} catch (err) {
  // TODO: Handle 'err' of type SavedSegmentSummaries.GetSavedSegmentSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedSegmentSummaries
  .getSavedSegmentSummaries({ page: 1, pageSize: 10 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentSummaryRootDoWithData
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>page?</code> | <code>number</code> | Page Number |
| <code>pageSize?</code> | <code>number</code> | Page Size<br>**Default**: 20 |
| <code>sort?</code> | <code>[SortSegmentsSavedSegmentSummariesApi](src/models/sort-segments-saved-segment-summaries-api.ts)</code> | Single sort value. Dash sign indicates descending order<br>**Default**: "-updated_date" |
| <code>search?</code> | <code>string</code> | Search for Saved Segments by name. Not case sensitive |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedSegmentSummaries.getSavedSegmentSummaries(request)`

- **OnSuccess**: <code>[SegmentSummaryRootDoWithData](src/models/segment-summary-root-do-with-data.ts)</code>
- **OnError**: throws <code>[SavedSegmentSummaries.GetSavedSegmentSummariesError](src/resources/saved-segment-summaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedSegmentSummaries.getSavedSegmentSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesError&gt;</code>, with `result.value` of type <code>[SegmentSummaryRootDoWithData](src/models/segment-summary-root-do-with-data.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavedSegmentSummariesById(request: SavedSegmentSummaries.GetSavedSegmentSummariesByIdRequest, options?: RequestOptions): ApiPromise&lt;SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.savedSegmentSummaries.getSavedSegmentSummariesById({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132",
  });
  // TODO: Handle 'response' of type SegmentSummaryRootDoWithData
} catch (err) {
  // TODO: Handle 'err' of type SavedSegmentSummaries.GetSavedSegmentSummariesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.savedSegmentSummaries
  .getSavedSegmentSummariesById({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentSummaryRootDoWithData
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.savedSegmentSummaries.getSavedSegmentSummariesById(request)`

- **OnSuccess**: <code>[SegmentSummaryRootDoWithData](src/models/segment-summary-root-do-with-data.ts)</code>
- **OnError**: throws <code>[SavedSegmentSummaries.GetSavedSegmentSummariesByIdError](src/resources/saved-segment-summaries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.savedSegmentSummaries.getSavedSegmentSummariesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentSummaryRootDoWithData, SavedSegmentSummaries.GetSavedSegmentSummariesByIdError&gt;</code>, with `result.value` of type <code>[SegmentSummaryRootDoWithData](src/models/segment-summary-root-do-with-data.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Scores

> Source: [Scores](src/resources/scores.ts)

<details>
<summary><code>listAllScores(options?: RequestOptions): ApiPromise&lt;ScoresResponseListAllScores, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scores.listAllScores();
  // TODO: Handle 'response' of type ScoresResponseListAllScores
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scores.listAllScores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScoresResponseListAllScores
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scores.listAllScores()`

- **OnSuccess**: <code>[ScoresResponseListAllScores](src/models/scores-response-list-all-scores.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.scores.listAllScores().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScoresResponseListAllScores, ApiError&gt;</code>, with `result.value` of type <code>[ScoresResponseListAllScores](src/models/scores-response-list-all-scores.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAScore(request: Scores.RetrieveAScoreRequest, options?: RequestOptions): ApiPromise&lt;ScoresResponse, Scores.RetrieveAScoreError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scores.retrieveAScore({ id: 1 });
  // TODO: Handle 'response' of type ScoresResponse
} catch (err) {
  // TODO: Handle 'err' of type Scores.RetrieveAScoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scores.retrieveAScore({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the score to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scores.retrieveAScore(request)`

- **OnSuccess**: <code>[ScoresResponse](src/models/scores-response.ts)</code>
- **OnError**: throws <code>[Scores.RetrieveAScoreError](src/resources/scores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scores.retrieveAScore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScoresResponse, Scores.RetrieveAScoreError&gt;</code>, with `result.value` of type <code>[ScoresResponse](src/models/scores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Segments

> Source: [Segments](src/resources/segments.ts)

<details>
<summary><code>createSegment(request: Segments.CreateSegmentRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.CreateSegmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The Segment JSON structure is extremely flexible; Only segments that are supported by the segment-builder are guaranteed to work as expected. Specific Condition types only support a subset of FieldDO and AggregateDO options. Please refer to your account's /app/segments/segment-builder page to verify what Segment JSON configurations are possible.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.createSegment({ body: {} });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.CreateSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments.createSegment({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[RootSuccessDo](src/models/root-success-do.ts)</code> | Segment Request Document Object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.createSegment(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.CreateSegmentError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.createSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.CreateSegmentError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSegment(request: Segments.DeleteSegmentRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.DeleteSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.deleteSegment({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132",
  });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.DeleteSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments
  .deleteSegment({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.deleteSegment(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.DeleteSegmentError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.deleteSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.DeleteSegmentError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSegmentHistoric(request: Segments.GetSegmentHistoricRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.GetSegmentHistoricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a Segment as it existed at the given point in time. Only segments with non-numeric SegmentIds are supported

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.getSegmentHistoric({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195",
    timestamp: 1752701788081,
  });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.GetSegmentHistoricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments
  .getSegmentHistoric({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195", timestamp: 1752701788081 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |
| <code>timestamp</code> | <code>number</code> | UTC milliseconds from the epoch |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.getSegmentHistoric(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.GetSegmentHistoricError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.getSegmentHistoric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.GetSegmentHistoricError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveSegment(request: Segments.RetrieveSegmentRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.RetrieveSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.retrieveSegment({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132",
  });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.RetrieveSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments
  .retrieveSegment({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195132" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.retrieveSegment(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.RetrieveSegmentError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.retrieveSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.RetrieveSegmentError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>segmentRevertToHistory(request: Segments.SegmentRevertToHistoryRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.SegmentRevertToHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revert a segment to how it looked at a specific point in time. Only segments with non-numeric SegmentIds are supported

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.segmentRevertToHistory({
    segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195",
    timestamp: 1752701788081,
  });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.SegmentRevertToHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments
  .segmentRevertToHistory({ segmentId: "1ab85f0e-3b5c-4a35-bc07-242c68a7d195", timestamp: 1752701788081 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |
| <code>timestamp</code> | <code>number</code> | UTC milliseconds from the epoch |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.segmentRevertToHistory(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.SegmentRevertToHistoryError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.segmentRevertToHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.SegmentRevertToHistoryError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSegment(request: Segments.UpdateSegmentRequest, options?: RequestOptions): ApiPromise&lt;RootSuccessDo, Segments.UpdateSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.segments.updateSegment({ segmentId: "some example string", body: {} });
  // TODO: Handle 'response' of type RootSuccessDo
} catch (err) {
  // TODO: Handle 'err' of type Segments.UpdateSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.segments
  .updateSegment({ segmentId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootSuccessDo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>string</code> | SegmentId |
| <code>body</code> | <code>[RootSuccessDo](src/models/root-success-do.ts)</code> | Segment Request Document Object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.segments.updateSegment(request)`

- **OnSuccess**: <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: throws <code>[Segments.UpdateSegmentError](src/resources/segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.segments.updateSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootSuccessDo, Segments.UpdateSegmentError&gt;</code>, with `result.value` of type <code>[RootSuccessDo](src/models/root-success-do.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SiteTrackingApi

> Source: [SiteTrackingApi](src/resources/site-tracking-api.ts)

<details>
<summary><code>enableDisableSiteTracking(request?: SiteTrackingApi.EnableDisableSiteTrackingRequest, options?: RequestOptions): ApiPromise&lt;SiteTrackingResponse, SiteTrackingApi.EnableDisableSiteTrackingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enable or disable site tracking

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.siteTrackingApi.enableDisableSiteTracking({
    body: { siteTracking: { enabled: true } },
  });
  // TODO: Handle 'response' of type SiteTrackingResponse
} catch (err) {
  // TODO: Handle 'err' of type SiteTrackingApi.EnableDisableSiteTrackingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.siteTrackingApi
  .enableDisableSiteTracking({ body: { siteTracking: { enabled: true } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SiteTrackingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SiteTrackingRequest](src/models/site-tracking-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.siteTrackingApi.enableDisableSiteTracking(request)`

- **OnSuccess**: <code>[SiteTrackingResponse](src/models/site-tracking-response.ts)</code>
- **OnError**: throws <code>[SiteTrackingApi.EnableDisableSiteTrackingError](src/resources/site-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.siteTrackingApi.enableDisableSiteTracking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SiteTrackingResponse, SiteTrackingApi.EnableDisableSiteTrackingError&gt;</code>, with `result.value` of type <code>[SiteTrackingResponse](src/models/site-tracking-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveSiteTrackingCode(options?: RequestOptions): ApiPromise&lt;unknown, SiteTrackingApi.RetrieveSiteTrackingCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get site tracking code

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.siteTrackingApi.retrieveSiteTrackingCode();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type SiteTrackingApi.RetrieveSiteTrackingCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.siteTrackingApi.retrieveSiteTrackingCode().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.siteTrackingApi.retrieveSiteTrackingCode()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[SiteTrackingApi.RetrieveSiteTrackingCodeError](src/resources/site-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.siteTrackingApi.retrieveSiteTrackingCode().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, SiteTrackingApi.RetrieveSiteTrackingCodeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveSiteTrackingStatus(options?: RequestOptions): ApiPromise&lt;SiteTrackingResponse, SiteTrackingApi.RetrieveSiteTrackingStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get site tracking status (enabled or disabled)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.siteTrackingApi.retrieveSiteTrackingStatus();
  // TODO: Handle 'response' of type SiteTrackingResponse
} catch (err) {
  // TODO: Handle 'err' of type SiteTrackingApi.RetrieveSiteTrackingStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.siteTrackingApi.retrieveSiteTrackingStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SiteTrackingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.siteTrackingApi.retrieveSiteTrackingStatus()`

- **OnSuccess**: <code>[SiteTrackingResponse](src/models/site-tracking-response.ts)</code>
- **OnError**: throws <code>[SiteTrackingApi.RetrieveSiteTrackingStatusError](src/resources/site-tracking-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.siteTrackingApi.retrieveSiteTrackingStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SiteTrackingResponse, SiteTrackingApi.RetrieveSiteTrackingStatusError&gt;</code>, with `result.value` of type <code>[SiteTrackingResponse](src/models/site-tracking-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>createANewTag(request?: Tags.CreateANewTagRequest, options?: RequestOptions): ApiPromise&lt;TagsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.createANewTag({
    body: { tag: { tag: "My Tag", tagType: "contact", description: "Description" } },
  });
  // TODO: Handle 'response' of type TagsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .createANewTag({ body: { tag: { tag: "My Tag", tagType: "contact", description: "Description" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TagsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.createANewTag(request)`

- **OnSuccess**: <code>[TagsResponse](src/models/tags-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.createANewTag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TagsResponse, ApiError&gt;</code>, with `result.value` of type <code>[TagsResponse](src/models/tags-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteATag(request: Tags.DeleteATagRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.DeleteATagError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.deleteATag({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.DeleteATagError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.deleteATag({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the tag to remove |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.deleteATag(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.DeleteATagError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.deleteATag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.DeleteATagError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveATag(request: Tags.RetrieveATagRequest, options?: RequestOptions): ApiPromise&lt;TagsResponseRetrieveATag, Tags.RetrieveATagError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.retrieveATag({ id: 1 });
  // TODO: Handle 'response' of type TagsResponseRetrieveATag
} catch (err) {
  // TODO: Handle 'err' of type Tags.RetrieveATagError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.retrieveATag({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TagsResponseRetrieveATag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the tag to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.retrieveATag(request)`

- **OnSuccess**: <code>[TagsResponseRetrieveATag](src/models/tags-response-retrieve-atag.ts)</code>
- **OnError**: throws <code>[Tags.RetrieveATagError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.retrieveATag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TagsResponseRetrieveATag, Tags.RetrieveATagError&gt;</code>, with `result.value` of type <code>[TagsResponseRetrieveATag](src/models/tags-response-retrieve-atag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveAllTags(request?: Tags.RetrieveAllTagsRequest, options?: RequestOptions): ApiPromise&lt;TagsResponseRetrieveAllTags, Tags.RetrieveAllTagsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.retrieveAllTags();
  // TODO: Handle 'response' of type TagsResponseRetrieveAllTags
} catch (err) {
  // TODO: Handle 'err' of type Tags.RetrieveAllTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.retrieveAllTags().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TagsResponseRetrieveAllTags
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>search?</code> | <code>string</code> | Filter by name of tag(s); "contains" operator is assumed. |
| <code>filtersSearchOperator?</code> | <code>string</code> | Filters tags by tag name according to the operator specified. Operators currently supported: `eq`, `neq`, `lt`, `lte`, `gt`, `gte`, `contains`, `starts_with` |
| <code>ordersSearch?</code> | <code>[OrdersSearch](src/models/orders-search.ts)</code> | Orders filtered results by weight, ascending order, or descending order. If `weight` is used, exact matches are returned first, followed by matches starting with what was filtered by, followed by the rest of the results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.retrieveAllTags(request)`

- **OnSuccess**: <code>[TagsResponseRetrieveAllTags](src/models/tags-response-retrieve-all-tags.ts)</code>
- **OnError**: throws <code>[Tags.RetrieveAllTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.retrieveAllTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TagsResponseRetrieveAllTags, Tags.RetrieveAllTagsError&gt;</code>, with `result.value` of type <code>[TagsResponseRetrieveAllTags](src/models/tags-response-retrieve-all-tags.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateATag(request: Tags.UpdateATagRequest, options?: RequestOptions): ApiPromise&lt;TagsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.updateATag({
    id: 1,
    body: { tag: { tag: "My Tag", tagType: "contact", description: "Description" } },
  });
  // TODO: Handle 'response' of type TagsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .updateATag({ id: 1, body: { tag: { tag: "My Tag", tagType: "contact", description: "Description" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TagsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the tag to update |
| <code>body?</code> | <code>[TagsRequestUpdateATag](src/models/tags-request-update-atag.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.updateATag(request)`

- **OnSuccess**: <code>[TagsResponse](src/models/tags-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tags.updateATag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TagsResponse, ApiError&gt;</code>, with `result.value` of type <code>[TagsResponse](src/models/tags-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tasks

> Source: [Tasks](src/resources/tasks.ts)

<details>
<summary><code>createATaskOutcome(request?: Tasks.CreateATaskOutcomeRequest, options?: RequestOptions): ApiPromise&lt;TaskOutcomesResponse, Tasks.CreateATaskOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new task outcome

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.createATaskOutcome();
  // TODO: Handle 'response' of type TaskOutcomesResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.CreateATaskOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.createATaskOutcome().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaskOutcomesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TaskOutcomesRequest](src/models/task-outcomes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.createATaskOutcome(request)`

- **OnSuccess**: <code>[TaskOutcomesResponse](src/models/task-outcomes-response.ts)</code>
- **OnError**: throws <code>[Tasks.CreateATaskOutcomeError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.createATaskOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaskOutcomesResponse, Tasks.CreateATaskOutcomeError&gt;</code>, with `result.value` of type <code>[TaskOutcomesResponse](src/models/task-outcomes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createATaskOutcome1(request?: Tasks.CreateATaskOutcome1Request, options?: RequestOptions): ApiPromise&lt;TasktypeOutcomeRelsResponse, Tasks.CreateATaskOutcome1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.createATaskOutcome1();
  // TODO: Handle 'response' of type TasktypeOutcomeRelsResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.CreateATaskOutcome1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.createATaskOutcome1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TasktypeOutcomeRelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TasktypeOutcomeRelsRequest](src/models/tasktype-outcome-rels-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.createATaskOutcome1(request)`

- **OnSuccess**: <code>[TasktypeOutcomeRelsResponse](src/models/tasktype-outcome-rels-response.ts)</code>
- **OnError**: throws <code>[Tasks.CreateATaskOutcome1Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.createATaskOutcome1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TasktypeOutcomeRelsResponse, Tasks.CreateATaskOutcome1Error&gt;</code>, with `result.value` of type <code>[TasktypeOutcomeRelsResponse](src/models/tasktype-outcome-rels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createATaskReminder(request?: Tasks.CreateATaskReminderRequest, options?: RequestOptions): ApiPromise&lt;unknown, Tasks.CreateATaskReminderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new task reminder

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.createATaskReminder();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Tasks.CreateATaskReminderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.createATaskReminder().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TaskNotificationsRequest](src/models/task-notifications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.createATaskReminder(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Tasks.CreateATaskReminderError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.createATaskReminder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Tasks.CreateATaskReminderError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteATaskOutcome(request: Tasks.DeleteATaskOutcomeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tasks.DeleteATaskOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing task outcome

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.deleteATaskOutcome({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tasks.DeleteATaskOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.deleteATaskOutcome({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Task outcome's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.deleteATaskOutcome(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tasks.DeleteATaskOutcomeError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.deleteATaskOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tasks.DeleteATaskOutcomeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteATaskTypeOutcomeRelation(request: Tasks.DeleteATaskTypeOutcomeRelationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tasks.DeleteATaskTypeOutcomeRelationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing task type - outcome relation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.deleteATaskTypeOutcomeRelation({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tasks.DeleteATaskTypeOutcomeRelationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.deleteATaskTypeOutcomeRelation({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Task type - outcome relation's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.deleteATaskTypeOutcomeRelation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tasks.DeleteATaskTypeOutcomeRelationError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.deleteATaskTypeOutcomeRelation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tasks.DeleteATaskTypeOutcomeRelationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllTaskOutcomes(request?: Tasks.ListAllTaskOutcomesRequest, options?: RequestOptions): ApiPromise&lt;TaskOutcomesResponseListAllTaskOutcomes, Tasks.ListAllTaskOutcomesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing task outcomes

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.listAllTaskOutcomes();
  // TODO: Handle 'response' of type TaskOutcomesResponseListAllTaskOutcomes
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListAllTaskOutcomesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.listAllTaskOutcomes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaskOutcomesResponseListAllTaskOutcomes
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersSentiment?</code> | <code>[FiltersSentiment](src/models/filters-sentiment.ts)</code> | 1 is for Negative, 2 is for Neutral and 3 is for Positive |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listAllTaskOutcomes(request)`

- **OnSuccess**: <code>[TaskOutcomesResponseListAllTaskOutcomes](src/models/task-outcomes-response-list-all-task-outcomes.ts)</code>
- **OnError**: throws <code>[Tasks.ListAllTaskOutcomesError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listAllTaskOutcomes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaskOutcomesResponseListAllTaskOutcomes, Tasks.ListAllTaskOutcomesError&gt;</code>, with `result.value` of type <code>[TaskOutcomesResponseListAllTaskOutcomes](src/models/task-outcomes-response-list-all-task-outcomes.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllTaskTypeOutcomeRelations(options?: RequestOptions): ApiPromise&lt;TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations, Tasks.ListAllTaskTypeOutcomeRelationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve all existing task type - outcome relations

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.listAllTaskTypeOutcomeRelations();
  // TODO: Handle 'response' of type TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListAllTaskTypeOutcomeRelationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.listAllTaskTypeOutcomeRelations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listAllTaskTypeOutcomeRelations()`

- **OnSuccess**: <code>[TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations](src/models/tasktype-outcome-rels-response-list-all-task-type-outcome-relations.ts)</code>
- **OnError**: throws <code>[Tasks.ListAllTaskTypeOutcomeRelationsError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listAllTaskTypeOutcomeRelations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations, Tasks.ListAllTaskTypeOutcomeRelationsError&gt;</code>, with `result.value` of type <code>[TasktypeOutcomeRelsResponseListAllTaskTypeOutcomeRelations](src/models/tasktype-outcome-rels-response-list-all-task-type-outcome-relations.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveATaskOutcome(request: Tasks.RetrieveATaskOutcomeRequest, options?: RequestOptions): ApiPromise&lt;TaskOutcomesResponseRetrieveATaskOutcome, Tasks.RetrieveATaskOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing task outcome

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.retrieveATaskOutcome({ id: 1 });
  // TODO: Handle 'response' of type TaskOutcomesResponseRetrieveATaskOutcome
} catch (err) {
  // TODO: Handle 'err' of type Tasks.RetrieveATaskOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.retrieveATaskOutcome({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaskOutcomesResponseRetrieveATaskOutcome
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Task outcome's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.retrieveATaskOutcome(request)`

- **OnSuccess**: <code>[TaskOutcomesResponseRetrieveATaskOutcome](src/models/task-outcomes-response-retrieve-atask-outcome.ts)</code>
- **OnError**: throws <code>[Tasks.RetrieveATaskOutcomeError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.retrieveATaskOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaskOutcomesResponseRetrieveATaskOutcome, Tasks.RetrieveATaskOutcomeError&gt;</code>, with `result.value` of type <code>[TaskOutcomesResponseRetrieveATaskOutcome](src/models/task-outcomes-response-retrieve-atask-outcome.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveATaskTypeOutcomeRelation(request: Tasks.RetrieveATaskTypeOutcomeRelationRequest, options?: RequestOptions): ApiPromise&lt;TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation, Tasks.RetrieveATaskTypeOutcomeRelationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing task type - outcome relation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.retrieveATaskTypeOutcomeRelation({ id: 1 });
  // TODO: Handle 'response' of type TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation
} catch (err) {
  // TODO: Handle 'err' of type Tasks.RetrieveATaskTypeOutcomeRelationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.retrieveATaskTypeOutcomeRelation({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Task type - outcome relation's id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.retrieveATaskTypeOutcomeRelation(request)`

- **OnSuccess**: <code>[TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation](src/models/tasktype-outcome-rels-response-retrieve-atask-type-outcome-relation.ts)</code>
- **OnError**: throws <code>[Tasks.RetrieveATaskTypeOutcomeRelationError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.retrieveATaskTypeOutcomeRelation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation, Tasks.RetrieveATaskTypeOutcomeRelationError&gt;</code>, with `result.value` of type <code>[TasktypeOutcomeRelsResponseRetrieveATaskTypeOutcomeRelation](src/models/tasktype-outcome-rels-response-retrieve-atask-type-outcome-relation.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateATaskOutcome(request: Tasks.UpdateATaskOutcomeRequest, options?: RequestOptions): ApiPromise&lt;TaskOutccomesResponse, Tasks.UpdateATaskOutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing task outcome

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.updateATaskOutcome({ id: 1 });
  // TODO: Handle 'response' of type TaskOutccomesResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.UpdateATaskOutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.updateATaskOutcome({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TaskOutccomesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Task outcome's id |
| <code>body?</code> | <code>[TaskOutccomesRequest](src/models/task-outccomes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.updateATaskOutcome(request)`

- **OnSuccess**: <code>[TaskOutccomesResponse](src/models/task-outccomes-response.ts)</code>
- **OnError**: throws <code>[Tasks.UpdateATaskOutcomeError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.updateATaskOutcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TaskOutccomesResponse, Tasks.UpdateATaskOutcomeError&gt;</code>, with `result.value` of type <code>[TaskOutccomesResponse](src/models/task-outccomes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateATaskOutcome1(request: Tasks.UpdateATaskOutcome1Request, options?: RequestOptions): ApiPromise&lt;TasktypeOutcomeRelsResponseUpdateATaskOutcome1, Tasks.UpdateATaskOutcome1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing task type

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.updateATaskOutcome1({ id: 1, body: {} });
  // TODO: Handle 'response' of type TasktypeOutcomeRelsResponseUpdateATaskOutcome1
} catch (err) {
  // TODO: Handle 'err' of type Tasks.UpdateATaskOutcome1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.updateATaskOutcome1({ id: 1, body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TasktypeOutcomeRelsResponseUpdateATaskOutcome1
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Task type - outcome relation's id |
| <code>body?</code> | <code>[TasktypeOutcomeRelsRequestUpdateATaskOutcome1](src/models/tasktype-outcome-rels-request-update-atask-outcome1.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.updateATaskOutcome1(request)`

- **OnSuccess**: <code>[TasktypeOutcomeRelsResponseUpdateATaskOutcome1](src/models/tasktype-outcome-rels-response-update-atask-outcome1.ts)</code>
- **OnError**: throws <code>[Tasks.UpdateATaskOutcome1Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.updateATaskOutcome1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TasktypeOutcomeRelsResponseUpdateATaskOutcome1, Tasks.UpdateATaskOutcome1Error&gt;</code>, with `result.value` of type <code>[TasktypeOutcomeRelsResponseUpdateATaskOutcome1](src/models/tasktype-outcome-rels-response-update-atask-outcome1.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TemplateApi

> Source: [TemplateApi](src/resources/template-api.ts)

<details>
<summary><code>createShareableCampaignTemplateLink(request?: TemplateApi.CreateShareableCampaignTemplateLinkRequest, options?: RequestOptions): ApiPromise&lt;TemplateShareResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a shareable link to a campaign template

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templateApi.createShareableCampaignTemplateLink();
  // TODO: Handle 'response' of type TemplateShareResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templateApi.createShareableCampaignTemplateLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplateShareResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>apiKey?</code> | <code>string</code> | ActiveCampaign Account API Key |
| <code>id?</code> | <code>number</code> | The id of the campaign template to be shared |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templateApi.createShareableCampaignTemplateLink(request)`

- **OnSuccess**: <code>[TemplateShareResponse](src/models/unions/template-share-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templateApi.createShareableCampaignTemplateLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplateShareResponse, ApiError&gt;</code>, with `result.value` of type <code>[TemplateShareResponse](src/models/unions/template-share-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Templates

> Source: [Templates](src/resources/templates.ts)

<details>
<summary><code>deleteWhatsAppTemplate(request: Templates.DeleteWhatsAppTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a WhatsApp Template by Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.templates.deleteWhatsAppTemplate({ id: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .deleteWhatsAppTemplate({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.deleteWhatsAppTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.deleteWhatsAppTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWhatsAppTemplate(request: Templates.GetWhatsAppTemplateRequest, options?: RequestOptions): ApiPromise&lt;WhatsAppTemplateRead, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a WhatsApp Template by Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.getWhatsAppTemplate({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type WhatsAppTemplateRead
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .getWhatsAppTemplate({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhatsAppTemplateRead
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getWhatsAppTemplate(request)`

- **OnSuccess**: <code>[WhatsAppTemplateRead](src/models/whats-app-template-read.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.getWhatsAppTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhatsAppTemplateRead, ApiError&gt;</code>, with `result.value` of type <code>[WhatsAppTemplateRead](src/models/whats-app-template-read.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWhatsAppTemplates(request?: Templates.ListWhatsAppTemplatesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedWhatsAppTemplateSimpleReadList, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists WhatsApp Templates. You can search with the `name` and `status` fields using the `?seach=my-template-name` query parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listWhatsAppTemplates();
  // TODO: Handle 'response' of type PaginatedWhatsAppTemplateSimpleReadList
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.listWhatsAppTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedWhatsAppTemplateSimpleReadList
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>[CategoryActivecampaignTemplatesApi](src/models/category-activecampaign-templates-api.ts)</code> | * `ACCOUNT_UPDATE` - Account Update<br>* `PAYMENT_UPDATE` - Payment Update<br>* `PERSONAL_FINANCE_UPDATE` - Personal Finance Update<br>* `SHIPPING_UPDATE` - Shipping Update<br>* `RESERVATION_UPDATE` - Reservation Update<br>* `ISSUE_RESOLUTION` - Issue Resolution<br>* `APPOINTMENT_UPDATE` - Appointment Update<br>* `TRANSPORTATION_UPDATE` - Transportation Update<br>* `TICKET_UPDATE` - Ticket Update<br>* `ALERT_UPDATE` - Alert Update<br>* `AUTO_REPLY` - Auto Reply<br>* `TRANSACTIONAL` - Transactional<br>* `MARKETING` - Marketing<br>* `OTP` - Otp<br>* `AUTHENTICATION` - Authentication<br>* `UTILITY` - Utility |
| <code>categoryIn?</code> | <code>string[]</code> | Multiple values may be separated by commas. |
| <code>channel?</code> | <code>number</code> | - |
| <code>channelIn?</code> | <code>number[]</code> | Multiple values may be separated by commas. |
| <code>ordering?</code> | <code>string</code> | Which field to use when ordering the results. |
| <code>page?</code> | <code>number</code> | A page number within the paginated result set. |
| <code>pageSize?</code> | <code>number</code> | Number of results to return per page. |
| <code>search?</code> | <code>string</code> | A search term. |
| <code>status?</code> | <code>[StatusActivecampaignTemplatesApi](src/models/status-activecampaign-templates-api.ts)</code> | * `draft` - Draft<br>* `approved` - Approved<br>* `in_appeal` - In Appeal<br>* `pending` - Pending<br>* `rejected` - Rejected<br>* `pending_deletion` - Pending Deletion<br>* `deleted` - Deleted<br>* `disabled` - Disabled<br>* `submitted` - Submitted |
| <code>statusIn?</code> | <code>string[]</code> | Multiple values may be separated by commas. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listWhatsAppTemplates(request)`

- **OnSuccess**: <code>[PaginatedWhatsAppTemplateSimpleReadList](src/models/paginated-whats-app-template-simple-read-list.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.listWhatsAppTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedWhatsAppTemplateSimpleReadList, ApiError&gt;</code>, with `result.value` of type <code>[PaginatedWhatsAppTemplateSimpleReadList](src/models/paginated-whats-app-template-simple-read-list.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendAWhatsAppTemplateMessage(request: Templates.SendAWhatsAppTemplateMessageRequest, options?: RequestOptions): ApiPromise&lt;WhatsAppTemplateSendPublicResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a single WhatsApp message: select a template to use and call our endpoint with the recipient phone number and the variables the template needs. That's it!

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.sendAWhatsAppTemplateMessage({
    id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1",
    phone: "some example string",
  });
  // TODO: Handle 'response' of type WhatsAppTemplateSendPublicResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .sendAWhatsAppTemplateMessage({ id: "a3ff7ee5-0c11-49e2-a0d6-7e316626f7b1", phone: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhatsAppTemplateSendPublicResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Template Id |
| <code>phone</code> | <code>string</code> | The phone number to send the WhatsApp Template to. |
| <code>variables?</code> | <code>string[]</code> | An array of variables to be used in the WhatsApp Template. Variables are taken in order HEADER, BODY and BUTTONs. (e.g. position 0 corresponds to the HEADER (if it exists) or variable {{1}}, position 1 to variable {{2}} and so on. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.sendAWhatsAppTemplateMessage(request)`

- **OnSuccess**: <code>[WhatsAppTemplateSendPublicResponse](src/models/whats-app-template-send-public-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.sendAWhatsAppTemplateMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhatsAppTemplateSendPublicResponse, ApiError&gt;</code>, with `result.value` of type <code>[WhatsAppTemplateSendPublicResponse](src/models/whats-app-template-send-public-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>channelsWhatsappTemplateUpdate(request: Templates.ChannelsWhatsappTemplateUpdateRequest, options?: RequestOptions): ApiPromise&lt;WhatsAppTemplateRead, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a WhatsApp Template by Id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.channelsWhatsappTemplateUpdate({
    idTemplate: "00000000-0000-0000-0000-000000000000",
    name: "some example string",
    language: LanguageEnum.Af,
    id: "00000000-0000-0000-0000-000000000000",
    category: CategoryEnum.AccountUpdate,
    channel: { id: 1, channelId: "some example string" },
  });
  // TODO: Handle 'response' of type WhatsAppTemplateRead
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates
  .channelsWhatsappTemplateUpdate({
    idTemplate: "00000000-0000-0000-0000-000000000000",
    name: "some example string",
    language: LanguageEnum.Af,
    id: "00000000-0000-0000-0000-000000000000",
    category: CategoryEnum.AccountUpdate,
    channel: { id: 1, channelId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhatsAppTemplateRead
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idTemplate</code> | <code>string</code> | - |
| <code>name</code> | <code>string</code> | - |
| <code>language</code> | <code>[LanguageEnum](src/models/language-enum.ts)</code> | * `af` - Afrikaans<br>* `sq` - Albanian<br>* `ar` - Arabic<br>* `az` - Azerbaijani<br>* `bn` - Bengali<br>* `bg` - Bulgarian<br>* `ca` - Catalan<br>* `zh_CN` - Chinese (CHN)<br>* `zh_HK` - Chinese (HKG)<br>* `zh_TW` - Chinese (TAI)<br>* `hr` - Croatian<br>* `cs` - Czech<br>* `da` - Danish<br>* `nl` - Dutch<br>* `en` - English<br>* `en_GB` - English (UK)<br>* `en_US` - English (US)<br>* `et` - Estonian<br>* `fil` - Filipino<br>* `fi` - Finnish<br>* `fr` - French<br>* `ka` - Georgian<br>* `de` - German<br>* `el` - Greek<br>* `gu` - Gujarati<br>* `ha` - Hausa<br>* `he` - Hebrew<br>* `hi` - Hindi<br>* `hu` - Hungarian<br>* `id` - Indonesian<br>* `ga` - Irish<br>* `it` - Italian<br>* `ja` - Japanese<br>* `kn` - Kannada<br>* `kk` - Kazakh<br>* `rw_RW` - Kinyarwanda<br>* `ko` - Korean<br>* `ky_KG` - Kyrgyz (Kyrgyzstan)<br>* `lo` - Lao<br>* `lv` - Latvian<br>* `lt` - Lithuanian<br>* `mk` - Macedonian<br>* `ms` - Malay<br>* `ml` - Malayalam<br>* `mr` - Marathi<br>* `nb` - Norwegian<br>* `fa` - Persian<br>* `pl` - Polish<br>* `pt_BR` - Portuguese (BR)<br>* `pt_PT` - Portuguese (POR)<br>* `pa` - Punjabi<br>* `ro` - Romanian<br>* `ru` - Russian<br>* `sr` - Serbian<br>* `sk` - Slovak<br>* `sl` - Slovenian<br>* `es` - Spanish<br>* `es_AR` - Spanish (ARG)<br>* `es_ES` - Spanish (SPA)<br>* `es_MX` - Spanish (MEX)<br>* `sw` - Swahili<br>* `sv` - Swedish<br>* `ta` - Tamil<br>* `te` - Telugu<br>* `th` - Thai<br>* `tr` - Turkish<br>* `uk` - Ukrainian<br>* `ur` - Urdu<br>* `uz` - Uzbek<br>* `vi` - Vietnamese<br>* `zu` - Zulu |
| <code>id</code> | <code>string</code> | The UUID of the WhatsApp Template to be sent. |
| <code>category</code> | <code>[CategoryEnum](src/models/category-enum.ts)</code> | * `ACCOUNT_UPDATE` - Account Update<br>* `PAYMENT_UPDATE` - Payment Update<br>* `PERSONAL_FINANCE_UPDATE` - Personal Finance Update<br>* `SHIPPING_UPDATE` - Shipping Update<br>* `RESERVATION_UPDATE` - Reservation Update<br>* `ISSUE_RESOLUTION` - Issue Resolution<br>* `APPOINTMENT_UPDATE` - Appointment Update<br>* `TRANSPORTATION_UPDATE` - Transportation Update<br>* `TICKET_UPDATE` - Ticket Update<br>* `ALERT_UPDATE` - Alert Update<br>* `AUTO_REPLY` - Auto Reply<br>* `TRANSACTIONAL` - Transactional<br>* `MARKETING` - Marketing<br>* `OTP` - Otp<br>* `AUTHENTICATION` - Authentication<br>* `UTILITY` - Utility |
| <code>channel</code> | <code>[SimpleChannel](src/models/simple-channel.ts)</code> | The ID of the WhatsApp Channel that the WhatsApp Template is for. |
| <code>components?</code> | <code>Uint8Array</code> | - |
| <code>status?</code> | <code>[WhatsAppTemplateStatusEnum](src/models/whats-app-template-status-enum.ts)</code> | * `draft` - Draft<br>* `approved` - Approved<br>* `in_appeal` - In Appeal<br>* `pending` - Pending<br>* `rejected` - Rejected<br>* `pending_deletion` - Pending Deletion<br>* `deleted` - Deleted<br>* `disabled` - Disabled<br>* `submitted` - Submitted |
| <code>rejectedReason?</code> | <code>string</code> | - |
| <code>isDeleted?</code> | <code>boolean</code> | - |
| <code>isSample?</code> | <code>boolean</code> | - |
| <code>showInSandbox?</code> | <code>boolean</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.channelsWhatsappTemplateUpdate(request)`

- **OnSuccess**: <code>[WhatsAppTemplateRead](src/models/whats-app-template-read.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.channelsWhatsappTemplateUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhatsAppTemplateRead, ApiError&gt;</code>, with `result.value` of type <code>[WhatsAppTemplateRead](src/models/whats-app-template-read.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveATemplate(request: Templates.RetrieveATemplateRequest, options?: RequestOptions): ApiPromise&lt;TemplatesResponse, Templates.RetrieveATemplateError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.retrieveATemplate({ id: 1 });
  // TODO: Handle 'response' of type TemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Templates.RetrieveATemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.retrieveATemplate({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the template to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.retrieveATemplate(request)`

- **OnSuccess**: <code>[TemplatesResponse](src/models/templates-response.ts)</code>
- **OnError**: throws <code>[Templates.RetrieveATemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.retrieveATemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TemplatesResponse, Templates.RetrieveATemplateError&gt;</code>, with `result.value` of type <code>[TemplatesResponse](src/models/templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Users

> Source: [Users](src/resources/users.ts)

<details>
<summary><code>createUser(request?: Users.CreateUserRequest, options?: RequestOptions): ApiPromise&lt;UsersResponse, Users.CreateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new user

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.createUser({
    body: {
      user: {
        username: "jdoe",
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        group: 4,
        password: "myPa$$w0rd",
      },
    },
  });
  // TODO: Handle 'response' of type UsersResponse
} catch (err) {
  // TODO: Handle 'err' of type Users.CreateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .createUser({
    body: {
      user: {
        username: "jdoe",
        email: "johndoe@example.com",
        firstName: "John",
        lastName: "Doe",
        group: 4,
        password: "myPa$$w0rd",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UsersRequest](src/models/users-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.createUser(request)`

- **OnSuccess**: <code>[UsersResponse](src/models/users-response.ts)</code>
- **OnError**: throws <code>[Users.CreateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.createUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersResponse, Users.CreateUserError&gt;</code>, with `result.value` of type <code>[UsersResponse](src/models/users-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUser(request: Users.DeleteUserRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Users.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing user

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.deleteUser({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Users.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.deleteUser({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the user you wish to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.deleteUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Users.DeleteUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Users.DeleteUserError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUser(request: Users.GetUserRequest, options?: RequestOptions): ApiPromise&lt;UsersResponseGetUser, Users.GetUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing user

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.getUser({ id: 1 });
  // TODO: Handle 'response' of type UsersResponseGetUser
} catch (err) {
  // TODO: Handle 'err' of type Users.GetUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.getUser({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersResponseGetUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the user you want to view |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.getUser(request)`

- **OnSuccess**: <code>[UsersResponseGetUser](src/models/users-response-get-user.ts)</code>
- **OnError**: throws <code>[Users.GetUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.getUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersResponseGetUser, Users.GetUserError&gt;</code>, with `result.value` of type <code>[UsersResponseGetUser](src/models/users-response-get-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserEmail(request: Users.GetUserEmailRequest, options?: RequestOptions): ApiPromise&lt;UsersEmailResponse, Users.GetUserEmailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing user by looking up their email address

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.getUserEmail({ email: "some example string" });
  // TODO: Handle 'response' of type UsersEmailResponse
} catch (err) {
  // TODO: Handle 'err' of type Users.GetUserEmailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.getUserEmail({ email: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersEmailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>email</code> | <code>string</code> | Email address of the user you want to view |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.getUserEmail(request)`

- **OnSuccess**: <code>[UsersEmailResponse](src/models/users-email-response.ts)</code>
- **OnError**: throws <code>[Users.GetUserEmailError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.getUserEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersEmailResponse, Users.GetUserEmailError&gt;</code>, with `result.value` of type <code>[UsersEmailResponse](src/models/users-email-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserLoggedin(options?: RequestOptions): ApiPromise&lt;UsersMeResponse, Users.GetUserLoggedinError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve the logged-in user

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.getUserLoggedin();
  // TODO: Handle 'response' of type UsersMeResponse
} catch (err) {
  // TODO: Handle 'err' of type Users.GetUserLoggedinError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.getUserLoggedin().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersMeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.getUserLoggedin()`

- **OnSuccess**: <code>[UsersMeResponse](src/models/users-me-response.ts)</code>
- **OnError**: throws <code>[Users.GetUserLoggedinError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.getUserLoggedin().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersMeResponse, Users.GetUserLoggedinError&gt;</code>, with `result.value` of type <code>[UsersMeResponse](src/models/users-me-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserUsername(request: Users.GetUserUsernameRequest, options?: RequestOptions): ApiPromise&lt;UsersUsernameResponse, Users.GetUserUsernameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing user by looking up their username

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.getUserUsername({ username: "some example string" });
  // TODO: Handle 'response' of type UsersUsernameResponse
} catch (err) {
  // TODO: Handle 'err' of type Users.GetUserUsernameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.getUserUsername({ username: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersUsernameResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>username</code> | <code>string</code> | Username of the user you want to view |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.getUserUsername(request)`

- **OnSuccess**: <code>[UsersUsernameResponse](src/models/users-username-response.ts)</code>
- **OnError**: throws <code>[Users.GetUserUsernameError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.getUserUsername(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersUsernameResponse, Users.GetUserUsernameError&gt;</code>, with `result.value` of type <code>[UsersUsernameResponse](src/models/users-username-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllUsers(options?: RequestOptions): ApiPromise&lt;UsersResponseListAllUsers, Users.ListAllUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all existing users

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.listAllUsers();
  // TODO: Handle 'response' of type UsersResponseListAllUsers
} catch (err) {
  // TODO: Handle 'err' of type Users.ListAllUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.listAllUsers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersResponseListAllUsers
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.listAllUsers()`

- **OnSuccess**: <code>[UsersResponseListAllUsers](src/models/users-response-list-all-users.ts)</code>
- **OnError**: throws <code>[Users.ListAllUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.listAllUsers().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersResponseListAllUsers, Users.ListAllUsersError&gt;</code>, with `result.value` of type <code>[UsersResponseListAllUsers](src/models/users-response-list-all-users.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUser(request: Users.UpdateUserRequest, options?: RequestOptions): ApiPromise&lt;UsersResponseUpdateUser, Users.UpdateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing user

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.updateUser({ id: 1 });
  // TODO: Handle 'response' of type UsersResponseUpdateUser
} catch (err) {
  // TODO: Handle 'err' of type Users.UpdateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.updateUser({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UsersResponseUpdateUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | ID of the user |
| <code>body?</code> | <code>[UsersRequestUpdateUser](src/models/users-request-update-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.updateUser(request)`

- **OnSuccess**: <code>[UsersResponseUpdateUser](src/models/users-response-update-user.ts)</code>
- **OnError**: throws <code>[Users.UpdateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.updateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UsersResponseUpdateUser, Users.UpdateUserError&gt;</code>, with `result.value` of type <code>[UsersResponseUpdateUser](src/models/users-response-update-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>createWebhook(request?: Webhooks.CreateWebhookRequest, options?: RequestOptions): ApiPromise&lt;WebhooksResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new webhook

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhook({
    body: {
      webhook: {
        name: "My Hook",
        url: "http://example.com/my-hook",
        events: ["subscribe", "unsubscribe", "sent"],
        sources: ["public", "system"],
      },
    },
  });
  // TODO: Handle 'response' of type WebhooksResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .createWebhook({
    body: {
      webhook: {
        name: "My Hook",
        url: "http://example.com/my-hook",
        events: ["subscribe", "unsubscribe", "sent"],
        sources: ["public", "system"],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhooksResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[WebhooksRequest](src/models/webhooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhook(request)`

- **OnSuccess**: <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.webhooks.createWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhooksResponse, ApiError&gt;</code>, with `result.value` of type <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing webhook

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.deleteWebhook({ id: 1 });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.deleteWebhook({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The webhook id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.deleteWebhook(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.webhooks.deleteWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAListOfWebhookEvents(options?: RequestOptions): ApiPromise&lt;WebhookEventsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all available webhook events

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getAListOfWebhookEvents();
  // TODO: Handle 'response' of type WebhookEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getAListOfWebhookEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhookEventsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getAListOfWebhookEvents()`

- **OnSuccess**: <code>[WebhookEventsResponse](src/models/webhook-events-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.webhooks.getAListOfWebhookEvents().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhookEventsResponse, ApiError&gt;</code>, with `result.value` of type <code>[WebhookEventsResponse](src/models/webhook-events-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAListOfWebhooks(request?: Webhooks.GetAListOfWebhooksRequest, options?: RequestOptions): ApiPromise&lt;unknown, Webhooks.GetAListOfWebhooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all existing webhooks

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getAListOfWebhooks();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetAListOfWebhooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getAListOfWebhooks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filtersName?</code> | <code>string</code> | Filter by webhook name |
| <code>filtersUrl?</code> | <code>string</code> | Filter by webhook url |
| <code>filtersListid?</code> | <code>string</code> | Filter by webhook's associated list |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getAListOfWebhooks(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Webhooks.GetAListOfWebhooksError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getAListOfWebhooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Webhooks.GetAListOfWebhooksError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise&lt;WebhooksResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve an existing webhook

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhook({ id: 1 });
  // TODO: Handle 'response' of type WebhooksResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getWebhook({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhooksResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhook(request)`

- **OnSuccess**: <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.webhooks.getWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhooksResponse, ApiError&gt;</code>, with `result.value` of type <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhook(request: Webhooks.UpdateWebhookRequest, options?: RequestOptions): ApiPromise&lt;WebhooksResponse, Webhooks.UpdateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing webhook

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.updateWebhook({
    id: 1,
    body: {
      webhook: {
        name: "My Hook",
        url: "http://example.com/my-hook",
        events: ["subscribe", "unsubscribe", "sent"],
        sources: ["public", "system"],
      },
    },
  });
  // TODO: Handle 'response' of type WebhooksResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UpdateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .updateWebhook({
    id: 1,
    body: {
      webhook: {
        name: "My Hook",
        url: "http://example.com/my-hook",
        events: ["subscribe", "unsubscribe", "sent"],
        sources: ["public", "system"],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WebhooksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | The webhook id |
| <code>body?</code> | <code>[WebhooksRequestUpdateWebhook](src/models/webhooks-request-update-webhook.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.updateWebhook(request)`

- **OnSuccess**: <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: throws <code>[Webhooks.UpdateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.updateWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WebhooksResponse, Webhooks.UpdateWebhookError&gt;</code>, with `result.value` of type <code>[WebhooksResponse](src/models/webhooks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActivecampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

