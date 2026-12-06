---
title: Sideload Android apps with ADB
description: Install an APK from your computer over USB or Wi-Fi using Android Debug Bridge.
category: sideloading
platform: Android
difficulty: beginner
updated: 2026-12-06
---

> Starter draft. Verify each step on your own device before publishing.

Sideloading means installing an app from a file (an APK) instead of the Play Store. ADB lets you do it from your computer, which also works when the on-device installer is blocked or awkward.

## Before you start

- An Android phone or tablet and a USB cable
- A computer with [Android platform-tools](https://developer.android.com/tools/releases/platform-tools) downloaded and unzipped
- An APK you trust, from the developer's own site or a reputable source

## 1. Turn on USB debugging

1. Open **Settings > About phone** and tap **Build number** seven times to unlock Developer options.
2. Open **Settings > System > Developer options** (the location varies by brand).
3. Turn on **USB debugging**.

## 2. Connect and authorize

Plug the phone in, then from the platform-tools folder run:

```sh
adb devices
```

Accept the **Allow USB debugging?** prompt on the phone. The device should now be listed as `device`, not `unauthorized`.

## 3. Install the APK

```sh
adb install path/to/app.apk
```

To update an app and keep its data, add `-r`:

```sh
adb install -r path/to/app.apk
```

If the app ships as several split files (an `.apks` or a folder of APKs), install them together:

```sh
adb install-multiple base.apk split_config.arm64_v8a.apk
```

## Optional: install over Wi-Fi

On Android 11 and newer you can use wireless debugging:

1. In Developer options, turn on **Wireless debugging** and tap **Pair device with pairing code**.
2. On the computer, run `adb pair <ip>:<pairing-port>` and enter the code.
3. Run `adb connect <ip>:<port>` using the port shown on the main Wireless debugging screen.
4. Use `adb install` as above.

## Troubleshooting

- **`unauthorized`**: unplug, revoke USB debugging authorizations in Developer options, reconnect and accept the prompt again.
- **`INSTALL_FAILED_UPDATE_INCOMPATIBLE`**: the installed copy was signed with a different key. Uninstall it first (this removes its data).
- **`INSTALL_FAILED_OLDER_SDK`**: the app needs a newer Android version than your device runs.
- **Device not listed**: try another cable or port, and check your OEM's USB driver on Windows.

## Stay safe

APKs can contain anything. Download from the developer's official page when you can, compare the published checksum if one is offered, and keep Play Protect on. Android's sideloading policies are evolving, so check current Android documentation if an install is blocked unexpectedly.
