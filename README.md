# 竹影日常

以繁體中文製作的個人行程與任務管理網站，附有熊貓阿墨與陸龜慢慢的陪伴插畫。

## 功能

- 今日總覽、行事曆、任務清單與快速篩選
- 任務優先度、標籤、檢查清單與重複任務
- 專注計時、每週回顧與提醒偏好
- 訪客資料保存在目前瀏覽器；Google 登入後，任務與行程可透過 Firebase Firestore 同步至其他已登入裝置
- 專注紀錄、任務範本與提醒偏好保存在目前瀏覽器，並納入資料備份
- Gmail 與 LINE 通知目前只有偏好設定介面，尚未連接實際寄送服務

## 本機預覽

在專案根目錄啟動簡易網頁伺服器：

```sh
python -m http.server 8000 --directory docs
```

然後開啟 <http://localhost:8000>。

## 發布

GitHub Pages 的發布來源設定為 `main` 分支的 `/docs` 資料夾。將變更推送至 `main` 後，Pages 會自動更新。正式網站的首頁、樣式與程式都位於 `docs/`。

倉庫根目錄的 `index.html` 會導向 `docs/`，方便從根目錄進行本機預覽。

## Firebase 登入與同步

Firebase 網頁設定位於 `docs/firebase-config.js`。若要使用 Google 登入及跨裝置同步，請在 Firebase Authentication 啟用 Google 提供者、將網站網域加入授權網域，並啟用 Cloud Firestore。

Firestore 規則位於 `firestore.rules`，設定與部署說明請見 [`FIRESTORE_SETUP.md`](FIRESTORE_SETUP.md)。部署規則需要 Firebase CLI：

```sh
firebase deploy --only firestore:rules --project app1-4c873
```

提醒偏好只儲存在瀏覽器中；應用程式目前沒有後端排程，也不會寄送 Gmail 或 LINE 通知。
