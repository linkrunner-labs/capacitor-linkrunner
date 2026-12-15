# Changelog

## [3.7.0] - 2026-12-15

### Added

- `setPreinstallAttribution(partner, campaign?, siteId?)` attributes the install to a preload partner. Call it before `init`. On Android it calls the native SDK's `setPreinstallAttribution`. On iOS and web it resolves and does nothing, since there is no preload attribution there. An empty `partner` throws.

### Changed

- Android: bundles `io.linkrunner:android-sdk:5.4.0`. On `init` the SDK also reads OEM preload markers (system properties, preload config files and the `LR_PRE_INSTALL_PATH` / `LR_PRE_INSTALL_NAME` manifest meta-data) and sends them with the install, so a preloaded app needs no code change. A plain value in a preload file (for example `com.example.app=huawei`) is read as the partner; a JSON value can also carry the campaign (`c`) and site (`site_id`). This matches the format of existing `pre_install` files. Set the `LR_PREINSTALL_DISABLED` manifest meta-data to `true` to turn it off. No new permissions. Run `npx cap sync` after upgrading.

- Android: bundles `io.linkrunner:android-sdk:5.4.0`. On `init` the SDK also reads OEM preload markers (system properties, preload config files and the `LR_PRE_INSTALL_PATH` / `LR_PRE_INSTALL_NAME` manifest meta-data) and sends them with the install, so a preloaded app needs no code change. Set the `LR_PREINSTALL_DISABLED` manifest meta-data to `true` to turn it off. No new permissions. Run `npx cap sync` after upgrading.
- iOS is unchanged (`LinkrunnerKit 5.3.1`).

## [3.6.0] - 2026-12-15

### Changed

- Android SDK bumped to `io.linkrunner:android-sdk:5.6.0` and iOS SDK to `LinkrunnerKit` 5.5.0. `device_data` now carries build facts (debuggable flag, installer, emulator, App Store environment) so Linkrunner can tell a local or test build from a store install. Every value comes from the OS and none identifies the device or user.
- No API changes.

## [3.5.0] - 2026-12-15

### Changed

- Android SDK bumped to `io.linkrunner:android-sdk:5.5.0` and iOS SDK to `LinkrunnerKit` 5.4.0. `getAttributionData` and `handleDeeplink` no longer wait for init on a new install, so attribution and deferred deeplinks arrive sooner on the first launch. Events, signup, user data and payments still wait for init.
- No API changes.

## [3.4.0] - 2026-12-15

### Changed

- Android SDK bumped to `io.linkrunner:android-sdk:5.4.0`. The SDK is much smaller: about 397 KB instead of 1,179 KB in an app with no other libraries, and about 312 KB instead of 372 KB in an app that already ships OkHttp, Gson and AndroidX. Requests, headers and signatures are unchanged. It no longer pulls in `appcompat`, `core-ktx`, `lifecycle-runtime-ktx`, `lifecycle-process`, `work-runtime`, `retrofit`, `converter-gson`, `gson`, `okhttp`, `play-services-ads-identifier` or `kotlinx-coroutines-play-services`. If your app uses any of these without declaring them itself, add them to your `build.gradle`.
- iOS SDK bumped to `LinkrunnerKit` 5.3.3. The ODM lookup now returns on its 5 second timeout even if Google's callback never arrives, the raw `odm_info` value is no longer printed in debug builds, and requests queued before a relaunch are no longer sent without signature headers.
- The bundled iOS SDK is compiled for size (`-Osize`), so it adds about 16% less code.
- The Android plugin no longer declares the SDK's own libraries (AndroidX, Retrofit, OkHttp logging, Play services). It keeps only `kotlinx-coroutines-android`, which it compiles against.
- No API changes.

## [3.3.3] - 2026-12-14

### Fixed

- Android SDK bumped to `io.linkrunner:android-sdk:5.3.1`. The Play install referrer is no longer read on the main thread. The SDK called `getInstallReferrer()`, a blocking binder call to the Play Store, inside a callback that Android delivers on the main thread. On devices where the Play Store answered slowly this blocked the UI thread during `init` and caused ANRs ("Input dispatching timed out", "Slow Binder call" in `BaseProxy`). The call now runs on a background thread. No app changes needed.
- iOS is unchanged (`LinkrunnerKit` 5.3.2).

## [3.3.2] - 2026-12-10

### Fixed

