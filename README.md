# LifeFlow

LifeFlow is a Windows-first personal wellness desktop app built with React, Vite and Tauri 2.

## Development

- `npm install`
- `npm run dev` for the browser preview
- `npm run tauri dev` for the Windows desktop app
- `npm run tauri build` to build the Windows installer

## Guest access

The welcome screen offers **Continue as guest**. Guest setup asks only for a display name and stores the profile locally on that device.

## Background updates

The desktop app checks for signed updates quietly when it starts. When a newer signed release is available, it downloads and installs it in the background, then relaunches LifeFlow. No update toast or notification is shown. The Settings page displays the current app version and update status.

**One-time release signing setup is required before background updates can work:**

1. On a trusted development computer, run `npm run tauri -- signer generate -w ~/.tauri/lifeflow.key` (Windows PowerShell: use a path such as `$HOME\.tauri\lifeflow.key`).
2. Copy the generated *public key* into `plugins.updater.pubkey` in `src-tauri/tauri.conf.json`, replacing `MINISIGN_PUBLIC_KEY_REQUIRED`.
3. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `TAURI_SIGNING_PRIVATE_KEY`: the full contents of the generated private key file.
   - `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`: the password used when generating the key (leave the secret empty only if the key was generated without a password).
4. Never commit or share the private signing key. Keep a secure backup.

After signing is configured, each push to `main` increments the patch version, builds a signed Windows installer, and publishes a GitHub Release with the updater manifest. Installed copies check for that release at next launch.

Until the public key and GitHub signing secrets are configured, the workflow can build an installer artifact but cannot publish a trusted automatic update. The Settings page deliberately says updates are on the way rather than claiming silent updates are active.

## Membership code

The membership page accepts the promotional code configured in the app. A real two-person global redemption limit still requires a shared server-side claim store; local-only storage cannot enforce a global limit across computers.

## Privacy

The starter app stores profile and demo wellness data locally. It does not ask for a password, connect to a medical provider, or process subscription payments. LifeFlow is not a medical service.
