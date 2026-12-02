/**
 * User data interface for Linkrunner SDK
 */
export interface UserData {
  /**
   * Your customer user id. Required for `signup`; optional for `setUserData`, so
   * `setUserData` can be called right after `init` with only analytics ids.
   */
  id?: string;
  /** Optional user name */
  name?: string;
  /** Optional user phone number */
  phone?: string;
  /** Optional user email address */
  email?: string;
  /** Optional user creation timestamp */
  user_created_at?: string;
  /** Optional flag indicating if this is a first-time user */
  is_first_time_user?: boolean;
  /** Optional Mixpanel distinct ID */
  mixpanel_distinct_id?: string;
  /** Optional Amplitude device ID */
  amplitude_device_id?: string;
  /** Optional PostHog distinct ID */
  posthog_distinct_id?: string;
  /** Optional Braze device ID */
  braze_device_id?: string;
  /** Optional Google Analytics app instance ID */
  ga_app_instance_id?: string;
  /** Optional Google Analytics session ID */
  ga_session_id?: string;
  /** Optional Netcore device GUID */
  netcore_device_guid?: string;
  /** Optional MoEngage user ID */
  moengage_user_id?: string;
}

/**
 * Campaign data from attribution
 */
export interface CampaignData {
  /** Campaign identifier */
  id: string;
  /** Campaign name */
  name: string;
  /** Campaign type */
  type: string;
  /** Optional ad network name */
  adNetwork?: string | null;
  /** Installation timestamp */
  installedAt: string;
  /** Optional store click timestamp */
  storeClickAt?: string | null;
  /** Optional campaign group name */
  groupName?: string;
  /** Optional asset name */
  assetName?: string;
  /** Optional asset group name */
  assetGroupName?: string;
  /** Optional ad network campaign ID */
  adNetworkCampaignId?: string;
  /** Optional ad set ID */
  adSetId?: string;
  /** Optional ad set name */
  adSetName?: string;
  /** Optional ad creative ID */
  adCreativeId?: string;
  /** Optional ad creative name */
  adCreativeName?: string;
}

/**
 * Attribution data returned from the SDK
 */
export interface AttributionData {
  /** Optional deeplink URL */
  deeplink?: string;
  /** Optional campaign data */
  campaignData?: CampaignData;
  /** Android only. */
  gaid?: string | null;
  /** iOS only, null when ATT is not authorized. */
  idfa?: string | null;
}

/**
 * Integration data for third-party platforms
 */
export interface IntegrationData {
  /** Optional CleverTap ID */
  clevertapId?: string;
}

/**
 * Payment type enumeration
 * @deprecated Pass the payment name as the trackEvent eventName, for example 'FIRST_PAYMENT'
 */
export type PaymentType =
  | 'FIRST_PAYMENT'
  | 'WALLET_TOPUP'
  | 'FUNDS_WITHDRAWAL'
  | 'SUBSCRIPTION_CREATED'
  | 'SUBSCRIPTION_RENEWED'
  | 'DEFAULT'
  | 'ONE_TIME'
  | 'RECURRING';

/**
 * Payment status enumeration
 */