- iOS: `LinkrunnerKit` moves to 5.3.2, which fixes the App Store Connect rejection ITMS-91064 ("NSPrivacyTracking must be true if NSPrivacyTrackingDomains isn't empty") seen on builds with 5.3.1. The SDK's privacy manifest now sets `NSPrivacyTracking` to `false` with no tracking domains. Collected data types are unchanged, and the IDFA is still read only after ATT is authorised. The Swift package now pins `exact: "5.3.2"`, so a build can no longer resolve 5.3.1. Run `npx cap sync` after upgrading.
- iOS: the iOS SDK is now bundled with the plugin for CocoaPods installs, so `pod install` no longer needs the `LinkrunnerKit` pod from CocoaPods trunk (read-only since 2 December 2026). The bundled copy is `LinkrunnerKit` 5.3.2 and ships its privacy manifest as `CapacitorLinkrunner_LinkrunnerKitPrivacy.bundle`. Swift Package Manager installs keep using the `linkrunner-ios` package. No app changes needed. If your Podfile adds `pod 'LinkrunnerKit'` by hand, remove that line.
- Android is unchanged (`io.linkrunner:android-sdk:5.3.0`).

## [3.3.1] - 2026-11-24

### Changed

- iOS: `LinkrunnerKit` moves to 5.3.1, which ships a privacy manifest (`PrivacyInfo.xcprivacy`). Xcode's privacy report for your app now lists Linkrunner's collected data types and its `UserDefaults` use, so you no longer need to declare them by hand. The CocoaPods dependency is now `~> 5.3.1` and the Swift package `from: "5.3.1"`. Run `pod install` (or resolve packages) after upgrading.
- Android is unchanged (`io.linkrunner:android-sdk:5.3.0`).

## [3.3.0] - 2026-11-17

### Changed

- Bundles native Android SDK `io.linkrunner:android-sdk:5.3.0` and iOS SDK `LinkrunnerKit 5.3.0`. Requests are saved to an on-device queue and sent in order while the app runs, so they survive the app being killed or going offline. On Android this replaces one WorkManager job per call, which could start the app in the background and cause ANRs. Run `npx cap sync` after upgrading.

### Fixed

- Android: a tracked event or payment keeps the user id from when it was tracked, so events still waiting to be sent are no longer sent under a user who signed in later.
- Android: sending no longer slows to about 1 request every 2 seconds while the app's main thread is busy.
- Release builds no longer write the project token or user details (name, email, phone) to logcat or the console. The native SDKs log only when debug is on, and mask those values even then.

## [3.2.0] - 2026-11-14

### Added

- The SDK now reads the Meta (Facebook) SDK's anonymous ID when your app bundles the Meta SDK, and sends it with `init`, `signup`, `trackEvent` and `capturePayment`. The backend forwards it to Meta as `anon_id`, giving Meta the same match key it already has from the Meta SDK on the device. No app code changes and no new dependency: the lookup resolves at runtime and sends nothing when the Meta SDK is absent.
- Opt out at build time: `<meta-data android:name="io.linkrunner.sdk.MetaAnonymousIdCollectionEnabled" android:value="false" />` in `AndroidManifest.xml`, and a `LinkrunnerMetaAnonymousIdCollectionEnabled` Boolean set to `NO` in `Info.plist`.
- Not sent when `privacyMode` is on.

### Changed

- Native SDKs bumped to `io.linkrunner:android-sdk:5.2.0` and `LinkrunnerKit 5.2.0`. The CocoaPods dependency moves from `~> 5.1.0` to `~> 5.2.0`, since the old range excludes 5.2.0.

## [3.1.0] - 2026-11-13

### Added

- `privacyMode` parameter on `init`, passed last: `linkrunner.init(token, secretKey, keyId, disableIdfa, debug, privacyMode)`. Use it for apps directed at children (COPPA, Apple Kids Category, Google Play Families).
  - `true` stops collection of every device-level identifier. Only the SDK-generated install instance ID identifies the install. On Android the SDK skips GAID, App Set ID, Android ID, local IP, carrier name and the Meta install referrer. On iOS it skips IDFA and never shows the ATT prompt, skips IDFV, sends the generic model instead of the device name, and skips Google ODM and SKAdNetwork conversion values.
  - The SDK still sends the install instance ID, device metadata (brand, model, OS version, locale, connectivity), the Google Play install referrer (Android) and the Apple AdServices attribution token (iOS). Data your app passes in (`signup`, `setUserData`, `setPushToken`, `setAdditionalData`) is still sent.
  - `true` stays on across launches until you call `init` with `false`. Leave it unset to keep the stored value. Default off.
  - Google iOS match rate drops, because IDFV is Google's fallback ID. Server-side IP matching still works.

### Changed

- Bumped the native Android SDK to `io.linkrunner:android-sdk:5.1.0`.
- Bumped the native iOS SDK to `LinkrunnerKit 5.1.0` (podspec and Package.swift).

