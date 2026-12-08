# LifeFlow

**LifeFlow** is a Windows-first personal wellness dashboard inspired by the supplied health dashboard reference and lime-green app mark.

## Features

- First-run profile setup: first and last name, date of birth, optional age, height, weight, email, phone and country. No password is requested.
- Personal greeting based on the time of day.
- Overview dashboard for steps, sleep, weight, hydration and weekly activity.
- Activity, nutrition, sleep, progress and goals sections.
- Free, Pro and Max plan comparison.
- Responsive layout for desktop and smaller screens.
- Tauri 2 Windows desktop shell and generated app icon assets.
- GitHub Actions workflow to build a Windows NSIS installer.

## Plans (display pricing)

| Plan | Monthly price | Included |
|---|---:|---|
| Free | LKR 0 | Basic dashboard, daily logs, 3 goals, weekly summary |
| Pro | LKR 1,490 | Advanced trends, unlimited goals, reminders, monthly reports |
| Max | LKR 2,990 | Pro features, deeper insights, exports, premium reports |

## Run locally

1. Install Node.js 22 and Rust stable (MSVC toolchain).
2. Install the Windows prerequisites from the [Tauri guide](https://v2.tauri.app/start/prerequisites/).
3. Run `npm install`.
4. Run `npm run icons` to generate platform icon files from `public/lifeflow-icon.svg`.
5. Run `npm run tauri dev` to open the Windows desktop app.
6. Run `npm run tauri build` to create the Windows NSIS installer.

For a browser preview, use `npm run dev`.

## Important scope & privacy

This repository contains a functional UI prototype. Profile and sample tracking data are stored in localStorage on the current device; there is no password, backend, cloud sync, health-device integration, real medical data connection, subscription checkout or premium entitlement enforcement. The dashboard includes sample values and manual interactions; it is not a medical device and does not provide medical advice. Do not rely on the sample wellness figures for health decisions.

## GitHub Actions

The workflow at `.github/workflows/windows-build.yml` builds a Windows NSIS installer and uploads it as a workflow artifact. The build must complete successfully on GitHub Actions before an installer can be downloaded.
