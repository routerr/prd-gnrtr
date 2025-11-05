# 🚀 快速開始指南

## 🎯 專案已就緒！

你的 PRD Generator 專案已經建立完成，包含所有必要的檔案和配置。

## 📦 檔案結構

```
prd-generator/
├── src/
│   ├── components/          # React 組件
│   ├── services/           # API 服務
│   ├── store/              # 狀態管理
│   ├── App.jsx             # 主應用
│   ├── main.jsx            # 入口檔案
│   └── index.css           # 全域樣式
├── public/                  # 靜態資源
├── index.html              # HTML 入口
├── package.json            # 依賴管理
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # Tailwind 配置 (Catppuccin Mocha)
├── README.md               # 專案說明
└── DEPLOY.md               # 部署指南

```

## ⚡ 立即開始

### 1. 進入專案目錄

```bash
cd prd-generator
```

### 2. 安裝依賴

```bash
npm install
```

### 3. 啟動開發伺服器

```bash
npm run dev
```

瀏覽器會自動開啟 `http://localhost:5173` 🎉

## 🎨 配色方案

專案使用 **Catppuccin Mocha** 暗色主題：
- 優雅舒適的配色
- 對眼睛友善的對比度
- 專業的視覺效果

主要顏色：
- 🟣 Mauve (#cba6f7) - 主色調
- 🔵 Blue (#89b4fa) - 強調色
- 🟢 Green (#a6e3a1) - 成功狀態
- 🔴 Red (#f38ba8) - 錯誤提示
- ⚫ Base (#1e1e2e) - 背景色

## 📱 功能說明

### 1. PRD 表單
填寫專案資訊：
- 專案名稱
- 專案描述
- 核心功能
- 技術棧（預設：Python 3.14, Modern JavaScript, C++）
- 時程要求（預設：2-3 週）

### 2. API 設定
配置 AI 生成：
- OpenRouter API Key
- 選擇 AI 模型（推薦：Claude 3.5 Sonnet）

### 3. 一鍵生成
自動生成：
- ✅ 符合 Taskmaster.ai 格式的 PRD
- ✅ 詳細的開發計劃
- ✅ 專案結構建議
- ✅ 實作步驟指南

### 4. 下載使用
- 下載 `prd.txt` 檔案
- 直接用於 `task-master parse-prd`

## 🌐 部署到 GitHub Pages

### 快速部署（3 步驟）

1. **修改配置**
   ```javascript
   // vite.config.js
   base: '/your-repo-name/', // 改成你的 repo 名稱
   ```

2. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/your-repo-name.git
   git push -u origin main
   ```

3. **部署**
   ```bash
   npm run deploy
   ```

完整部署說明請參考 [DEPLOY.md](DEPLOY.md)

## 💡 使用技巧

### 獲取 OpenRouter API Key
1. 前往 [OpenRouter](https://openrouter.ai/keys)
2. 註冊帳號（新用戶有 $5 免費額度）
3. 建立 API Key
4. 複製並貼到網站的 API 設定中

### 選擇適合的 AI 模型
- **Claude 3.5 Sonnet** 👍 - 最推薦，品質最佳
- **Claude 3 Opus** - 更強但較慢
- **Claude 3 Haiku** - 快速且便宜
- **GPT-4 Turbo** - OpenAI 的選擇
- **Gemini Pro 1.5** - Google 的選擇

### 填寫核心功能範例
```
- 使用者認證系統（註冊、登入、登出）
- 任務建立與管理（CRUD 操作）
- AI 自動排程功能
- 即時通知系統
- 資料視覺化儀表板
- RESTful API 介面
```

## 📚 相關資源

- [Taskmaster.ai 文檔](https://docs.task-master.dev) - 了解如何使用生成的 PRD
- [OpenRouter](https://openrouter.ai) - 取得 API Key
- [Catppuccin](https://github.com/catppuccin/catppuccin) - 配色方案
- [React 文檔](https://react.dev) - React 19 最新功能
- [Vite 文檔](https://vite.dev) - Vite 6 使用指南

## 🛠️ 開發指令

```bash
# 開發模式（熱重載）
npm run dev

# 建置產品版本
npm run build

# 預覽產品版本
npm run preview

# 部署到 GitHub Pages
npm run deploy
```

## 🎯 下一步

1. ✅ 啟動開發伺服器測試功能
2. ✅ 取得 OpenRouter API Key
3. ✅ 生成第一個 PRD
4. ✅ 部署到 GitHub Pages
5. ✅ 分享給團隊使用

## 💪 專案特色

✨ **現代技術棧**
- React 19 - 最新版本
- Vite 6 - 極速建置
- Tailwind CSS - 實用優先

🎨 **精美設計**
- Catppuccin Mocha 配色
- 響應式設計
- 流暢動畫

🔒 **安全可靠**
- API Key 本地儲存
- 無後端依賴
- 開源透明

⚡ **高效生產**
- 一鍵生成 PRD
- 自動生成開發計劃
- 直接整合 Taskmaster

## 🤝 需要幫助？

- 📖 查看 [README.md](README.md) 詳細說明
- 🚀 查看 [DEPLOY.md](DEPLOY.md) 部署指南
- 💬 在 GitHub 提交 Issue
- 📧 聯繫開發團隊

---

**祝你使用愉快！** 🎉

Made with 💜 using React 19 + Vite 6 + Catppuccin Mocha
