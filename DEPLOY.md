# 🚀 GitHub Pages 部署指南

完整的部署步驟說明，讓你輕鬆將 PRD Generator 部署到 GitHub Pages。

## 📋 前置準備

1. ✅ 已安裝 Node.js (v18 或更高版本)
2. ✅ 已安裝 Git
3. ✅ 擁有 GitHub 帳號

## 🔧 步驟 1: 修改配置

### 修改 `vite.config.js`

打開 `vite.config.js`，將 `base` 改成你的 GitHub repo 名稱：

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/prd-generator/', // 👈 改成你的 repo 名稱
})
```

**重要：** 如果你的 repo 名稱是 `my-awesome-prd`，那就改成：

```javascript
base: '/my-awesome-prd/',
```

## 📦 步驟 2: 安裝依賴

```bash
npm install
```

## 🧪 步驟 3: 本地測試

在部署前，先確保專案能正常執行：

```bash
# 開發模式測試
npm run dev

# 瀏覽器訪問 http://localhost:5173
# 確認一切正常後按 Ctrl+C 停止
```

## 📤 步驟 4: 初始化 Git

如果還沒初始化 Git：

```bash
git init
git add .
git commit -m "Initial commit: PRD Generator"
```

## 🌐 步驟 5: 建立 GitHub Repository

### 方法 A: 使用 GitHub 網站

1. 前往 [GitHub](https://github.com)
2. 點擊右上角的 "+" → "New repository"
3. 填寫資訊：
   - Repository name: `prd-generator` (或你喜歡的名字)
   - Description: "AI-powered PRD generator for Taskmaster.ai"
   - 選擇 Public
   - **不要** 勾選 "Add a README file"
   - **不要** 勾選 ".gitignore" 或 "license"
4. 點擊 "Create repository"

### 方法 B: 使用 GitHub CLI

```bash
gh repo create prd-generator --public --source=. --remote=origin --push
```

## 🔗 步驟 6: 連接遠端 Repository

如果使用方法 A 建立 repo，執行：

```bash
git remote add origin https://github.com/你的用戶名/prd-generator.git
git branch -M main
git push -u origin main
```

將 `你的用戶名` 替換成你的 GitHub 用戶名。

## 🚀 步驟 7: 部署到 GitHub Pages

```bash
npm run deploy
```

這個指令會：
1. 執行 `npm run build` 建置專案
2. 將 `dist/` 資料夾內容推送到 `gh-pages` 分支
3. 自動完成部署

你應該會看到類似這樣的輸出：

```
> prd-generator-taskmaster@1.0.0 predeploy
> npm run build

> prd-generator-taskmaster@1.0.0 build
> vite build

vite v6.0.3 building for production...
✓ 1234 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.30 kB
dist/assets/index-abc123.css      8.34 kB │ gzip:  2.15 kB
dist/assets/index-def456.js     143.21 kB │ gzip: 46.10 kB
✓ built in 3.45s

> prd-generator-taskmaster@1.0.0 deploy
> gh-pages -d dist

Published
```

## ⚙️ 步驟 8: 設定 GitHub Pages

1. 前往你的 GitHub repository
2. 點擊 **Settings** (齒輪圖示)
3. 左側選單找到 **Pages**
4. 在 "Source" 下：
   - Branch: 選擇 `gh-pages`
   - Folder: 選擇 `/ (root)`
5. 點擊 **Save**

幾分鐘後，頁面上方會顯示：

```
✅ Your site is live at https://你的用戶名.github.io/prd-generator/
```

## 🎉 完成！

你的網站現在已經上線了！訪問：

```
https://你的用戶名.github.io/prd-generator/
```

## 🔄 更新部署

當你修改程式碼後，想要重新部署：

```bash
# 1. 提交變更
git add .
git commit -m "描述你的修改"
git push

# 2. 重新部署
npm run deploy
```

## 🐛 常見問題

### 問題 1: `npm run deploy` 失敗

**錯誤訊息：** `Permission denied (publickey)`

**解決方法：** 確保你的 Git 已經配置 SSH 或使用 HTTPS：

```bash
# 使用 HTTPS (推薦)
git remote set-url origin https://github.com/你的用戶名/prd-generator.git

# 重新部署
npm run deploy
```

### 問題 2: 網站顯示 404

**原因：** `base` 路徑設定不正確

**解決方法：**
1. 檢查 `vite.config.js` 中的 `base` 是否與 repo 名稱一致
2. 修改後重新部署：
   ```bash
   npm run deploy
   ```

### 問題 3: 網站樣式跑掉

**原因：** 資源路徑不正確

**解決方法：**
1. 確保 `vite.config.js` 的 `base` 有設定
2. 確保 `base` 以 `/` 開頭和結尾，例如：`'/prd-generator/'`

### 問題 4: GitHub Pages 沒有更新

**解決方法：**
1. 前往 GitHub repo → Actions
2. 查看是否有部署失敗
3. 清除瀏覽器快取（Ctrl+Shift+Delete）
4. 等待 5-10 分鐘讓 GitHub 完成部署

## 📝 小技巧

### 自訂域名

如果你有自己的域名：

1. 在 `public/` 資料夾建立 `CNAME` 檔案
2. 內容寫入你的域名：
   ```
   prd.yourdomain.com
   ```
3. 在你的 DNS 設定中新增 CNAME 記錄指向 `你的用戶名.github.io`
4. 重新部署

### 自動部署

使用 GitHub Actions 實現推送即部署：

在專案根目錄建立 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

之後只要 push 到 main 分支就會自動部署！

## 🎯 下一步

- ✨ 自訂網站標題和 favicon
- 🎨 調整配色方案
- 📊 加入 Google Analytics
- 🔍 改善 SEO

---

需要幫助？歡迎提交 [Issue](https://github.com/你的用戶名/prd-generator/issues)！
