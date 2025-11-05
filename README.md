# 📋 PRD Generator for Taskmaster.ai

使用 AI 自動生成符合 [Taskmaster.ai](https://docs.task-master.dev) 格式的產品需求文件（PRD）和開發計劃。

## ✨ 特色功能

- 🎨 **Catppuccin Mocha 配色** - 優雅舒適的暗色主題
- 🤖 **多模型支援** - 透過 OpenRouter 支援 Claude、GPT-4、Gemini 等
- 📝 **符合 Taskmaster 格式** - 生成的 PRD 可直接用於 task-master parse-prd
- 🗺️ **自動生成開發計劃** - 包含專案結構、路線圖、技術選型
- 💾 **一鍵下載** - 下載 prd.txt 和開發計劃檔案
- 🔒 **隱私安全** - API Key 只存在瀏覽器本地

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

應用程式將在 `http://localhost:5173` 啟動

### 建置產品版本

```bash
npm run build
```

建置後的檔案將在 `dist/` 資料夾中

### 預覽產品版本

```bash
npm run preview
```

## 📦 部署到 GitHub Pages

### 1. 修改 `vite.config.js`

將 `base` 改成你的 GitHub repo 名稱：

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // 改成你的 repo 名稱
})
```

### 2. 建立 GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

### 3. 部署到 GitHub Pages

```bash
npm run deploy
```

這會自動：
1. 建置專案
2. 將 `dist/` 內容推送到 `gh-pages` 分支
3. 部署到 GitHub Pages

### 4. 啟用 GitHub Pages

前往你的 GitHub repository：
1. Settings → Pages
2. Source 選擇 `gh-pages` 分支
3. 點擊 Save

幾分鐘後，你的網站就會在 `https://your-username.github.io/your-repo-name/` 上線！

## 🎨 技術棧

- **React 19** - 最新的 React 版本
- **Vite 6** - 超快的建置工具
- **Tailwind CSS** - 實用優先的 CSS 框架
- **Zustand** - 輕量級狀態管理
- **Axios** - HTTP 請求庫
- **Catppuccin Mocha** - 優雅的配色方案

## 📖 使用說明

### 1. 取得 OpenRouter API Key

前往 [OpenRouter](https://openrouter.ai/keys) 註冊並取得 API Key。

新用戶可獲得 $5 免費額度。

### 2. 填寫專案資訊

- 專案名稱
- 專案描述
- 核心功能（每行一個）
- 技術棧（預設：Python 3.14, Modern JavaScript, C++）
- 時程要求（預設：2-3 週）

### 3. 設定 API

- 輸入你的 OpenRouter API Key
- 選擇 AI 模型（推薦：Claude 3.5 Sonnet）

### 4. 生成 PRD

點擊「生成 PRD 與開發計劃」按鈕，AI 會：
1. 根據你的輸入生成詳細的 PRD
2. 根據 PRD 生成開發計劃

### 5. 下載並使用

1. 下載 `prd.txt` 檔案
2. 在專案中執行：
   ```bash
   npm install -g task-master-ai
   task-master init
   # 將 prd.txt 放到 .taskmaster/docs/
   task-master parse-prd prd.txt
   ```

## 🎨 Catppuccin Mocha 配色

本專案使用 [Catppuccin](https://github.com/catppuccin/catppuccin) Mocha 主題配色：

- **Base**: `#1e1e2e` - 主背景色
- **Mantle**: `#181825` - 次要背景
- **Mauve**: `#cba6f7` - 主色調
- **Blue**: `#89b4fa` - 強調色
- **Green**: `#a6e3a1` - 成功色
- **Red**: `#f38ba8` - 錯誤色
- **Text**: `#cdd6f4` - 主文字

## 📝 專案結構

```
prd-generator/
├── src/
│   ├── components/
│   │   ├── PRDForm.jsx          # PRD 表單組件
│   │   ├── APIConfig.jsx        # API 配置組件
│   │   └── ResultDisplay.jsx    # 結果顯示組件
│   ├── services/
│   │   └── api.js               # OpenRouter API 服務
│   ├── store/
│   │   └── useStore.js          # Zustand 狀態管理
│   ├── App.jsx                  # 主應用組件
│   ├── main.jsx                 # React 入口
│   └── index.css                # 全域樣式
├── public/                       # 靜態資源
├── index.html                    # HTML 入口
├── vite.config.js               # Vite 配置
├── tailwind.config.js           # Tailwind 配置
├── postcss.config.js            # PostCSS 配置
└── package.json                 # 專案依賴
```

## 🤝 貢獻

歡迎提交 Issue 或 Pull Request！

## 📄 授權

MIT License

## 🔗 相關連結

- [Taskmaster.ai 文檔](https://docs.task-master.dev)
- [OpenRouter](https://openrouter.ai)
- [Catppuccin](https://github.com/catppuccin/catppuccin)
- [React](https://react.dev)
- [Vite](https://vite.dev)

---

Made with 💜 using React 19 + Vite 6 + Catppuccin Mocha
