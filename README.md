# LifeFlow

LifeFlow is a Windows-first personal wellness desktop app built with React, Vite and Tauri 2.

## Development

- `npm install`
- `npm run dev` for the browser preview
- `npm run tauri dev` for the Windows desktop app
- `npm run tauri build` to build the Windows installer

## Guest access

The welcome screen offers **Continue as guest**. Guest setup asks only for a display name and stores the profile locally on that device.

## Windows automatic updates

When signed updates are configured, the desktop app checks GitHub Releases quietly at startup. A newer signed release is downloaded and installed automatically, then LifeFlow relaunches. After relaunch, the app shows a single **“LifeFlow is up to date”** confirmation for that version. It will not show again on later launches unless another version is installed.

### One-time signing setup

Tauri requires a matching minisign key pair. Without it, Windows installers can still be built as unsigned workflow artifacts, but installed apps cannot securely self-update.

1. On a trusted development computer, run `npm run tauri -- signer generate -w ~/.tauri/lifeflow.key` (Windows PowerShell: use a path such as `$HOME\.tauri\lifeflow.key`).
2. Copy the generated **public key** into `plugins.updater.pubkey` in `src-tauri/tauri.conf.json`, replacing `MINISIGN_PUBLIC_KEY_REQUIRED`.
3. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `TAURI_SIGNING_PRIVATE_KEY`: the full contents of the generated private key file.
   - `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`: the password used when generating the key (leave empty only if the key was generated without a password).
4. Never commit or share the private signing key. Keep a secure backup.

Once both the public key and GitHub private-key secret are configured, each push to `main` increments the patch version, builds a signed Windows installer, and publishes a GitHub Release with updater metadata. The workflow validates the public key and stops with a clear error if it is still the placeholder.

If the signing secret is not configured, the workflow builds an unsigned Windows installer and uploads it as a GitHub Actions artifact. The Settings page clearly reports that signing setup is required; it does not claim automatic updates are active.

## Membership code

The membership page accepts the promotional code configured in the app. A real two-person global redemption limit still requires a shared server-side claim store; local-only storage cannot enforce a global limit across computers.

## Privacy

The starter app stores profile and demo wellness data locally. It does not ask for a password, connect to a medical provider, or process subscription payments. LifeFlow is not a medical service.
