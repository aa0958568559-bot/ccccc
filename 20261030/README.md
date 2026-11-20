# 竹影日常

GitHub Pages 網站來源位於 repository root 的 `gh-pages/`。

## 部署

在 GitHub 儲存庫的 **Settings → Pages → Build and deployment**，選 **Deploy from a branch**，再選 branch `main` 和 folder `/gh-pages`，按 **Save**。

網站發布後，網址為 `https://aa0958568559-bot.github.io/ccccc/`。請把網域 `aa0958568559-bot.github.io` 加入 Firebase Authentication 的 Authorized domains，Google provider 需保持啟用。

Firebase client configuration lives in `gh-pages/firebase-config.js`; client config is public and must not contain service-account secrets. Protect Firebase data with Security Rules.

## LINE Login

LINE Login uses a Firebase HTTPS Function so the LINE channel secret never reaches the browser. Deploy the function from this repository with Firebase CLI:

1. In LINE Developers, create a **LINE Login** channel and set its callback URL to `https://aa0958568559-bot.github.io/ccccc/` (the published `index.html`). Add `aa0958568559-bot.github.io` to Firebase Authentication's authorized domains.
2. In `functions/.env.app1-4c873` (keep this file private), set `LINE_CHANNEL_ID` to the channel ID and `LINE_REDIRECT_URI` to the exact callback URL above. Set the channel secret with `firebase functions:secrets:set LINE_CHANNEL_SECRET`.
3. Deploy with `firebase deploy --only functions:lineLogin --project app1-4c873`.
4. Set `lineChannelId` in `gh-pages/firebase-config.js` and `lineAuthEndpoint` to `https://asia-east1-app1-4c873.cloudfunctions.net/lineLogin`. Copy the same public settings to `docs/firebase-config.js` if that folder is being used for preview.

The function exchanges the authorization code, asks LINE to verify the ID token and nonce, then returns a Firebase custom token. The frontend completes sign-in through Firebase Authentication. Never put `LINE_CHANNEL_SECRET` in either client config file.