## [3.0.0] - 2026-11-08

### Changed

- Payments are now in-app events sent with `trackEvent`. Put `amount`, `paymentId` and `currency` in `eventData` and the event is recorded as a payment. `userId` is required for a payment (pass `''` to use the user from `signup`), and `status` is optional and defaults to `PAYMENT_COMPLETED`. Other keys stay as event data. Events without those three keys work exactly as before.
- The native SDKs validate a payment before sending it. `paymentId` without `amount` or `currency`, a negative amount, a currency that is not 3 letters, a blank `paymentId` or an unknown `status` is rejected and nothing is sent.
- Bumped the native Android SDK to `io.linkrunner:android-sdk:5.0.0`.
- Bumped the native iOS SDK to `LinkrunnerKit 5.0.0` (podspec and Package.swift).
- `PaymentStatus` is exported as a runtime object, so you can write `PaymentStatus.PAYMENT_COMPLETED` (`import { PaymentStatus } from 'capacitor-linkrunner'`). Plain strings such as `'PAYMENT_COMPLETED'` still work.

### Deprecated

- `capturePayment` and `removePayment` are deprecated. They still work as before on the old endpoint and will be removed in a future major version. Send payments with `trackEvent`. To record a refund, send the same `paymentId` with `status: 'PAYMENT_CANCELLED'`.
- The `PaymentType` type and the `CapturePaymentOptions` / `RemovePaymentOptions` interfaces are deprecated with them. `PaymentStatus` is shared by both paths.

### Migration

Before:

```ts
await linkrunner.capturePayment({
  paymentId: 'order_123',
  userId: 'user_1',
  amount: 499,
  type: 'FIRST_PAYMENT',
  status: 'PAYMENT_COMPLETED',
});
```

After:

```ts
await linkrunner.trackEvent('FIRST_PAYMENT', {
  amount: 499,
  paymentId: 'order_123',
  currency: 'INR',
  userId: 'user_1',
  status: PaymentStatus.PAYMENT_COMPLETED,
});
```

Rename `capturePayment` to `trackEvent`, pass the old `type` as the event name with the same spelling, and move the fields into `eventData`. `currency` is new and required.

### Payment names and dashboard mappings

The event name you pass to `trackEvent` becomes the payment type in reports and in your dashboard event mappings, and it is stored exactly as you send it. If you used one of the old payment types, pass it in uppercase exactly as before (for example `FIRST_PAYMENT` or `DEFAULT`), so your existing mappings, reports and partner templates keep working with no change. A different spelling such as `first_payment` is a new payment type. If you pick a new name such as `purchase`, add a mapping for it in the dashboard before you release, or those payments are not sent to ad networks. `capturePayment` without a type was stored as `DEFAULT`.

## [2.4.2] - 2026-11-02

- Bumped the native iOS SDK to `LinkrunnerKit 4.3.2`. Fixes SKAdNetwork postbacks arriving with no conversion value on iOS 17.4 and above. LinkrunnerKit 4.1.0 to 4.3.1 called only `AdAttributionKit.Postback.updateConversionValue` on those versions, and Apple mirrors SKAdNetwork updates into AdAttributionKit but not the other way round, so installs from SKAdNetwork-signed networks such as Meta and Google got postbacks with no conversion value. 4.3.2 calls both `Postback.updateConversionValue` and `SKAdNetwork.updatePostbackConversionValue`. No API changes. Android is unchanged (`io.linkrunner:android-sdk:4.4.0`).

## [2.4.1] - 2026-10-25

- Bumped the native iOS SDK to `LinkrunnerKit 4.3.1`. Fixes an `EXC_BAD_ACCESS (KERN_INVALID_ADDRESS)` crash at app launch on iOS, in frames like `DeviceData`, `getAttributionToken`, `setUserData` and `makeRequestWithRetry`, that could happen when `init`, `setUserData`, `trackEvent` and other calls ran at the same time. LinkrunnerKit 4.1.0 to 4.3.0 shared the cached AdServices token between those calls without a lock, and every piece of shared state is now locked. No API changes. Android is unchanged (`io.linkrunner:android-sdk:4.4.0`).

## [2.4.0] - 2026-10-23

- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.4.0`. Android device data now includes `device_model` (`Build.MODEL`, for example `SM-M315F`), so Device Model is filled for Android users on the dashboard and in ad network postbacks. `device_name` is unchanged. No API changes. iOS is unchanged (`LinkrunnerKit 4.3.0`).

## [2.3.2] - 2026-10-21

- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.3.2`. Fixes a launch crash (`NoSuchMethodException: androidx.work.impl.WorkDatabase_Impl.<init>`) in Android release builds shrunk by R8 on Android Gradle Plugin 9, for example Expo 58 release builds where shrinking is on by default. With only that crash patched, `init`, `signup`, `trackEvent`, `capturePayment` and the other queued calls were never sent. The native SDK's consumer ProGuard rules now keep the constructors WorkManager creates by reflection, so apps need no rule of their own. No API changes. iOS is unchanged (`LinkrunnerKit 4.3.0`).

