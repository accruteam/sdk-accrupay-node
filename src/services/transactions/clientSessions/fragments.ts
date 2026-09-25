import { gql } from '@api/gql';

export const MERCHANT_CLIENT_TRANSACTION_SESSION_BASE_FRAGMENT = gql(`
  fragment MerchantClientTransactionSessionBaseFragment on MerchantClientTransactionSession {
    id
    action
    kind
    methodType
    status
    providerCode
    providerCustomerCode
    providerStatus
    providerError
    providerLastSyncedAt
    providerLastVerifiedAt

    token
    tokenExpiresAt

    payload

    amount
    currency

    customerId
    merchantInternalCustomerCode
    merchantInternalTransactionCode

    startedAt
    completedAt
    canceledAt

    storePaymentMethod

    transactionProviderId
    paymentMethodId
    paymentPlanId

    createdAt
    updatedAt

    deviceId
    deviceIp
    deviceBrowser
    deviceOS
    deviceName
    deviceType

    billingFirstName
    billingLastName
    billingEmail
    billingPhone
    billingAddressLine1
    billingAddressLine2
    billingAddressCity
    billingAddressState
    billingAddressCountry
    billingAddressPostalCode

    shippingFirstName
    shippingLastName
    shippingEmail
    shippingPhone
    shippingAddressLine1
    shippingAddressLine2
    shippingAddressCity
    shippingAddressState
    shippingAddressCountry
    shippingAddressPostalCode

    userFirstName
    userLastName
    userEmail
    userPhone
    userBirthDate
    userLocale
    userLegalIdentifier
    userLegalIdentifierType
    userAddressLine1
    userAddressLine2
    userAddressCity
    userAddressState
    userAddressCountry
    userAddressPostalCode
  }
`);

export const MERCHANT_CLIENT_TRANSACTION_SESSION_FRAGMENT = gql(`
  fragment MerchantClientTransactionSessionFragment on MerchantClientTransactionSession {
    ...MerchantClientTransactionSessionBaseFragment

    paymentMethod {
      ...MerchantCustomerPaymentMethodFragment
    }

    transactionProvider {
      ...MerchantTransactionProviderFragment
    }

    transactions {
      ...MerchantTransactionBaseFragment
    }
  }
`);
