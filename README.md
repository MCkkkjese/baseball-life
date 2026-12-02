# ⚾ 棒球人生重開模擬器：從少棒到 MLB 的教育資安與隱私試煉

一款以**「教育現場的資訊安全與隱私保護」**為主題的大學進階互動教學網站。結合經典人生重開模擬器玩法，玩家將重生回到 10 歲加入國小少棒隊，在邁向 MLB 大聯盟的六大求學與職棒階段中，透過破解 24 題大學與高普考水準的資安情境題來養成能力、解鎖多重結局。

## 六大求學階段 × 教育資安與隱私主題

| 階段 | 棒球生涯 | 教育現場資安與隱私核心主題 | 代表考點與法規 |
| :--- | :--- | :--- | :--- |
| 01 | 國小少棒（10–12 歲） | 帳號安全、密碼學基礎與校園數位足跡 | Salted Hash / Argon2id、FIDO2 抗釣魚 MFA、OSINT 校網洩密、兒少同意權 |
| 02 | 國中青少棒（13–15 歲） | 社群隱私、數位足跡拼湊與校園數位法規 | EXIF 定位外洩、k-匿名與 l-多樣性、兒少性剝削防制條例、瀏覽器指紋 |
| 03 | 高中青棒（16–18 歲） | 社交工程、釣魚攻擊與校園無線網路防禦 | 魚叉式釣魚、SPF/DKIM/DMARC、Evil Twin / MITM、IDN 同形異義字、3-2-1-1-0 備份 |
| 04 | 大學甲組（19–22 歲） | 台灣個資法、校園資訊系統與資料庫安全 | 個資法第 6 條特種個資、SQL Injection 參數化查詢、Stored XSS / HttpOnly、RBAC |
| 05 | 小聯盟旅外（23–25 歲） | 生成式 AI 倫理、著作權與跨境資料傳輸 | Shadow AI、間接提示詞注入、GDPR 跨境傳輸（SCCs）、AI 著作權與 Deepfake |
| 06 | MLB 大聯盟（26–30 歲） | 資安治理、零信任架構與資安事件應變 | 資安法 1 小時通報／36・72 小時應變、NIST 零信任、SBOM 供應鏈、數位鑑識證據鏈 |

## 本地開發

```bash
npm install
npm run dev
```

## 上架至 GitHub Pages 步驟

本專案已內建 `.github/workflows/deploy.yml` 自動部署流程：

1. 在 GitHub 建立一個新的公開儲存庫（例如 `baseball-cybersec-sim`）。
2. 在本專案資料夾執行以下指令推送至 GitHub：

```bash
git init
git add .
git commit -m "feat: 初始化棒球人生重開模擬器（教育資安與隱私教學網站）"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<你的儲存庫名稱>.git
git push -u origin main
```

3. 前往 GitHub 儲存庫的 **Settings → Pages → Build and deployment → Source**，選擇 **GitHub Actions**。
4. 等待約 1 分鐘 Actions 執行完畢，即可透過 `https://<你的帳號>.github.io/<你的儲存庫名稱>/` 瀏覽網站！