export const PaymentStatus = {
  PAYMENT_INITIATED: 'PAYMENT_INITIATED',
  PAYMENT_COMPLETED: 'PAYMENT_COMPLETED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  PAYMENT_CANCELLED: 'PAYMENT_CANCELLED',
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

/**
 * Options for SDK initialization
 */
export interface InitOptions {
  /** Required authentication token */
  token: string;
  /** Optional secret key for request signing */
  secretKey?: string;
  /** Optional key ID for request signing */
  keyId?: string;
  /** Optional flag to disable IDFA collection on iOS */
  disableIdfa?: boolean;
  /** Optional flag to enable debug logging */
  debug?: boolean;
  /**
   * Optional flag to stop collection of every device-level identifier (advertising IDs, Android ID, IDFV,
   * local IP, carrier) on Android and iOS. `true` stays on across launches until init is called with `false`.
   * Leave it unset to keep the stored value. Default off.
   */
  privacyMode?: boolean;
  /** SDK package version */
  packageVersion: string;
}

/**
 * Options for user signup
 */
export interface SignupOptions {
  /** Required user data; signup requires `id` */
  userData: UserData & { id: string };
  /** Optional additional data */
  data?: Record<string, any>;
}

/**
 * Options for setting user data
 */
export interface SetUserDataOptions {
  /** Required user data */
  userData: UserData;
}

/**
 * Options for capturing payment
 * @deprecated Use trackEvent with amount, paymentId and currency in eventData
 */
export interface CapturePaymentOptions {
  /** Required payment identifier */
  paymentId: string;
  /** Required user identifier; pass "" to fall back to the stored signup user_id */
  userId: string;
  /** Required payment amount */
  amount: number;
  /** Optional payment type (defaults to 'DEFAULT') */
  type?: PaymentType;
  /** Optional payment status (defaults to 'PAYMENT_COMPLETED') */
  status?: PaymentStatus;
}

/**
 * Options for removing payment
 * @deprecated Send the same paymentId with status PAYMENT_CANCELLED through trackEvent
 */
export interface RemovePaymentOptions {
  /** Optional payment identifier */
  paymentId?: string;
  /** Required user identifier */
  userId: string;
}

/**
 * Options for tracking events
 */
export interface TrackEventOptions {
  /** Required event name */
  eventName: string;
  /** Optional event data */
  eventData?: Record<string, any>;
  /** Optional event identifier (string or number) */
  eventId?: string;
}

/**
 * Options for setting additional integration data
 */
export interface SetAdditionalDataOptions {
  /** Required integration data */
  integrationData: IntegrationData;
}

/**
 * Options for enabling PII hashing
 */
export interface EnablePIIHashingOptions {
  /** Flag to enable or disable PII hashing */
  enabled: boolean;
}

/**
 * Options for setting the push notification token
 */
export interface SetPushTokenOptions {
  /** Required push notification token (FCM on Android, APNs on iOS) */
  pushToken: string;
}

/**
 * Options for setting the customer user ID
 */
export interface SetCustomerUserIdOptions {
  /** Required customer user ID */
  userId: string;
}

/**
 * Options for attributing a preloaded install to a partner campaign
 */
export interface SetPreinstallAttributionOptions {
  /** Required preload campaign code */
  campaign: string;
  /** Optional preload partner id */
  partner?: string;
  /** Optional partner site id */
  siteId?: string;
}

/**
 * Options for handling a deeplink
 */
export interface HandleDeeplinkOptions {
  /** The full deeplink URL that opened the app */
  deeplinkUrl: string;
}

/**
 * Deeplink data returned from handleDeeplink
 */
export interface DeeplinkData {
  /** Whether the deeplink originated from Linkrunner */
  isLinkrunner: boolean;
  /** The resolved deeplink URL */
  deeplink?: string;
  /** Whether the deeplink is still being processed */
  processing?: boolean;
}

/**
 * Result from handleDeeplink (native bridge shape)
 */
export interface HandleDeeplinkResult {
  /** Deeplink data, when available */
  data?: DeeplinkData;
}

/**
 * Result from getAttributionData
 */
export interface AttributionDataResult {
  /** Attribution data */
  data: AttributionData;
}

/**
 * Main Linkrunner plugin interface
 */
export interface LinkrunnerPlugin {
  /**
   * Initialize the Linkrunner SDK
   * @param options Initialization options including token and optional parameters
   */
  init(options: InitOptions): Promise<void>;

  /**
   * Register a new user signup
   * @param options Signup options including user data and optional additional data
   */
  signup(options: SignupOptions): Promise<void>;

  /**
   * Update user data
   * @param options User data to update
   */
  setUserData(options: SetUserDataOptions): Promise<void>;

  /**
   * Capture a payment event
   * @param options Payment details including user ID, amount, type, and status
   * @deprecated Use trackEvent(eventName, { amount, paymentId, currency, userId }) instead
   */
  capturePayment(options: CapturePaymentOptions): Promise<void>;

  /**
   * Remove or refund a payment
   * @param options Payment removal details including user ID and optional payment ID
   * @deprecated Send the same paymentId with status PAYMENT_CANCELLED through trackEvent
   */
  removePayment(options: RemovePaymentOptions): Promise<void>;

  /**
   * Track an in-app event; eventData with amount, paymentId and currency records a payment
   * @param options Event details including name, data and optional ID
   */
  trackEvent(options: TrackEventOptions): Promise<void>;

  /**
   * Retrieve attribution data
   * @returns Attribution data including campaign information and deeplink
   */
  getAttributionData(): Promise<AttributionDataResult>;

  /**
   * Set additional integration data for third-party platforms
   * @param options Integration data including platform identifiers
   */
  setAdditionalData(options: SetAdditionalDataOptions): Promise<void>;

  /**
   * Enable or disable PII hashing
   * @param options Options to enable or disable PII hashing
   */
  enablePIIHashing(options: EnablePIIHashingOptions): Promise<void>;

  /**
   * Set the push notification token for the device
   * @param options Options containing the push token
   */
  setPushToken(options: SetPushTokenOptions): Promise<void>;

  /**
   * Set the customer user ID
   * @param options Options containing the customer user ID
   */
  setCustomerUserId(options: SetCustomerUserIdOptions): Promise<void>;

  /**
   * Attribute this install to a preload partner campaign; call before init. Android only, resolves without effect on iOS
   * @param options Options containing the campaign and optional partner and site id
   */
  setPreinstallAttribution(options: SetPreinstallAttributionOptions): Promise<void>;

  /**
   * Handle a deeplink for re-engagement attribution
   * @param options Options containing the deeplink URL
   * @returns Deeplink data wrapped in a result object
   */
  handleDeeplink(options: HandleDeeplinkOptions): Promise<HandleDeeplinkResult>;

  /**
   * Get the SDK package version
   * @returns Object containing the version string
   */
  getPackageVersion(): Promise<{ version: string }>;
}
