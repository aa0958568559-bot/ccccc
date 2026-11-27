# Google 登入與資料同步

Firebase 專案：`app1-4c873`

- Google 登入提供者已啟用。
- GitHub Pages 網域 `aa0958568559-bot.github.io` 已授權。
- Cloud Firestore Standard 資料庫已建立於 `asia-east1`（台灣）。
- 安全規則已發布，資料只允許登入帳號讀寫自己的 UID 路徑。

網站以 Firebase Authentication 驗證 Google 帳號，並把任務與行程同步至：

`users/{Google 使用者 UID}/planner/main`

規則來源為 [`firestore.rules`](firestore.rules)。若需再次部署，可從專案根目錄執行：

```sh
firebase deploy --only firestore:rules --project app1-4c873
```

GitHub Pages 使用 `docs/` 作為發布來源；推送修改至 `main` 後，網站會在原網址更新。提醒設定仍保存在瀏覽器，Gmail 和 LINE 通知尚未實作。
