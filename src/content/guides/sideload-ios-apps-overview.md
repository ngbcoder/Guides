---
title: Sideloading on iPhone and iPad, the options
description: A plain-English overview of the main ways to install apps outside the App Store on iOS.
category: sideloading
platform: iOS
difficulty: intermediate
updated: 2026-12-06
---

> Starter draft. iOS sideloading rules change often, so confirm each tool's current requirements on its official site.

Apple restricts where iOS apps can come from, but there are a few legitimate routes. This page compares them so you can pick one, and later guides can walk through each in detail.

## The main options

### 1. Developer-signed installs (AltStore, SideStore, Sideloadly)

These tools sign an app with your own Apple ID and install it on your device.

- A free Apple ID produces certificates that expire after 7 days, so apps must be refreshed regularly. Free accounts are also limited in how many apps can be active at once.
- A paid Apple Developer account gives longer-lived certificates.
- **AltStore** uses a helper app (AltServer) on your computer to refresh over Wi-Fi.
- **SideStore** aims to do the refreshing on-device with less reliance on a computer.
- **Sideloadly** is a desktop tool for one-off installs of IPA files.

### 2. Alternative app marketplaces (EU)

Under the EU's Digital Markets Act, Apple allows alternative app marketplaces and web distribution for users in the European Union. Availability depends on your Apple ID region and the marketplace itself.

### 3. TestFlight and Xcode

Developers can distribute builds through TestFlight, or install their own builds from Xcode. Useful if the app's developer offers a beta.

## Which should I pick?

| You want to... | Try |
| --- | --- |
| Install one IPA once | Sideloadly |
| Keep a few apps installed long term | AltStore or SideStore |
| Use a third-party store legally and natively | An EU alternative marketplace, if you qualify |
| Test a developer's beta | TestFlight |

## Stay safe

Signing an app with your Apple ID gives it the same access any installed app has. Only install IPAs from developers you trust, and use a separate Apple ID if you are uneasy.
