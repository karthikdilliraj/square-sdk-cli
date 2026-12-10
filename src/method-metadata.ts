/**
 * method-metadata.ts - GENERATED FILE, DO NOT EDIT.
 *
 * Field metadata for common Payments, Customers and Catalog methods, generated
 * from the installed Square SDK declarations by scripts/generate-metadata.ts.
 * Regenerate after upgrading the SDK: bun run generate:metadata
 */

export interface FieldMetadata {
  name: string;
  type: string;
  required: boolean;
  enum?: string[];
  description?: string;
  fields?: FieldMetadata[];
}

export interface MethodMetadata {
  namespace: string;
  method: string;
  description: string;
  fields: FieldMetadata[];
  example?: unknown;
}

/** Keyed by "<namespace path> <method>", e.g. "payments create". */
export const METHOD_METADATA: Record<string, MethodMetadata> = {
  "payments list": {
    "namespace": "payments",
    "method": "list",
    "description": "Retrieves a list of payments taken by the account making the request.",
    "fields": [
      {
        "name": "beginTime",
        "type": "string",
        "required": false,
        "description": "Indicates the start of the time range to retrieve payments for, in RFC 3339 format."
      },
      {
        "name": "endTime",
        "type": "string",
        "required": false,
        "description": "Indicates the end of the time range to retrieve payments for, in RFC 3339 format."
      },
      {
        "name": "sortOrder",
        "type": "string",
        "required": false,
        "description": "The order in which results are listed by `ListPaymentsRequest.sort_field`: - `ASC` - Oldest to newest."
      },
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "A pagination cursor returned by a previous call to this endpoint."
      },
      {
        "name": "locationId",
        "type": "string",
        "required": false,
        "description": "Limit results to the location supplied."
      },
      {
        "name": "total",
        "type": "integer",
        "required": false,
        "description": "The exact amount in the `total_money` for a payment."
      },
      {
        "name": "last4",
        "type": "string",
        "required": false,
        "description": "The last four digits of a payment card."
      },
      {
        "name": "cardBrand",
        "type": "string",
        "required": false,
        "description": "The brand of the payment card (for example, VISA)."
      },
      {
        "name": "limit",
        "type": "number",
        "required": false,
        "description": "The maximum number of results to be returned in a single page."
      },
      {
        "name": "isOfflinePayment",
        "type": "boolean",
        "required": false,
        "description": "Whether the payment was taken offline or not."
      },
      {
        "name": "offlineBeginTime",
        "type": "string",
        "required": false,
        "description": "Indicates the start of the time range for which to retrieve offline payments, in RFC 3339 format for timestamps."
      },
      {
        "name": "offlineEndTime",
        "type": "string",
        "required": false,
        "description": "Indicates the end of the time range for which to retrieve offline payments, in RFC 3339 format for timestamps."
      },
      {
        "name": "updatedAtBeginTime",
        "type": "string",
        "required": false,
        "description": "Indicates the start of the time range to retrieve payments for, in RFC 3339 format."
      },
      {
        "name": "updatedAtEndTime",
        "type": "string",
        "required": false,
        "description": "Indicates the end of the time range to retrieve payments for, in RFC 3339 format."
      },
      {
        "name": "sortField",
        "type": "string",
        "required": false,
        "enum": [
          "CREATED_AT",
          "OFFLINE_CREATED_AT",
          "UPDATED_AT"
        ],
        "description": "The field used to sort results by."
      }
    ],
    "example": {
      "beginTime": "begin_time",
      "endTime": "end_time",
      "sortOrder": "sort_order",
      "cursor": "cursor",
      "locationId": "location_id",
      "total": 1000000,
      "last4": "last_4",
      "cardBrand": "card_brand",
      "limit": 1,
      "isOfflinePayment": true,
      "offlineBeginTime": "offline_begin_time",
      "offlineEndTime": "offline_end_time",
      "updatedAtBeginTime": "updated_at_begin_time",
      "updatedAtEndTime": "updated_at_end_time",
      "sortField": "CREATED_AT"
    }
  },
  "payments create": {
    "namespace": "payments",
    "method": "create",
    "description": "Creates a payment using the provided source.",
    "fields": [
      {
        "name": "sourceId",
        "type": "string",
        "required": true,
        "description": "The ID for the source of funds for this payment."
      },
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": true,
        "description": "A unique string that identifies this `CreatePayment` request."
      },
      {
        "name": "amountMoney",
        "type": "Money",
        "required": false,
        "description": "The amount of money to accept for this payment, not including `tip_money`.",
        "fields": [
          {
            "name": "amount",
            "type": "integer",
            "required": false,
            "description": "The amount of money, in the smallest denomination of the currency indicated by `currency`."
          },
          {
            "name": "currency",
            "type": "string",
            "required": false,
            "enum": [
              "UNKNOWN_CURRENCY",
              "AED",
              "AFN",
              "ALL",
              "AMD",
              "ANG",
              "AOA",
              "ARS",
              "AUD",
              "AWG",
              "AZN",
              "BAM",
              "BBD",
              "BDT",
              "BGN",
              "BHD",
              "BIF",
              "BMD",
              "BND",
              "BOB",
              "BOV",
              "BRL",
              "BSD",
              "BTN",
              "BWP",
              "BYR",
              "BZD",
              "CAD",
              "CDF",
              "CHE",
              "CHF",
              "CHW",
              "CLF",
              "CLP",
              "CNY",
              "COP",
              "COU",
              "CRC",
              "CUC",
              "CUP",
              "CVE",
              "CZK",
              "DJF",
              "DKK",
              "DOP",
              "DZD",
              "EGP",
              "ERN",
              "ETB",
              "EUR",
              "FJD",
              "FKP",
              "GBP",
              "GEL",
              "GHS",
              "GIP",
              "GMD",
              "GNF",
              "GTQ",
              "GYD",
              "HKD",
              "HNL",
              "HRK",
              "HTG",
              "HUF",
              "IDR",
              "ILS",
              "INR",
              "IQD",
              "IRR",
              "ISK",
              "JMD",
              "JOD",
              "JPY",
              "KES",
              "KGS",
              "KHR",
              "KMF",
              "KPW",
              "KRW",
              "KWD",
              "KYD",
              "KZT",
              "LAK",
              "LBP",
              "LKR",
              "LRD",
              "LSL",
              "LTL",
              "LVL",
              "LYD",
              "MAD",
              "MDL",
              "MGA",
              "MKD",
              "MMK",
              "MNT",
              "MOP",
              "MRO",
              "MUR",
              "MVR",
              "MWK",
              "MXN",
              "MXV",
              "MYR",
              "MZN",
              "NAD",
              "NGN",
              "NIO",
              "NOK",
              "NPR",
              "NZD",
              "OMR",
              "PAB",
              "PEN",
              "PGK",
              "PHP",
              "PKR",
              "PLN",
              "PYG",
              "QAR",
              "RON",
              "RSD",
              "RUB",
              "RWF",
              "SAR",
              "SBD",
              "SCR",
              "SDG",
              "SEK",
              "SGD",
              "SHP",
              "SLL",
              "SLE",
              "SOS",
              "SRD",
              "SSP",
              "STD",
              "SVC",
              "SYP",
              "SZL",
              "THB",
              "TJS",
              "TMT",
              "TND",
              "TOP",
              "TRY",
              "TTD",
              "TWD",
              "TZS",
              "UAH",
              "UGX",
              "USD",
              "USN",
              "USS",
              "UYI",
              "UYU",
              "UZS",
              "VEF",
              "VND",
              "VUV",
              "WST",
              "XAF",
              "XAG",
              "XAU",
              "XBA",
              "XBB",
              "XBC",
              "XBD",
              "XCD",
              "XDR",
              "XOF",
              "XPD",
              "XPF",
              "XPT",
              "XTS",
              "XXX",
              "YER",
              "ZAR",
              "ZMK",
              "ZMW",
              "BTC",
              "XUS"
            ],
            "description": "The type of currency, in __ISO 4217 format__."
          }
        ]
      },
      {
        "name": "tipMoney",
        "type": "Money",
        "required": false,
        "description": "The amount designated as a tip, in addition to `amount_money`.",
        "fields": [
          {
            "name": "amount",
            "type": "integer",
            "required": false,
            "description": "The amount of money, in the smallest denomination of the currency indicated by `currency`."
          },
          {
            "name": "currency",
            "type": "string",
            "required": false,
            "enum": [
              "UNKNOWN_CURRENCY",
              "AED",
              "AFN",
              "ALL",
              "AMD",
              "ANG",
              "AOA",
              "ARS",
              "AUD",
              "AWG",
              "AZN",
              "BAM",
              "BBD",
              "BDT",
              "BGN",
              "BHD",
              "BIF",
              "BMD",
              "BND",
              "BOB",
              "BOV",
              "BRL",
              "BSD",
              "BTN",
              "BWP",
              "BYR",
              "BZD",
              "CAD",
              "CDF",
              "CHE",
              "CHF",
              "CHW",
              "CLF",
              "CLP",
              "CNY",
              "COP",
              "COU",
              "CRC",
              "CUC",
              "CUP",
              "CVE",
              "CZK",
              "DJF",
              "DKK",
              "DOP",
              "DZD",
              "EGP",
              "ERN",
              "ETB",
              "EUR",
              "FJD",
              "FKP",
              "GBP",
              "GEL",
              "GHS",
              "GIP",
              "GMD",
              "GNF",
              "GTQ",
              "GYD",
              "HKD",
              "HNL",
              "HRK",
              "HTG",
              "HUF",
              "IDR",
              "ILS",
              "INR",
              "IQD",
              "IRR",
              "ISK",
              "JMD",
              "JOD",
              "JPY",
              "KES",
              "KGS",
              "KHR",
              "KMF",
              "KPW",
              "KRW",
              "KWD",
              "KYD",
              "KZT",
              "LAK",
              "LBP",
              "LKR",
              "LRD",
              "LSL",
              "LTL",
              "LVL",
              "LYD",
              "MAD",
              "MDL",
              "MGA",
              "MKD",
              "MMK",
              "MNT",
              "MOP",
              "MRO",
              "MUR",
              "MVR",
              "MWK",
              "MXN",
              "MXV",
              "MYR",
              "MZN",
              "NAD",
              "NGN",
              "NIO",
              "NOK",
              "NPR",
              "NZD",
              "OMR",
              "PAB",
              "PEN",
              "PGK",
              "PHP",
              "PKR",
              "PLN",
              "PYG",
              "QAR",
              "RON",
              "RSD",
              "RUB",
              "RWF",
              "SAR",
              "SBD",
              "SCR",
              "SDG",
              "SEK",
              "SGD",
              "SHP",
              "SLL",
              "SLE",
              "SOS",
              "SRD",
              "SSP",
              "STD",
              "SVC",
              "SYP",
              "SZL",
              "THB",
              "TJS",
              "TMT",
              "TND",
              "TOP",
              "TRY",
              "TTD",
              "TWD",
              "TZS",
              "UAH",
              "UGX",
              "USD",
              "USN",
              "USS",
              "UYI",
              "UYU",
              "UZS",
              "VEF",
              "VND",
              "VUV",
              "WST",
              "XAF",
              "XAG",
              "XAU",
              "XBA",
              "XBB",
              "XBC",
              "XBD",
              "XCD",
              "XDR",
              "XOF",
              "XPD",
              "XPF",
              "XPT",
              "XTS",
              "XXX",
              "YER",
              "ZAR",
              "ZMK",
              "ZMW",
              "BTC",
              "XUS"
            ],
            "description": "The type of currency, in __ISO 4217 format__."
          }
        ]
      },
      {
        "name": "appFeeMoney",
        "type": "Money",
        "required": false,
        "description": "The amount of money that the developer is taking as a fee for facilitating the payment on behalf of the seller.",
        "fields": [
          {
            "name": "amount",
            "type": "integer",
            "required": false,
            "description": "The amount of money, in the smallest denomination of the currency indicated by `currency`."
          },
          {
            "name": "currency",
            "type": "string",
            "required": false,
            "enum": [
              "UNKNOWN_CURRENCY",
              "AED",
              "AFN",
              "ALL",
              "AMD",
              "ANG",
              "AOA",
              "ARS",
              "AUD",
              "AWG",
              "AZN",
              "BAM",
              "BBD",
              "BDT",
              "BGN",
              "BHD",
              "BIF",
              "BMD",
              "BND",
              "BOB",
              "BOV",
              "BRL",
              "BSD",
              "BTN",
              "BWP",
              "BYR",
              "BZD",
              "CAD",
              "CDF",
              "CHE",
              "CHF",
              "CHW",
              "CLF",
              "CLP",
              "CNY",
              "COP",
              "COU",
              "CRC",
              "CUC",
              "CUP",
              "CVE",
              "CZK",
              "DJF",
              "DKK",
              "DOP",
              "DZD",
              "EGP",
              "ERN",
              "ETB",
              "EUR",
              "FJD",
              "FKP",
              "GBP",
              "GEL",
              "GHS",
              "GIP",
              "GMD",
              "GNF",
              "GTQ",
              "GYD",
              "HKD",
              "HNL",
              "HRK",
              "HTG",
              "HUF",
              "IDR",
              "ILS",
              "INR",
              "IQD",
              "IRR",
              "ISK",
              "JMD",
              "JOD",
              "JPY",
              "KES",
              "KGS",
              "KHR",
              "KMF",
              "KPW",
              "KRW",
              "KWD",
              "KYD",
              "KZT",
              "LAK",
              "LBP",
              "LKR",
              "LRD",
              "LSL",
              "LTL",
              "LVL",
              "LYD",
              "MAD",
              "MDL",
              "MGA",
              "MKD",
              "MMK",
              "MNT",
              "MOP",
              "MRO",
              "MUR",
              "MVR",
              "MWK",
              "MXN",
              "MXV",
              "MYR",
              "MZN",
              "NAD",
              "NGN",
              "NIO",
              "NOK",
              "NPR",
              "NZD",
              "OMR",
              "PAB",
              "PEN",
              "PGK",
              "PHP",
              "PKR",
              "PLN",
              "PYG",
              "QAR",
              "RON",
              "RSD",
              "RUB",
              "RWF",
              "SAR",
              "SBD",
              "SCR",
              "SDG",
              "SEK",
              "SGD",
              "SHP",
              "SLL",
              "SLE",
              "SOS",
              "SRD",
              "SSP",
              "STD",
              "SVC",
              "SYP",
              "SZL",
              "THB",
              "TJS",
              "TMT",
              "TND",
              "TOP",
              "TRY",
              "TTD",
              "TWD",
              "TZS",
              "UAH",
              "UGX",
              "USD",
              "USN",
              "USS",
              "UYI",
              "UYU",
              "UZS",
              "VEF",
              "VND",
              "VUV",
              "WST",
              "XAF",
              "XAG",
              "XAU",
              "XBA",
              "XBB",
              "XBC",
              "XBD",
              "XCD",
              "XDR",
              "XOF",
              "XPD",
              "XPF",
              "XPT",
              "XTS",
              "XXX",
              "YER",
              "ZAR",
              "ZMK",
              "ZMW",
              "BTC",
              "XUS"
            ],
            "description": "The type of currency, in __ISO 4217 format__."
          }
        ]
      },
      {
        "name": "appFeeAllocations",
        "type": "array<any>",
        "required": false,
        "description": "Details pertaining to recipients of the application fee."
      },
      {
        "name": "delayDuration",
        "type": "string",
        "required": false,
        "description": "The duration of time after the payment's creation when Square automatically either completes or cancels the payment depending on the `delay…"
      },
      {
        "name": "delayAction",
        "type": "string",
        "required": false,
        "description": "The action to be applied to the payment when the `delay_duration` has elapsed."
      },
      {
        "name": "autocomplete",
        "type": "boolean",
        "required": false,
        "description": "If set to `true`, this payment will be completed when possible."
      },
      {
        "name": "orderId",
        "type": "string",
        "required": false,
        "description": "Associates a previously created order with this payment."
      },
      {
        "name": "customerId",
        "type": "string",
        "required": false,
        "description": "The Customer ID of the customer associated with the payment."
      },
      {
        "name": "locationId",
        "type": "string",
        "required": false,
        "description": "The location ID to associate with the payment."
      },
      {
        "name": "teamMemberId",
        "type": "string",
        "required": false,
        "description": "An optional TeamMember ID to associate with this payment."
      },
      {
        "name": "referenceId",
        "type": "string",
        "required": false,
        "description": "A user-defined ID to associate with the payment."
      },
      {
        "name": "verificationToken",
        "type": "string",
        "required": false,
        "description": "An identifying token generated by payments.verifyBuyer()."
      },
      {
        "name": "acceptPartialAuthorization",
        "type": "boolean",
        "required": false,
        "description": "If set to `true` and charging a Square Gift Card, a payment might be returned with `amount_money` equal to less than what was requested."
      },
      {
        "name": "buyerEmailAddress",
        "type": "string",
        "required": false,
        "description": "The buyer's email address."
      },
      {
        "name": "buyerPhoneNumber",
        "type": "string",
        "required": false,
        "description": "The buyer's phone number."
      },
      {
        "name": "billingAddress",
        "type": "Address",
        "required": false,
        "description": "The buyer's billing address.",
        "fields": [
          {
            "name": "addressLine1",
            "type": "string",
            "required": false,
            "description": "The first line of the address."
          },
          {
            "name": "addressLine2",
            "type": "string",
            "required": false,
            "description": "The second line of the address, if any."
          },
          {
            "name": "addressLine3",
            "type": "string",
            "required": false,
            "description": "The third line of the address, if any."
          },
          {
            "name": "locality",
            "type": "string",
            "required": false,
            "description": "The city or town of the address."
          },
          {
            "name": "sublocality",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `locality`, if any."
          },
          {
            "name": "sublocality2",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality`, if any."
          },
          {
            "name": "sublocality3",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality_2`, if any."
          },
          {
            "name": "administrativeDistrictLevel1",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's country."
          },
          {
            "name": "administrativeDistrictLevel2",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_1`."
          },
          {
            "name": "administrativeDistrictLevel3",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_2`, if any."
          },
          {
            "name": "postalCode",
            "type": "string",
            "required": false,
            "description": "The address's postal code."
          },
          {
            "name": "country",
            "type": "string",
            "required": false,
            "enum": [
              "ZZ",
              "AD",
              "AE",
              "AF",
              "AG",
              "AI",
              "AL",
              "AM",
              "AO",
              "AQ",
              "AR",
              "AS",
              "AT",
              "AU",
              "AW",
              "AX",
              "AZ",
              "BA",
              "BB",
              "BD",
              "BE",
              "BF",
              "BG",
              "BH",
              "BI",
              "BJ",
              "BL",
              "BM",
              "BN",
              "BO",
              "BQ",
              "BR",
              "BS",
              "BT",
              "BV",
              "BW",
              "BY",
              "BZ",
              "CA",
              "CC",
              "CD",
              "CF",
              "CG",
              "CH",
              "CI",
              "CK",
              "CL",
              "CM",
              "CN",
              "CO",
              "CR",
              "CU",
              "CV",
              "CW",
              "CX",
              "CY",
              "CZ",
              "DE",
              "DJ",
              "DK",
              "DM",
              "DO",
              "DZ",
              "EC",
              "EE",
              "EG",
              "EH",
              "ER",
              "ES",
              "ET",
              "FI",
              "FJ",
              "FK",
              "FM",
              "FO",
              "FR",
              "GA",
              "GB",
              "GD",
              "GE",
              "GF",
              "GG",
              "GH",
              "GI",
              "GL",
              "GM",
              "GN",
              "GP",
              "GQ",
              "GR",
              "GS",
              "GT",
              "GU",
              "GW",
              "GY",
              "HK",
              "HM",
              "HN",
              "HR",
              "HT",
              "HU",
              "ID",
              "IE",
              "IL",
              "IM",
              "IN",
              "IO",
              "IQ",
              "IR",
              "IS",
              "IT",
              "JE",
              "JM",
              "JO",
              "JP",
              "KE",
              "KG",
              "KH",
              "KI",
              "KM",
              "KN",
              "KP",
              "KR",
              "KW",
              "KY",
              "KZ",
              "LA",
              "LB",
              "LC",
              "LI",
              "LK",
              "LR",
              "LS",
              "LT",
              "LU",
              "LV",
              "LY",
              "MA",
              "MC",
              "MD",
              "ME",
              "MF",
              "MG",
              "MH",
              "MK",
              "ML",
              "MM",
              "MN",
              "MO",
              "MP",
              "MQ",
              "MR",
              "MS",
              "MT",
              "MU",
              "MV",
              "MW",
              "MX",
              "MY",
              "MZ",
              "NA",
              "NC",
              "NE",
              "NF",
              "NG",
              "NI",
              "NL",
              "NO",
              "NP",
              "NR",
              "NU",
              "NZ",
              "OM",
              "PA",
              "PE",
              "PF",
              "PG",
              "PH",
              "PK",
              "PL",
              "PM",
              "PN",
              "PR",
              "PS",
              "PT",
              "PW",
              "PY",
              "QA",
              "RE",
              "RO",
              "RS",
              "RU",
              "RW",
              "SA",
              "SB",
              "SC",
              "SD",
              "SE",
              "SG",
              "SH",
              "SI",
              "SJ",
              "SK",
              "SL",
              "SM",
              "SN",
              "SO",
              "SR",
              "SS",
              "ST",
              "SV",
              "SX",
              "SY",
              "SZ",
              "TC",
              "TD",
              "TF",
              "TG",
              "TH",
              "TJ",
              "TK",
              "TL",
              "TM",
              "TN",
              "TO",
              "TR",
              "TT",
              "TV",
              "TW",
              "TZ",
              "UA",
              "UG",
              "UM",
              "US",
              "UY",
              "UZ",
              "VA",
              "VC",
              "VE",
              "VG",
              "VI",
              "VN",
              "VU",
              "WF",
              "WS",
              "YE",
              "YT",
              "ZA",
              "ZM",
              "ZW"
            ],
            "description": "The address's country, in the two-letter format of ISO 3166."
          },
          {
            "name": "firstName",
            "type": "string",
            "required": false,
            "description": "Optional first name when it's representing recipient."
          },
          {
            "name": "lastName",
            "type": "string",
            "required": false,
            "description": "Optional last name when it's representing recipient."
          }
        ]
      },
      {
        "name": "shippingAddress",
        "type": "Address",
        "required": false,
        "description": "The buyer's shipping address.",
        "fields": [
          {
            "name": "addressLine1",
            "type": "string",
            "required": false,
            "description": "The first line of the address."
          },
          {
            "name": "addressLine2",
            "type": "string",
            "required": false,
            "description": "The second line of the address, if any."
          },
          {
            "name": "addressLine3",
            "type": "string",
            "required": false,
            "description": "The third line of the address, if any."
          },
          {
            "name": "locality",
            "type": "string",
            "required": false,
            "description": "The city or town of the address."
          },
          {
            "name": "sublocality",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `locality`, if any."
          },
          {
            "name": "sublocality2",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality`, if any."
          },
          {
            "name": "sublocality3",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality_2`, if any."
          },
          {
            "name": "administrativeDistrictLevel1",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's country."
          },
          {
            "name": "administrativeDistrictLevel2",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_1`."
          },
          {
            "name": "administrativeDistrictLevel3",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_2`, if any."
          },
          {
            "name": "postalCode",
            "type": "string",
            "required": false,
            "description": "The address's postal code."
          },
          {
            "name": "country",
            "type": "string",
            "required": false,
            "enum": [
              "ZZ",
              "AD",
              "AE",
              "AF",
              "AG",
              "AI",
              "AL",
              "AM",
              "AO",
              "AQ",
              "AR",
              "AS",
              "AT",
              "AU",
              "AW",
              "AX",
              "AZ",
              "BA",
              "BB",
              "BD",
              "BE",
              "BF",
              "BG",
              "BH",
              "BI",
              "BJ",
              "BL",
              "BM",
              "BN",
              "BO",
              "BQ",
              "BR",
              "BS",
              "BT",
              "BV",
              "BW",
              "BY",
              "BZ",
              "CA",
              "CC",
              "CD",
              "CF",
              "CG",
              "CH",
              "CI",
              "CK",
              "CL",
              "CM",
              "CN",
              "CO",
              "CR",
              "CU",
              "CV",
              "CW",
              "CX",
              "CY",
              "CZ",
              "DE",
              "DJ",
              "DK",
              "DM",
              "DO",
              "DZ",
              "EC",
              "EE",
              "EG",
              "EH",
              "ER",
              "ES",
              "ET",
              "FI",
              "FJ",
              "FK",
              "FM",
              "FO",
              "FR",
              "GA",
              "GB",
              "GD",
              "GE",
              "GF",
              "GG",
              "GH",
              "GI",
              "GL",
              "GM",
              "GN",
              "GP",
              "GQ",
              "GR",
              "GS",
              "GT",
              "GU",
              "GW",
              "GY",
              "HK",
              "HM",
              "HN",
              "HR",
              "HT",
              "HU",
              "ID",
              "IE",
              "IL",
              "IM",
              "IN",
              "IO",
              "IQ",
              "IR",
              "IS",
              "IT",
              "JE",
              "JM",
              "JO",
              "JP",
              "KE",
              "KG",
              "KH",
              "KI",
              "KM",
              "KN",
              "KP",
              "KR",
              "KW",
              "KY",
              "KZ",
              "LA",
              "LB",
              "LC",
              "LI",
              "LK",
              "LR",
              "LS",
              "LT",
              "LU",
              "LV",
              "LY",
              "MA",
              "MC",
              "MD",
              "ME",
              "MF",
              "MG",
              "MH",
              "MK",
              "ML",
              "MM",
              "MN",
              "MO",
              "MP",
              "MQ",
              "MR",
              "MS",
              "MT",
              "MU",
              "MV",
              "MW",
              "MX",
              "MY",
              "MZ",
              "NA",
              "NC",
              "NE",
              "NF",
              "NG",
              "NI",
              "NL",
              "NO",
              "NP",
              "NR",
              "NU",
              "NZ",
              "OM",
              "PA",
              "PE",
              "PF",
              "PG",
              "PH",
              "PK",
              "PL",
              "PM",
              "PN",
              "PR",
              "PS",
              "PT",
              "PW",
              "PY",
              "QA",
              "RE",
              "RO",
              "RS",
              "RU",
              "RW",
              "SA",
              "SB",
              "SC",
              "SD",
              "SE",
              "SG",
              "SH",
              "SI",
              "SJ",
              "SK",
              "SL",
              "SM",
              "SN",
              "SO",
              "SR",
              "SS",
              "ST",
              "SV",
              "SX",
              "SY",
              "SZ",
              "TC",
              "TD",
              "TF",
              "TG",
              "TH",
              "TJ",
              "TK",
              "TL",
              "TM",
              "TN",
              "TO",
              "TR",
              "TT",
              "TV",
              "TW",
              "TZ",
              "UA",
              "UG",
              "UM",
              "US",
              "UY",
              "UZ",
              "VA",
              "VC",
              "VE",
              "VG",
              "VI",
              "VN",
              "VU",
              "WF",
              "WS",
              "YE",
              "YT",
              "ZA",
              "ZM",
              "ZW"
            ],
            "description": "The address's country, in the two-letter format of ISO 3166."
          },
          {
            "name": "firstName",
            "type": "string",
            "required": false,
            "description": "Optional first name when it's representing recipient."
          },
          {
            "name": "lastName",
            "type": "string",
            "required": false,
            "description": "Optional last name when it's representing recipient."
          }
        ]
      },
      {
        "name": "note",
        "type": "string",
        "required": false,
        "description": "An optional note to be entered by the developer when creating a payment."
      },
      {
        "name": "statementDescriptionIdentifier",
        "type": "string",
        "required": false,
        "description": "Optional additional payment information to include on the customer's card statement as part of the statement description."
      },
      {
        "name": "cashDetails",
        "type": "CashPaymentDetails",
        "required": false,
        "description": "Additional details required when recording a cash payment (`source_id` is CASH).",
        "fields": [
          {
            "name": "buyerSuppliedMoney",
            "type": "Money",
            "required": true,
            "description": "The amount and currency of the money supplied by the buyer."
          },
          {
            "name": "changeBackMoney",
            "type": "Money",
            "required": false,
            "description": "The amount of change due back to the buyer."
          }
        ]
      },
      {
        "name": "externalDetails",
        "type": "ExternalPaymentDetails",
        "required": false,
        "description": "Additional details required when recording an external payment (`source_id` is EXTERNAL).",
        "fields": [
          {
            "name": "type",
            "type": "string",
            "required": true,
            "description": "The type of external payment the seller received."
          },
          {
            "name": "source",
            "type": "string",
            "required": true,
            "description": "A description of the external payment source."
          },
          {
            "name": "sourceId",
            "type": "string",
            "required": false,
            "description": "An ID to associate the payment to its originating source."
          },
          {
            "name": "sourceFeeMoney",
            "type": "Money",
            "required": false,
            "description": "The fees paid to the source."
          }
        ]
      },
      {
        "name": "customerDetails",
        "type": "CustomerDetails",
        "required": false,
        "description": "Details about the customer making the payment.",
        "fields": [
          {
            "name": "customerInitiated",
            "type": "boolean",
            "required": false,
            "description": "Indicates whether the customer initiated the payment."
          },
          {
            "name": "sellerKeyedIn",
            "type": "boolean",
            "required": false,
            "description": "Indicates that the seller keyed in payment details on behalf of the customer."
          }
        ]
      },
      {
        "name": "offlinePaymentDetails",
        "type": "OfflinePaymentDetails",
        "required": false,
        "description": "An optional field for specifying the offline payment details.",
        "fields": [
          {
            "name": "clientCreatedAt",
            "type": "string",
            "required": false,
            "description": "The client-side timestamp of when the offline payment was created, in RFC 3339 format."
          }
        ]
      }
    ],
    "example": {
      "sourceId": "ccof:GaJGNaZa8x4OgDJn4GB",
      "idempotencyKey": "7b0f3ec5-086a-4871-8f13-3c81b3875218",
      "amountMoney": {
        "amount": 1000,
        "currency": "USD"
      },
      "appFeeMoney": {
        "amount": 10,
        "currency": "USD"
      },
      "autocomplete": true,
      "customerId": "W92WH6P11H4Z77CTET0RNTGFW8",
      "locationId": "L88917AVBK2S5",
      "referenceId": "123456",
      "note": "Brief description"
    }
  },
  "payments cancelByIdempotencyKey": {
    "namespace": "payments",
    "method": "cancelByIdempotencyKey",
    "description": "Cancels (voids) a payment identified by the idempotency key that is specified in the request.",
    "fields": [
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": true,
        "description": "The `idempotency_key` identifying the payment to be canceled."
      }
    ],
    "example": {
      "idempotencyKey": "a7e36d40-d24b-11e8-b568-0800200c9a66"
    }
  },
  "payments get": {
    "namespace": "payments",
    "method": "get",
    "description": "Retrieves details for a specific payment.",
    "fields": [
      {
        "name": "paymentId",
        "type": "string",
        "required": true,
        "description": "A unique ID for the desired payment."
      }
    ],
    "example": {
      "paymentId": "payment_id"
    }
  },
  "payments update": {
    "namespace": "payments",
    "method": "update",
    "description": "Updates a payment with the APPROVED status.",
    "fields": [
      {
        "name": "paymentId",
        "type": "string",
        "required": true,
        "description": "The ID of the payment to update."
      },
      {
        "name": "payment",
        "type": "Payment",
        "required": false,
        "description": "The updated `Payment` object.",
        "fields": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "description": "A unique ID for the payment."
          },
          {
            "name": "createdAt",
            "type": "string",
            "required": false,
            "description": "The timestamp of when the payment was created, in RFC 3339 format."
          },
          {
            "name": "updatedAt",
            "type": "string",
            "required": false,
            "description": "The timestamp of when the payment was last updated, in RFC 3339 format."
          },
          {
            "name": "amountMoney",
            "type": "Money",
            "required": false,
            "description": "The amount processed for this payment, not including `tip_money`."
          },
          {
            "name": "tipMoney",
            "type": "Money",
            "required": false,
            "description": "The amount designated as a tip for the seller's staff."
          },
          {
            "name": "totalMoney",
            "type": "Money",
            "required": false,
            "description": "The total amount for the payment, including `amount_money` and `tip_money`."
          },
          {
            "name": "appFeeMoney",
            "type": "Money",
            "required": false,
            "description": "The amount the developer is taking as a fee for facilitating the payment on behalf of the seller."
          },
          {
            "name": "appFeeAllocations",
            "type": "array<any>",
            "required": false,
            "description": "Details pertaining to recipients of the application fee."
          },
          {
            "name": "approvedMoney",
            "type": "Money",
            "required": false,
            "description": "The amount of money approved for this payment."
          },
          {
            "name": "processingFee",
            "type": "array<ProcessingFee>",
            "required": false,
            "description": "The processing fees and fee adjustments assessed by Square for this payment."
          },
          {
            "name": "refundedMoney",
            "type": "Money",
            "required": false,
            "description": "The total amount of the payment refunded to date."
          },
          {
            "name": "status",
            "type": "string",
            "required": false,
            "description": "Indicates whether the payment is APPROVED, PENDING, COMPLETED, CANCELED, or FAILED."
          },
          {
            "name": "delayDuration",
            "type": "string",
            "required": false,
            "description": "The duration of time after the payment's creation when Square automatically applies the `delay_action` to the payment."
          },
          {
            "name": "delayAction",
            "type": "string",
            "required": false,
            "description": "The action to be applied to the payment when the `delay_duration` has elapsed."
          },
          {
            "name": "delayedUntil",
            "type": "string",
            "required": false,
            "description": "The read-only timestamp of when the `delay_action` is automatically applied, in RFC 3339 format."
          },
          {
            "name": "sourceType",
            "type": "string",
            "required": false,
            "description": "The source type for this payment."
          },
          {
            "name": "cardDetails",
            "type": "CardPaymentDetails",
            "required": false,
            "description": "Details about a card payment."
          },
          {
            "name": "cashDetails",
            "type": "CashPaymentDetails",
            "required": false,
            "description": "Details about a cash payment."
          },
          {
            "name": "bankAccountDetails",
            "type": "BankAccountPaymentDetails",
            "required": false,
            "description": "Details about a bank account payment."
          },
          {
            "name": "electronicMoneyDetails",
            "type": "ElectronicMoneyDetails",
            "required": false,
            "description": "Details specific to electronic money payments."
          },
          {
            "name": "externalDetails",
            "type": "ExternalPaymentDetails",
            "required": false,
            "description": "Details about an external payment."
          },
          {
            "name": "walletDetails",
            "type": "DigitalWalletDetails",
            "required": false,
            "description": "Details about an wallet payment."
          },
          {
            "name": "buyNowPayLaterDetails",
            "type": "BuyNowPayLaterDetails",
            "required": false,
            "description": "Details about a Buy Now Pay Later payment."
          },
          {
            "name": "squareAccountDetails",
            "type": "SquareAccountDetails",
            "required": false,
            "description": "Details about a Square Account payment."
          },
          {
            "name": "locationId",
            "type": "string",
            "required": false,
            "description": "The ID of the location associated with the payment."
          },
          {
            "name": "orderId",
            "type": "string",
            "required": false,
            "description": "The ID of the order associated with the payment."
          },
          {
            "name": "referenceId",
            "type": "string",
            "required": false,
            "description": "An optional ID that associates the payment with an entity in another system."
          },
          {
            "name": "customerId",
            "type": "string",
            "required": false,
            "description": "The ID of the customer associated with the payment."
          },
          {
            "name": "employeeId",
            "type": "string",
            "required": false,
            "description": "__Deprecated__: Use `Payment.team_member_id` instead."
          },
          {
            "name": "teamMemberId",
            "type": "string",
            "required": false,
            "description": "An optional ID of the TeamMember associated with taking the payment."
          },
          {
            "name": "refundIds",
            "type": "array<string>",
            "required": false,
            "description": "A list of `refund_id`s identifying refunds for the payment."
          },
          {
            "name": "riskEvaluation",
            "type": "RiskEvaluation",
            "required": false,
            "description": "Provides information about the risk associated with the payment, as determined by Square."
          },
          {
            "name": "terminalCheckoutId",
            "type": "string",
            "required": false,
            "description": "An optional ID for a Terminal checkout that is associated with the payment."
          },
          {
            "name": "buyerEmailAddress",
            "type": "string",
            "required": false,
            "description": "The buyer's email address."
          },
          {
            "name": "billingAddress",
            "type": "Address",
            "required": false,
            "description": "The buyer's billing address."
          },
          {
            "name": "shippingAddress",
            "type": "Address",
            "required": false,
            "description": "The buyer's shipping address."
          },
          {
            "name": "note",
            "type": "string",
            "required": false,
            "description": "An optional note to include when creating a payment."
          },
          {
            "name": "statementDescriptionIdentifier",
            "type": "string",
            "required": false,
            "description": "Additional payment information that gets added to the customer's card statement as part of the statement description."
          },
          {
            "name": "capabilities",
            "type": "array<string>",
            "required": false,
            "description": "Actions that can be performed on this payment: - `EDIT_AMOUNT_UP` - The payment amount can be edited up."
          },
          {
            "name": "receiptNumber",
            "type": "string",
            "required": false,
            "description": "The payment's receipt number."
          },
          {
            "name": "receiptUrl",
            "type": "string",
            "required": false,
            "description": "The URL for the payment's receipt."
          },
          {
            "name": "deviceDetails",
            "type": "DeviceDetails",
            "required": false,
            "description": "Details about the device that took the payment."
          },
          {
            "name": "applicationDetails",
            "type": "ApplicationDetails",
            "required": false,
            "description": "Details about the application that took the payment."
          },
          {
            "name": "buyerCurrencyExchange",
            "type": "any",
            "required": false
          },
          {
            "name": "isOfflinePayment",
            "type": "boolean",
            "required": false,
            "description": "Whether or not this payment was taken offline."
          },
          {
            "name": "offlinePaymentDetails",
            "type": "OfflinePaymentDetails",
            "required": false,
            "description": "Additional information about the payment if it was taken offline."
          },
          {
            "name": "versionToken",
            "type": "string",
            "required": false,
            "description": "Used for optimistic concurrency."
          }
        ]
      },
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": true,
        "description": "A unique string that identifies this `UpdatePayment` request."
      }
    ],
    "example": {
      "paymentId": "payment_id",
      "payment": {
        "amountMoney": {
          "amount": 1000,
          "currency": "USD"
        },
        "tipMoney": {
          "amount": 100,
          "currency": "USD"
        },
        "versionToken": "ODhwVQ35xwlzRuoZEwKXucfu7583sPTzK48c5zoGd0g6o"
      },
      "idempotencyKey": "956f8b13-e4ec-45d6-85e8-d1d95ef0c5de"
    }
  },
  "payments cancel": {
    "namespace": "payments",
    "method": "cancel",
    "description": "Cancels (voids) a payment.",
    "fields": [
      {
        "name": "paymentId",
        "type": "string",
        "required": true,
        "description": "The ID of the payment to cancel."
      }
    ],
    "example": {
      "paymentId": "payment_id"
    }
  },
  "payments complete": {
    "namespace": "payments",
    "method": "complete",
    "description": "Completes (captures) a payment.",
    "fields": [
      {
        "name": "paymentId",
        "type": "string",
        "required": true,
        "description": "The unique ID identifying the payment to be completed."
      },
      {
        "name": "versionToken",
        "type": "string",
        "required": false,
        "description": "Used for optimistic concurrency."
      }
    ],
    "example": {
      "paymentId": "payment_id"
    }
  },
  "customers list": {
    "namespace": "customers",
    "method": "list",
    "description": "Lists customer profiles associated with a Square account.",
    "fields": [
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "A pagination cursor returned by a previous call to this endpoint."
      },
      {
        "name": "limit",
        "type": "number",
        "required": false,
        "description": "The maximum number of results to return in a single page."
      },
      {
        "name": "sortField",
        "type": "string",
        "required": false,
        "enum": [
          "DEFAULT",
          "CREATED_AT"
        ],
        "description": "Indicates how customers should be sorted."
      },
      {
        "name": "sortOrder",
        "type": "string",
        "required": false,
        "enum": [
          "DESC",
          "ASC"
        ],
        "description": "Indicates whether customers should be sorted in ascending (`ASC`) or descending (`DESC`) order."
      },
      {
        "name": "count",
        "type": "boolean",
        "required": false,
        "description": "Indicates whether to return the total count of customers in the `count` field of the response."
      }
    ],
    "example": {
      "cursor": "cursor",
      "limit": 1,
      "sortField": "DEFAULT",
      "sortOrder": "DESC",
      "count": true
    }
  },
  "customers create": {
    "namespace": "customers",
    "method": "create",
    "description": "Creates a new customer for a business.",
    "fields": [
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": false,
        "description": "The idempotency key for the request."
      },
      {
        "name": "givenName",
        "type": "string",
        "required": false,
        "description": "The given name (that is, the first name) associated with the customer profile."
      },
      {
        "name": "familyName",
        "type": "string",
        "required": false,
        "description": "The family name (that is, the last name) associated with the customer profile."
      },
      {
        "name": "companyName",
        "type": "string",
        "required": false,
        "description": "A business name associated with the customer profile."
      },
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "A nickname for the customer profile."
      },
      {
        "name": "emailAddress",
        "type": "string",
        "required": false,
        "description": "The email address associated with the customer profile."
      },
      {
        "name": "address",
        "type": "Address",
        "required": false,
        "description": "The physical address associated with the customer profile.",
        "fields": [
          {
            "name": "addressLine1",
            "type": "string",
            "required": false,
            "description": "The first line of the address."
          },
          {
            "name": "addressLine2",
            "type": "string",
            "required": false,
            "description": "The second line of the address, if any."
          },
          {
            "name": "addressLine3",
            "type": "string",
            "required": false,
            "description": "The third line of the address, if any."
          },
          {
            "name": "locality",
            "type": "string",
            "required": false,
            "description": "The city or town of the address."
          },
          {
            "name": "sublocality",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `locality`, if any."
          },
          {
            "name": "sublocality2",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality`, if any."
          },
          {
            "name": "sublocality3",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality_2`, if any."
          },
          {
            "name": "administrativeDistrictLevel1",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's country."
          },
          {
            "name": "administrativeDistrictLevel2",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_1`."
          },
          {
            "name": "administrativeDistrictLevel3",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_2`, if any."
          },
          {
            "name": "postalCode",
            "type": "string",
            "required": false,
            "description": "The address's postal code."
          },
          {
            "name": "country",
            "type": "string",
            "required": false,
            "enum": [
              "ZZ",
              "AD",
              "AE",
              "AF",
              "AG",
              "AI",
              "AL",
              "AM",
              "AO",
              "AQ",
              "AR",
              "AS",
              "AT",
              "AU",
              "AW",
              "AX",
              "AZ",
              "BA",
              "BB",
              "BD",
              "BE",
              "BF",
              "BG",
              "BH",
              "BI",
              "BJ",
              "BL",
              "BM",
              "BN",
              "BO",
              "BQ",
              "BR",
              "BS",
              "BT",
              "BV",
              "BW",
              "BY",
              "BZ",
              "CA",
              "CC",
              "CD",
              "CF",
              "CG",
              "CH",
              "CI",
              "CK",
              "CL",
              "CM",
              "CN",
              "CO",
              "CR",
              "CU",
              "CV",
              "CW",
              "CX",
              "CY",
              "CZ",
              "DE",
              "DJ",
              "DK",
              "DM",
              "DO",
              "DZ",
              "EC",
              "EE",
              "EG",
              "EH",
              "ER",
              "ES",
              "ET",
              "FI",
              "FJ",
              "FK",
              "FM",
              "FO",
              "FR",
              "GA",
              "GB",
              "GD",
              "GE",
              "GF",
              "GG",
              "GH",
              "GI",
              "GL",
              "GM",
              "GN",
              "GP",
              "GQ",
              "GR",
              "GS",
              "GT",
              "GU",
              "GW",
              "GY",
              "HK",
              "HM",
              "HN",
              "HR",
              "HT",
              "HU",
              "ID",
              "IE",
              "IL",
              "IM",
              "IN",
              "IO",
              "IQ",
              "IR",
              "IS",
              "IT",
              "JE",
              "JM",
              "JO",
              "JP",
              "KE",
              "KG",
              "KH",
              "KI",
              "KM",
              "KN",
              "KP",
              "KR",
              "KW",
              "KY",
              "KZ",
              "LA",
              "LB",
              "LC",
              "LI",
              "LK",
              "LR",
              "LS",
              "LT",
              "LU",
              "LV",
              "LY",
              "MA",
              "MC",
              "MD",
              "ME",
              "MF",
              "MG",
              "MH",
              "MK",
              "ML",
              "MM",
              "MN",
              "MO",
              "MP",
              "MQ",
              "MR",
              "MS",
              "MT",
              "MU",
              "MV",
              "MW",
              "MX",
              "MY",
              "MZ",
              "NA",
              "NC",
              "NE",
              "NF",
              "NG",
              "NI",
              "NL",
              "NO",
              "NP",
              "NR",
              "NU",
              "NZ",
              "OM",
              "PA",
              "PE",
              "PF",
              "PG",
              "PH",
              "PK",
              "PL",
              "PM",
              "PN",
              "PR",
              "PS",
              "PT",
              "PW",
              "PY",
              "QA",
              "RE",
              "RO",
              "RS",
              "RU",
              "RW",
              "SA",
              "SB",
              "SC",
              "SD",
              "SE",
              "SG",
              "SH",
              "SI",
              "SJ",
              "SK",
              "SL",
              "SM",
              "SN",
              "SO",
              "SR",
              "SS",
              "ST",
              "SV",
              "SX",
              "SY",
              "SZ",
              "TC",
              "TD",
              "TF",
              "TG",
              "TH",
              "TJ",
              "TK",
              "TL",
              "TM",
              "TN",
              "TO",
              "TR",
              "TT",
              "TV",
              "TW",
              "TZ",
              "UA",
              "UG",
              "UM",
              "US",
              "UY",
              "UZ",
              "VA",
              "VC",
              "VE",
              "VG",
              "VI",
              "VN",
              "VU",
              "WF",
              "WS",
              "YE",
              "YT",
              "ZA",
              "ZM",
              "ZW"
            ],
            "description": "The address's country, in the two-letter format of ISO 3166."
          },
          {
            "name": "firstName",
            "type": "string",
            "required": false,
            "description": "Optional first name when it's representing recipient."
          },
          {
            "name": "lastName",
            "type": "string",
            "required": false,
            "description": "Optional last name when it's representing recipient."
          }
        ]
      },
      {
        "name": "phoneNumber",
        "type": "string",
        "required": false,
        "description": "The phone number associated with the customer profile."
      },
      {
        "name": "referenceId",
        "type": "string",
        "required": false,
        "description": "An optional second ID used to associate the customer profile with an entity in another system."
      },
      {
        "name": "note",
        "type": "string",
        "required": false,
        "description": "A custom note associated with the customer profile."
      },
      {
        "name": "birthday",
        "type": "string",
        "required": false,
        "description": "The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format."
      },
      {
        "name": "taxIds",
        "type": "CustomerTaxIds",
        "required": false,
        "description": "The tax ID associated with the customer profile.",
        "fields": [
          {
            "name": "euVat",
            "type": "string",
            "required": false,
            "description": "The EU VAT identification number for the customer."
          }
        ]
      }
    ],
    "example": {
      "givenName": "Amelia",
      "familyName": "Earhart",
      "emailAddress": "Amelia.Earhart@example.com",
      "address": {
        "addressLine1": "500 Electric Ave",
        "addressLine2": "Suite 600",
        "locality": "New York",
        "administrativeDistrictLevel1": "NY",
        "postalCode": "10003",
        "country": "US"
      },
      "phoneNumber": "+1-212-555-4240",
      "referenceId": "YOUR_REFERENCE_ID",
      "note": "a customer"
    }
  },
  "customers batchCreate": {
    "namespace": "customers",
    "method": "batchCreate",
    "description": "Creates multiple customer profiles for a business.",
    "fields": [
      {
        "name": "customers",
        "type": "object",
        "required": true,
        "description": "A map of 1 to 100 individual create requests, represented by `idempotency key: { customer data }` key-value pairs."
      }
    ],
    "example": {
      "customers": {
        "8bb76c4f-e35d-4c5b-90de-1194cd9179f0": {
          "givenName": "Amelia",
          "familyName": "Earhart",
          "emailAddress": "Amelia.Earhart@example.com",
          "address": {
            "addressLine1": "500 Electric Ave",
            "addressLine2": "Suite 600",
            "locality": "New York",
            "administrativeDistrictLevel1": "NY",
            "postalCode": "10003",
            "country": "US"
          },
          "phoneNumber": "+1-212-555-4240",
          "referenceId": "YOUR_REFERENCE_ID",
          "note": "a customer"
        },
        "d1689f23-b25d-4932-b2f0-aed00f5e2029": {
          "givenName": "Marie",
          "familyName": "Curie",
          "emailAddress": "Marie.Curie@example.com",
          "address": {
            "addressLine1": "500 Electric Ave",
            "addressLine2": "Suite 601",
            "locality": "New York",
            "administrativeDistrictLevel1": "NY",
            "postalCode": "10003",
            "country": "US"
          },
          "phoneNumber": "+1-212-444-4240",
          "referenceId": "YOUR_REFERENCE_ID",
          "note": "another customer"
        }
      }
    }
  },
  "customers bulkDeleteCustomers": {
    "namespace": "customers",
    "method": "bulkDeleteCustomers",
    "description": "Deletes multiple customer profiles.",
    "fields": [
      {
        "name": "customerIds",
        "type": "array<string>",
        "required": true,
        "description": "The IDs of the customer profiles to delete."
      }
    ],
    "example": {
      "customerIds": [
        "8DDA5NZVBZFGAX0V3HPF81HHE0",
        "N18CPRVXR5214XPBBA6BZQWF3C",
        "2GYD7WNXF7BJZW1PMGNXZ3Y8M8"
      ]
    }
  },
  "customers bulkRetrieveCustomers": {
    "namespace": "customers",
    "method": "bulkRetrieveCustomers",
    "description": "Retrieves multiple customer profiles.",
    "fields": [
      {
        "name": "customerIds",
        "type": "array<string>",
        "required": true,
        "description": "The IDs of the customer profiles to retrieve."
      }
    ],
    "example": {
      "customerIds": [
        "8DDA5NZVBZFGAX0V3HPF81HHE0",
        "N18CPRVXR5214XPBBA6BZQWF3C",
        "2GYD7WNXF7BJZW1PMGNXZ3Y8M8"
      ]
    }
  },
  "customers bulkUpdateCustomers": {
    "namespace": "customers",
    "method": "bulkUpdateCustomers",
    "description": "Updates multiple customer profiles.",
    "fields": [
      {
        "name": "customers",
        "type": "object",
        "required": true,
        "description": "A map of 1 to 100 individual update requests, represented by `customer ID: { customer data }` key-value pairs."
      }
    ],
    "example": {
      "customers": {
        "8DDA5NZVBZFGAX0V3HPF81HHE0": {
          "emailAddress": "New.Amelia.Earhart@example.com",
          "note": "updated customer note",
          "version": 2
        },
        "N18CPRVXR5214XPBBA6BZQWF3C": {
          "givenName": "Marie",
          "familyName": "Curie",
          "version": 0
        }
      }
    }
  },
  "customers search": {
    "namespace": "customers",
    "method": "search",
    "description": "Searches the customer profiles associated with a Square account using one or more supported query filters.",
    "fields": [
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "Include the pagination cursor in subsequent calls to this endpoint to retrieve the next set of results associated with the original query."
      },
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "The maximum number of results to return in a single page."
      },
      {
        "name": "query",
        "type": "CustomerQuery",
        "required": false,
        "description": "The filtering and sorting criteria for the search request.",
        "fields": [
          {
            "name": "filter",
            "type": "CustomerFilter",
            "required": false,
            "description": "The filtering criteria for the search query."
          },
          {
            "name": "sort",
            "type": "CustomerSort",
            "required": false,
            "description": "Sorting criteria for query results."
          }
        ]
      },
      {
        "name": "count",
        "type": "boolean",
        "required": false,
        "description": "Indicates whether to return the total count of matching customers in the `count` field of the response."
      }
    ],
    "example": {
      "limit": 2,
      "query": {
        "filter": {
          "creationSource": {
            "values": [
              "THIRD_PARTY"
            ],
            "rule": "INCLUDE"
          },
          "createdAt": {
            "startAt": "2018-01-01T00:00:00-00:00",
            "endAt": "2018-02-01T00:00:00-00:00"
          },
          "emailAddress": {
            "fuzzy": "example.com"
          },
          "groupIds": {
            "all": [
              "545AXB44B4XXWMVQ4W8SBT3HHF"
            ]
          }
        },
        "sort": {
          "field": "CREATED_AT",
          "order": "ASC"
        }
      }
    }
  },
  "customers get": {
    "namespace": "customers",
    "method": "get",
    "description": "Returns details for a single customer.",
    "fields": [
      {
        "name": "customerId",
        "type": "string",
        "required": true,
        "description": "The ID of the customer to retrieve."
      }
    ],
    "example": {
      "customerId": "customer_id"
    }
  },
  "customers update": {
    "namespace": "customers",
    "method": "update",
    "description": "Updates a customer profile.",
    "fields": [
      {
        "name": "customerId",
        "type": "string",
        "required": true,
        "description": "The ID of the customer to update."
      },
      {
        "name": "givenName",
        "type": "string",
        "required": false,
        "description": "The given name (that is, the first name) associated with the customer profile."
      },
      {
        "name": "familyName",
        "type": "string",
        "required": false,
        "description": "The family name (that is, the last name) associated with the customer profile."
      },
      {
        "name": "companyName",
        "type": "string",
        "required": false,
        "description": "A business name associated with the customer profile."
      },
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "A nickname for the customer profile."
      },
      {
        "name": "emailAddress",
        "type": "string",
        "required": false,
        "description": "The email address associated with the customer profile."
      },
      {
        "name": "address",
        "type": "Address",
        "required": false,
        "description": "The physical address associated with the customer profile.",
        "fields": [
          {
            "name": "addressLine1",
            "type": "string",
            "required": false,
            "description": "The first line of the address."
          },
          {
            "name": "addressLine2",
            "type": "string",
            "required": false,
            "description": "The second line of the address, if any."
          },
          {
            "name": "addressLine3",
            "type": "string",
            "required": false,
            "description": "The third line of the address, if any."
          },
          {
            "name": "locality",
            "type": "string",
            "required": false,
            "description": "The city or town of the address."
          },
          {
            "name": "sublocality",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `locality`, if any."
          },
          {
            "name": "sublocality2",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality`, if any."
          },
          {
            "name": "sublocality3",
            "type": "string",
            "required": false,
            "description": "A civil region within the address's `sublocality_2`, if any."
          },
          {
            "name": "administrativeDistrictLevel1",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's country."
          },
          {
            "name": "administrativeDistrictLevel2",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_1`."
          },
          {
            "name": "administrativeDistrictLevel3",
            "type": "string",
            "required": false,
            "description": "A civil entity within the address's `administrative_district_level_2`, if any."
          },
          {
            "name": "postalCode",
            "type": "string",
            "required": false,
            "description": "The address's postal code."
          },
          {
            "name": "country",
            "type": "string",
            "required": false,
            "enum": [
              "ZZ",
              "AD",
              "AE",
              "AF",
              "AG",
              "AI",
              "AL",
              "AM",
              "AO",
              "AQ",
              "AR",
              "AS",
              "AT",
              "AU",
              "AW",
              "AX",
              "AZ",
              "BA",
              "BB",
              "BD",
              "BE",
              "BF",
              "BG",
              "BH",
              "BI",
              "BJ",
              "BL",
              "BM",
              "BN",
              "BO",
              "BQ",
              "BR",
              "BS",
              "BT",
              "BV",
              "BW",
              "BY",
              "BZ",
              "CA",
              "CC",
              "CD",
              "CF",
              "CG",
              "CH",
              "CI",
              "CK",
              "CL",
              "CM",
              "CN",
              "CO",
              "CR",
              "CU",
              "CV",
              "CW",
              "CX",
              "CY",
              "CZ",
              "DE",
              "DJ",
              "DK",
              "DM",
              "DO",
              "DZ",
              "EC",
              "EE",
              "EG",
              "EH",
              "ER",
              "ES",
              "ET",
              "FI",
              "FJ",
              "FK",
              "FM",
              "FO",
              "FR",
              "GA",
              "GB",
              "GD",
              "GE",
              "GF",
              "GG",
              "GH",
              "GI",
              "GL",
              "GM",
              "GN",
              "GP",
              "GQ",
              "GR",
              "GS",
              "GT",
              "GU",
              "GW",
              "GY",
              "HK",
              "HM",
              "HN",
              "HR",
              "HT",
              "HU",
              "ID",
              "IE",
              "IL",
              "IM",
              "IN",
              "IO",
              "IQ",
              "IR",
              "IS",
              "IT",
              "JE",
              "JM",
              "JO",
              "JP",
              "KE",
              "KG",
              "KH",
              "KI",
              "KM",
              "KN",
              "KP",
              "KR",
              "KW",
              "KY",
              "KZ",
              "LA",
              "LB",
              "LC",
              "LI",
              "LK",
              "LR",
              "LS",
              "LT",
              "LU",
              "LV",
              "LY",
              "MA",
              "MC",
              "MD",
              "ME",
              "MF",
              "MG",
              "MH",
              "MK",
              "ML",
              "MM",
              "MN",
              "MO",
              "MP",
              "MQ",
              "MR",
              "MS",
              "MT",
              "MU",
              "MV",
              "MW",
              "MX",
              "MY",
              "MZ",
              "NA",
              "NC",
              "NE",
              "NF",
              "NG",
              "NI",
              "NL",
              "NO",
              "NP",
              "NR",
              "NU",
              "NZ",
              "OM",
              "PA",
              "PE",
              "PF",
              "PG",
              "PH",
              "PK",
              "PL",
              "PM",
              "PN",
              "PR",
              "PS",
              "PT",
              "PW",
              "PY",
              "QA",
              "RE",
              "RO",
              "RS",
              "RU",
              "RW",
              "SA",
              "SB",
              "SC",
              "SD",
              "SE",
              "SG",
              "SH",
              "SI",
              "SJ",
              "SK",
              "SL",
              "SM",
              "SN",
              "SO",
              "SR",
              "SS",
              "ST",
              "SV",
              "SX",
              "SY",
              "SZ",
              "TC",
              "TD",
              "TF",
              "TG",
              "TH",
              "TJ",
              "TK",
              "TL",
              "TM",
              "TN",
              "TO",
              "TR",
              "TT",
              "TV",
              "TW",
              "TZ",
              "UA",
              "UG",
              "UM",
              "US",
              "UY",
              "UZ",
              "VA",
              "VC",
              "VE",
              "VG",
              "VI",
              "VN",
              "VU",
              "WF",
              "WS",
              "YE",
              "YT",
              "ZA",
              "ZM",
              "ZW"
            ],
            "description": "The address's country, in the two-letter format of ISO 3166."
          },
          {
            "name": "firstName",
            "type": "string",
            "required": false,
            "description": "Optional first name when it's representing recipient."
          },
          {
            "name": "lastName",
            "type": "string",
            "required": false,
            "description": "Optional last name when it's representing recipient."
          }
        ]
      },
      {
        "name": "phoneNumber",
        "type": "string",
        "required": false,
        "description": "The phone number associated with the customer profile."
      },
      {
        "name": "referenceId",
        "type": "string",
        "required": false,
        "description": "An optional second ID used to associate the customer profile with an entity in another system."
      },
      {
        "name": "note",
        "type": "string",
        "required": false,
        "description": "A custom note associated with the customer profile."
      },
      {
        "name": "birthday",
        "type": "string",
        "required": false,
        "description": "The birthday associated with the customer profile, in `YYYY-MM-DD` or `MM-DD` format."
      },
      {
        "name": "version",
        "type": "integer",
        "required": false,
        "description": "The current version of the customer profile."
      },
      {
        "name": "taxIds",
        "type": "CustomerTaxIds",
        "required": false,
        "description": "The tax ID associated with the customer profile.",
        "fields": [
          {
            "name": "euVat",
            "type": "string",
            "required": false,
            "description": "The EU VAT identification number for the customer."
          }
        ]
      }
    ],
    "example": {
      "customerId": "customer_id",
      "emailAddress": "New.Amelia.Earhart@example.com",
      "note": "updated customer note",
      "version": 2
    }
  },
  "customers delete": {
    "namespace": "customers",
    "method": "delete",
    "description": "Deletes a customer profile from a business.",
    "fields": [
      {
        "name": "customerId",
        "type": "string",
        "required": true,
        "description": "The ID of the customer to delete."
      },
      {
        "name": "version",
        "type": "integer",
        "required": false,
        "description": "The current version of the customer profile."
      }
    ],
    "example": {
      "customerId": "customer_id",
      "version": 1000000
    }
  },
  "catalog batchDelete": {
    "namespace": "catalog",
    "method": "batchDelete",
    "description": "Deletes a set of CatalogItems based on the provided list of target IDs and returns a set of successfully deleted IDs in the response.",
    "fields": [
      {
        "name": "objectIds",
        "type": "array<string>",
        "required": true,
        "description": "The IDs of the CatalogObjects to be deleted."
      }
    ],
    "example": {
      "objectIds": [
        "W62UWFY35CWMYGVWK6TWJDNI",
        "AA27W3M2GGTF3H6AVPNB77CK"
      ]
    }
  },
  "catalog batchGet": {
    "namespace": "catalog",
    "method": "batchGet",
    "description": "Returns a set of objects based on the provided ID.",
    "fields": [
      {
        "name": "objectIds",
        "type": "array<string>",
        "required": true,
        "description": "The IDs of the CatalogObjects to be retrieved."
      },
      {
        "name": "includeRelatedObjects",
        "type": "boolean",
        "required": false,
        "description": "If `true`, the response will include additional objects that are related to the requested objects."
      },
      {
        "name": "catalogVersion",
        "type": "integer",
        "required": false,
        "description": "The specific version of the catalog objects to be included in the response."
      },
      {
        "name": "includeDeletedObjects",
        "type": "boolean",
        "required": false,
        "description": "Indicates whether to include (`true`) or not (`false`) in the response deleted objects, namely, those with the `is_deleted` attribute set t…"
      },
      {
        "name": "includeCategoryPathToRoot",
        "type": "boolean",
        "required": false,
        "description": "Specifies whether or not to include the `path_to_root` list for each returned category instance."
      }
    ],
    "example": {
      "objectIds": [
        "W62UWFY35CWMYGVWK6TWJDNI",
        "AA27W3M2GGTF3H6AVPNB77CK"
      ],
      "includeRelatedObjects": true
    }
  },
  "catalog batchUpsert": {
    "namespace": "catalog",
    "method": "batchUpsert",
    "description": "Creates or updates up to 10,000 target objects based on the provided list of objects.",
    "fields": [
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": true,
        "description": "A value you specify that uniquely identifies this request among all your requests."
      },
      {
        "name": "batches",
        "type": "array<CatalogObjectBatch>",
        "required": true,
        "description": "A batch of CatalogObjects to be inserted/updated atomically."
      }
    ],
    "example": {
      "idempotencyKey": "789ff020-f723-43a9-b4b5-43b5dc1fa3dc",
      "batches": [
        {
          "objects": [
            {
              "type": "ITEM",
              "id": "id"
            },
            {
              "type": "ITEM",
              "id": "id"
            },
            {
              "type": "ITEM",
              "id": "id"
            },
            {
              "type": "TAX",
              "id": "id"
            }
          ]
        }
      ]
    }
  },
  "catalog list": {
    "namespace": "catalog",
    "method": "list",
    "description": "Returns a list of all CatalogObjects of the specified types in the catalog.",
    "fields": [
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "The pagination cursor returned in the previous response."
      },
      {
        "name": "types",
        "type": "string",
        "required": false,
        "description": "An optional case-insensitive, comma-separated list of object types to retrieve."
      },
      {
        "name": "catalogVersion",
        "type": "integer",
        "required": false,
        "description": "The specific version of the catalog objects to be included in the response."
      }
    ],
    "example": {
      "cursor": "cursor",
      "types": "types",
      "catalogVersion": 1000000
    }
  },
  "catalog search": {
    "namespace": "catalog",
    "method": "search",
    "description": "Searches for CatalogObject of any type by matching supported search attribute values, excluding custom attribute values on items or item variations, against one or more of the specified query filters.",
    "fields": [
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "The pagination cursor returned in the previous response."
      },
      {
        "name": "objectTypes",
        "type": "array<string>",
        "required": false,
        "description": "The desired set of object types to appear in the search results."
      },
      {
        "name": "includeDeletedObjects",
        "type": "boolean",
        "required": false,
        "description": "If `true`, deleted objects will be included in the results."
      },
      {
        "name": "includeRelatedObjects",
        "type": "boolean",
        "required": false,
        "description": "If `true`, the response will include additional objects that are related to the requested objects."
      },
      {
        "name": "beginTime",
        "type": "string",
        "required": false,
        "description": "Return objects modified after this timestamp, in RFC 3339 format, e.g., `2016-09-04T23:59:33.123Z`."
      },
      {
        "name": "query",
        "type": "CatalogQuery",
        "required": false,
        "description": "A query to be used to filter or sort the results.",
        "fields": [
          {
            "name": "sortedAttributeQuery",
            "type": "CatalogQuerySortedAttribute",
            "required": false,
            "description": "A query expression to sort returned query result by the given attribute."
          },
          {
            "name": "exactQuery",
            "type": "CatalogQueryExact",
            "required": false,
            "description": "An exact query expression to return objects with attribute name and value matching the specified attribute name and value exactly."
          },
          {
            "name": "setQuery",
            "type": "CatalogQuerySet",
            "required": false,
            "description": "A set query expression to return objects with attribute name and value matching the specified attribute name and any of the specified attri…"
          },
          {
            "name": "prefixQuery",
            "type": "CatalogQueryPrefix",
            "required": false,
            "description": "A prefix query expression to return objects with attribute values that have a prefix matching the specified string value."
          },
          {
            "name": "rangeQuery",
            "type": "CatalogQueryRange",
            "required": false,
            "description": "A range query expression to return objects with numeric values that lie in the specified range."
          },
          {
            "name": "textQuery",
            "type": "CatalogQueryText",
            "required": false,
            "description": "A text query expression to return objects whose searchable attributes contain all of the given keywords, irrespective of their order."
          },
          {
            "name": "itemsForTaxQuery",
            "type": "CatalogQueryItemsForTax",
            "required": false,
            "description": "A query expression to return items that have any of the specified taxes (as identified by the corresponding `CatalogTax` object IDs) enable…"
          },
          {
            "name": "itemsForModifierListQuery",
            "type": "CatalogQueryItemsForModifierList",
            "required": false,
            "description": "A query expression to return items that have any of the given modifier list (as identified by the corresponding `CatalogModifierList`s IDs)…"
          },
          {
            "name": "itemsForItemOptionsQuery",
            "type": "CatalogQueryItemsForItemOptions",
            "required": false,
            "description": "A query expression to return items that contains the specified item options (as identified the corresponding `CatalogItemOption` IDs)."
          },
          {
            "name": "itemVariationsForItemOptionValuesQuery",
            "type": "CatalogQueryItemVariationsForItemOptionValues",
            "required": false,
            "description": "A query expression to return item variations (of the CatalogItemVariation type) that contain all of the specified `CatalogItemOption` IDs."
          }
        ]
      },
      {
        "name": "limit",
        "type": "number",
        "required": false,
        "description": "A limit on the number of results to be returned in a single page."
      },
      {
        "name": "includeCategoryPathToRoot",
        "type": "boolean",
        "required": false,
        "description": "Specifies whether or not to include the `path_to_root` list for each returned category instance."
      }
    ],
    "example": {
      "objectTypes": [
        "ITEM"
      ],
      "query": {
        "prefixQuery": {
          "attributeName": "name",
          "attributePrefix": "tea"
        }
      },
      "limit": 100
    }
  },
  "catalog searchItems": {
    "namespace": "catalog",
    "method": "searchItems",
    "description": "Searches for catalog items or item variations by matching supported search attribute values, including custom attribute values, against one or more of the specified query filters.",
    "fields": [
      {
        "name": "textFilter",
        "type": "string",
        "required": false,
        "description": "The text filter expression to return items or item variations containing specified text in the `name`, `description`, or `abbreviation` att…"
      },
      {
        "name": "categoryIds",
        "type": "array<string>",
        "required": false,
        "description": "The category id query expression to return items containing the specified category IDs."
      },
      {
        "name": "stockLevels",
        "type": "array<string>",
        "required": false,
        "description": "The stock-level query expression to return item variations with the specified stock levels."
      },
      {
        "name": "enabledLocationIds",
        "type": "array<string>",
        "required": false,
        "description": "The enabled-location query expression to return items and item variations having specified enabled locations."
      },
      {
        "name": "cursor",
        "type": "string",
        "required": false,
        "description": "The pagination token, returned in the previous response, used to fetch the next batch of pending results."
      },
      {
        "name": "limit",
        "type": "number",
        "required": false,
        "description": "The maximum number of results to return per page."
      },
      {
        "name": "sortOrder",
        "type": "string",
        "required": false,
        "enum": [
          "DESC",
          "ASC"
        ],
        "description": "The order to sort the results by item names."
      },
      {
        "name": "productTypes",
        "type": "array<string>",
        "required": false,
        "description": "The product types query expression to return items or item variations having the specified product types."
      },
      {
        "name": "customAttributeFilters",
        "type": "array<CustomAttributeFilter>",
        "required": false,
        "description": "The customer-attribute filter to return items or item variations matching the specified custom attribute expressions."
      },
      {
        "name": "archivedState",
        "type": "string",
        "required": false,
        "enum": [
          "ARCHIVED_STATE_NOT_ARCHIVED",
          "ARCHIVED_STATE_ARCHIVED",
          "ARCHIVED_STATE_ALL"
        ],
        "description": "The query filter to return not archived (`ARCHIVED_STATE_NOT_ARCHIVED`), archived (`ARCHIVED_STATE_ARCHIVED`), or either type (`ARCHIVED_ST…"
      }
    ],
    "example": {
      "textFilter": "red",
      "categoryIds": [
        "WINE_CATEGORY_ID"
      ],
      "stockLevels": [
        "OUT",
        "LOW"
      ],
      "enabledLocationIds": [
        "ATL_LOCATION_ID"
      ],
      "limit": 100,
      "sortOrder": "ASC",
      "productTypes": [
        "REGULAR"
      ],
      "customAttributeFilters": [
        {
          "customAttributeDefinitionId": "VEGAN_DEFINITION_ID",
          "boolFilter": true
        },
        {
          "customAttributeDefinitionId": "BRAND_DEFINITION_ID",
          "stringFilter": "Dark Horse"
        },
        {
          "key": "VINTAGE",
          "numberFilter": {
            "min": "min",
            "max": "max"
          }
        },
        {
          "customAttributeDefinitionId": "VARIETAL_DEFINITION_ID"
        }
      ]
    }
  },
  "catalog updateItemModifierLists": {
    "namespace": "catalog",
    "method": "updateItemModifierLists",
    "description": "Updates the CatalogModifierList objects that apply to the targeted CatalogItem without having to perform an upsert on the entire item.",
    "fields": [
      {
        "name": "itemIds",
        "type": "array<string>",
        "required": true,
        "description": "The IDs of the catalog items associated with the CatalogModifierList objects being updated."
      },
      {
        "name": "modifierListsToEnable",
        "type": "array<string>",
        "required": false,
        "description": "The IDs of the CatalogModifierList objects to enable for the CatalogItem."
      },
      {
        "name": "modifierListsToDisable",
        "type": "array<string>",
        "required": false,
        "description": "The IDs of the CatalogModifierList objects to disable for the CatalogItem."
      }
    ],
    "example": {
      "itemIds": [
        "H42BRLUJ5KTZTTMPVSLFAACQ",
        "2JXOBJIHCWBQ4NZ3RIXQGJA6"
      ],
      "modifierListsToEnable": [
        "H42BRLUJ5KTZTTMPVSLFAACQ",
        "2JXOBJIHCWBQ4NZ3RIXQGJA6"
      ],
      "modifierListsToDisable": [
        "7WRC16CJZDVLSNDQ35PP6YAD"
      ]
    }
  },
  "catalog updateItemTaxes": {
    "namespace": "catalog",
    "method": "updateItemTaxes",
    "description": "Updates the CatalogTax objects that apply to the targeted CatalogItem without having to perform an upsert on the entire item.",
    "fields": [
      {
        "name": "itemIds",
        "type": "array<string>",
        "required": true,
        "description": "IDs for the CatalogItems associated with the CatalogTax objects being updated."
      },
      {
        "name": "taxesToEnable",
        "type": "array<string>",
        "required": false,
        "description": "IDs of the CatalogTax objects to enable."
      },
      {
        "name": "taxesToDisable",
        "type": "array<string>",
        "required": false,
        "description": "IDs of the CatalogTax objects to disable."
      }
    ],
    "example": {
      "itemIds": [
        "H42BRLUJ5KTZTTMPVSLFAACQ",
        "2JXOBJIHCWBQ4NZ3RIXQGJA6"
      ],
      "taxesToEnable": [
        "4WRCNHCJZDVLSNDQ35PP6YAD"
      ],
      "taxesToDisable": [
        "AQCEGCEBBQONINDOHRGZISEX"
      ]
    }
  },
  "catalog object upsert": {
    "namespace": "catalog object",
    "method": "upsert",
    "description": "Creates a new or updates the specified CatalogObject.",
    "fields": [
      {
        "name": "idempotencyKey",
        "type": "string",
        "required": true,
        "description": "A value you specify that uniquely identifies this request among all your requests."
      },
      {
        "name": "object",
        "type": "CatalogObject",
        "required": true,
        "description": "A CatalogObject to be created or updated."
      }
    ],
    "example": {
      "idempotencyKey": "af3d1afc-7212-4300-b463-0bfc5314a5ae",
      "object": {
        "type": "ITEM",
        "id": "id"
      }
    }
  },
  "catalog object get": {
    "namespace": "catalog object",
    "method": "get",
    "description": "Returns a single CatalogItem as a CatalogObject based on the provided ID.",
    "fields": [
      {
        "name": "objectId",
        "type": "string",
        "required": true,
        "description": "The object ID of any type of catalog objects to be retrieved."
      },
      {
        "name": "includeRelatedObjects",
        "type": "boolean",
        "required": false,
        "description": "If `true`, the response will include additional objects that are related to the requested objects."
      },
      {
        "name": "catalogVersion",
        "type": "integer",
        "required": false,
        "description": "Requests objects as of a specific version of the catalog."
      },
      {
        "name": "includeCategoryPathToRoot",
        "type": "boolean",
        "required": false,
        "description": "Specifies whether or not to include the `path_to_root` list for each returned category instance."
      }
    ],
    "example": {
      "objectId": "object_id",
      "includeRelatedObjects": true,
      "catalogVersion": 1000000,
      "includeCategoryPathToRoot": true
    }
  },
  "catalog object delete": {
    "namespace": "catalog object",
    "method": "delete",
    "description": "Deletes a single CatalogObject based on the provided ID and returns the set of successfully deleted IDs in the response.",
    "fields": [
      {
        "name": "objectId",
        "type": "string",
        "required": true,
        "description": "The ID of the catalog object to be deleted."
      }
    ],
    "example": {
      "objectId": "object_id"
    }
  }
};

export function getMethodMetadata(
  namespace: string,
  method: string,
): MethodMetadata | undefined {
  return METHOD_METADATA[`${namespace} ${method}`];
}