## [2.3.1] - 2026-10-19

- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.3.1`. On Android, `init`, `signup`, `setUserData` and `setCustomerUserId` no longer run Keystore encryption or blocking disk writes on the main thread, which could freeze the app and cause ANRs on slow devices. A normal app launch now does no Keystore write, and the WebView user agent is cached so it is not rebuilt on every cold start. No API changes. iOS is unchanged (`LinkrunnerKit 4.3.0`).

## [2.3.0] - 2026-10-12

- `setUserData` no longer needs a customer user id, so it can be called right after `init`. `UserData.id` is now optional: pass only the analytics ids you have (for example `mixpanel_distinct_id`, `amplitude_device_id`, `posthog_distinct_id`) and add `id` later, once your app knows the user. Linkrunner sets its attribution properties (`lr_campaign`, `lr_ad_network`) on the profiles of the analytics tools you identified, when that integration is configured for your project. `signup` still requires `id`.
- An id-less `setUserData` call no longer clears the stored customer user id, so custom events keep their `user_id`.
- Added `UserData.moengage_user_id`, so MoEngage profiles receive Linkrunner attribution.
- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.3.0` and the native iOS SDK to `LinkrunnerKit 4.3.0` (podspec and Package.swift).

## [2.2.0] - 2026-10-08

- `getAttributionData()` now returns `gaid` and `idfa` in `data`: the advertising identifiers Linkrunner recorded the install with. Use them to join Linkrunner attribution with your own data instead of reading the identifier again on the device. Each is a string when available and absent otherwise. `gaid` is only set on Android and `idfa` only on iOS (when App Tracking Transparency is authorized).
- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.2.0`.
- Bumped the native iOS SDK to `LinkrunnerKit 4.2.0` (podspec and Package.swift).
- Fixed the plugin failing to compile against native SDK 4.1.x and later: `capturePayment` passed an optional `paymentId` where the native SDKs require one. It now rejects the call with `paymentId is required` when it is missing or empty, matching the TypeScript type.

## [2.1.2] - 2026-10-04

- `enablePIIHashing(true)` now hashes `name`, `email` and `phone` on Android. Before, the native Android SDK stored the flag but never applied it, so `signup` and `setUserData` sent those fields in plain text while iOS sent SHA-256 hashes. Android now sends the same lowercase SHA-256 hex as iOS, so the same input gives the same hash on both platforms. Nothing changes when hashing is off.
- Calling `enablePIIHashing()` before `init()` no longer fails on Android (native SDK used to throw `Context not set`).
- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.1.1`.
- Bumped the native iOS SDK to `LinkrunnerKit 4.1.0` (podspec and Package.swift).

## [2.1.1] - 2026-07-23

- Bumped the native Android SDK to `io.linkrunner:android-sdk:4.0.2` to prevent signup from sending an empty install instance ID when it runs concurrently with initialization.

## [2.1.0] - 2026-07-09

- Exposed ad-network attribution fields in `campaign_data`: `adNetworkCampaignId`, `adSetId`, `adSetName`, `adCreativeId`, `adCreativeName`.
- Bumped underlying `LinkrunnerKit` (iOS) dependency to `4.0.1`
- Bumped underlying `io.linkrunner:android-sdk` (Android) dependency to `4.0.1`

## [2.0.0] - 2026-06-30

- **Breaking:** `paymentId` is now required in `capturePayment`; the call throws before dispatch when it is missing
- Bumped underlying `LinkrunnerKit` (iOS) dependency to `4.0.0`
- Bumped underlying `io.linkrunner:android-sdk` (Android) dependency to `4.0.0`

## [1.2.0] - 2026-06-05

- Added `setPushToken` method for registering FCM (Android) and APNs (iOS) push notification tokens
- Added `handleDeeplink` method for re-engagement attribution when the app is opened via a deeplink
- Bumped underlying `LinkrunnerKit` (iOS) dependency to `3.10.0`
- Bumped underlying `io.linkrunner:android-sdk` (Android) dependency to `3.8.1`

## [1.1.0] - 2026-03-21

- Added `netcore_device_guid` field to `UserData` interface for Netcore integration support

## [1.0.1] - Initial Release

- Initial release of Capacitor Linkrunner plugin
