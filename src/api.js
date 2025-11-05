import axios from 'axios';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const generatePRD = async (formData, apiKey, model) => {
  const prompt = `你是一位經驗豐富的產品經理和技術架構師。請根據以下資訊，生成一份詳細的 PRD (Product Requirements Document)，格式需符合 taskmaster.ai 的要求。

專案資訊：
- 專案名稱：${formData.projectName}
- 專案描述：${formData.description}
- 核心功能：${formData.coreFeatures}
- 技術棧：${formData.techStack}
- 時程要求：${formData.timeline}

請按照以下結構生成 PRD（純文本格式）：

# Introduction
[提供專案背景和簡介]

# Product Overview
[詳細描述產品概述]

# Goals and Objectives
[列出主要目標和預期成果]

# Target Audience
[描述目標用戶群]

# Features and Requirements
[列出所有功能需求，要具體且可執行]

# User Stories and Acceptance Criteria
[為每個功能編寫使用者故事，格式：
ST-101: 作為 [角色]，我想要 [功能]，以便 [目的]
驗收標準：
- 標準 1
- 標準 2]

# Technical Requirements / Stack
[詳細說明技術架構、使用的技術棧、資料庫設計等]

# Design and User Interface
[描述 UI/UX 設計要求和規範]

請確保內容詳細、具體、可執行，並使用繁體中文。`;

  try {
    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: model,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('生成 PRD 時發生錯誤:', error);
    throw new Error(error.response?.data?.error?.message || '生成 PRD 失敗，請檢查 API Key 或網路連線');
  }
};

export const generatePlan = async (prd, apiKey, model) => {
  const prompt = `你是一位資深的軟體工程專案經理。請根據以下 PRD，生成一份詳細的開發計劃。

PRD 內容：
${prd}

請生成包含以下內容的開發計劃：

## 專案結構
[描述完整的資料夾結構和檔案組織]

## 開發路線圖
[按照優先順序和依賴關係，列出開發階段和里程碑：
- Phase 1: [名稱] (Week 1)
  - Task 1.1: [具體任務]
  - Task 1.2: [具體任務]
- Phase 2: [名稱] (Week 2)
  ...
]

## 技術選型建議
[針對 PRD 中的技術棧，提供具體的套件、框架、工具建議]

## 實作步驟
[詳細的實作步驟，包含：
1. 環境設定
2. 基礎架構搭建
3. 核心功能開發
4. 測試與部署]

## 風險評估與應對
[列出可能的風險和應對策略]

請確保計劃詳細、可執行，並使用繁體中文。`;

  try {
    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: model,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('生成計劃時發生錯誤:', error);
    throw new Error(error.response?.data?.error?.message || '生成計劃失敗，請檢查 API Key 或網路連線');
  }
};
