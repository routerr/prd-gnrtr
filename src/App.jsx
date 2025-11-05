import { useState, useEffect } from 'react';
import { useStore } from './useStore';
import { generatePRD, generatePlan } from './api';
import PRDForm from './PRDForm';
import APIConfig from './APIConfig';
import ResultDisplay from './ResultDisplay';

function App() {
  const [activeTab, setActiveTab] = useState('form'); // 'form' or 'api'

  const {
    formData,
    apiConfig,
    themeConfig,
    isGenerating,
    error,
    setGeneratedPRD,
    setGeneratedPlan,
    setIsGenerating,
    setError,
    resetForm,
  } = useStore();

  // Apply theme to document root
  useEffect(() => {
    const root = document.documentElement;
    const theme = themeConfig?.theme || 'mocha';
    const accent = themeConfig?.accentColor || 'rosewater';

    root.setAttribute('data-theme', theme);
    root.setAttribute('data-accent', accent);
  }, [themeConfig]);

  const handleGenerate = async () => {
    // 驗證必填欄位
    if (!formData.projectName || !formData.description || !formData.coreFeatures) {
      setError('請填寫所有必填欄位（專案名稱、描述、核心功能）');
      return;
    }

    if (!apiConfig.apiKey) {
      setError('請輸入 OpenRouter API Key');
      setActiveTab('api');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // 步驟 1: 生成 PRD
      console.log('🚀 開始生成 PRD...');
      const prd = await generatePRD(formData, apiConfig.apiKey, apiConfig.model);
      setGeneratedPRD(prd);
      console.log('✅ PRD 生成完成');

      // 步驟 2: 生成開發計劃
      console.log('🚀 開始生成開發計劃...');
      const plan = await generatePlan(prd, apiConfig.apiKey, apiConfig.model);
      setGeneratedPlan(plan);
      console.log('✅ 開發計劃生成完成');

    } catch (err) {
      console.error('❌ 生成失敗:', err);
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    if (confirm('確定要重置所有內容嗎？')) {
      resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-base">
      {/* Header */}
      <header className="bg-mantle border-b border-surface1">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-accent mb-2">
                📋 PRD Generator for Taskmaster.ai
              </h1>
              <p className="text-subtext0">
                使用 AI 生成專業的產品需求文件和開發計劃
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/eyaltoledano/claude-task-master"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue hover:text-sapphire transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Form & Config */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs */}
            <div className="bg-mantle rounded-lg border border-surface1">
              <div className="flex border-b border-surface1">
                <button
                  onClick={() => setActiveTab('form')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors
                    ${activeTab === 'form'
                      ? 'bg-surface0 text-accent border-b-2 border-accent'
                      : 'text-subtext0 hover:text-text hover:bg-surface0/50'
                    }`}
                >
                  📝 專案表單
                </button>
                <button
                  onClick={() => setActiveTab('api')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors
                    ${activeTab === 'api'
                      ? 'bg-surface0 text-accent border-b-2 border-accent'
                      : 'text-subtext0 hover:text-text hover:bg-surface0/50'
                    }`}
                >
                  🔑 API 設定
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'form' && <PRDForm />}
                {activeTab === 'api' && <APIConfig />}
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red/10 border border-red rounded-lg p-4 flex items-start gap-3">
                <svg className="w-6 h-6 text-red flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="font-semibold text-red mb-1">錯誤</h3>
                  <p className="text-sm text-text">{error}</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`flex-1 px-8 py-5 rounded-xl font-bold text-lg
                  flex items-center justify-center gap-3 shadow-lg
                  ${isGenerating
                    ? 'bg-surface1 text-overlay0 cursor-not-allowed'
                    : 'bg-gradient-to-br from-rosewater via-pink to-mauve hover:shadow-rosewater/50 hover:scale-[1.02] text-base'
                  } transition-all duration-300`}
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    生成中...
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    生成 PRD 與開發計劃
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                disabled={isGenerating}
                className="px-6 py-5 bg-surface0 hover:bg-surface1 text-text
                         rounded-xl border border-surface2
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all duration-300"
              >
                🔄 重置
              </button>
            </div>
          </div>

          {/* Right Sidebar - Info */}
          <div className="space-y-6">
            {/* How it works */}
            <div className="bg-mantle rounded-lg p-6 border border-surface1">
              <h3 className="text-lg font-bold text-accent mb-4">💡 如何使用</h3>
              <ol className="space-y-3 text-sm text-subtext0">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-xs">
                    1
                  </span>
                  <span>填寫專案資訊表單</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-xs">
                    2
                  </span>
                  <span>設定 OpenRouter API Key 和模型</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-xs">
                    3
                  </span>
                  <span>點擊生成按鈕</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-xs">
                    4
                  </span>
                  <span>下載 prd.txt 並用於 Taskmaster</span>
                </li>
              </ol>
            </div>

            {/* Features */}
            <div className="bg-mantle rounded-lg p-6 border border-surface1">
              <h3 className="text-lg font-bold text-accent mb-4">✨ 功能特色</h3>
              <ul className="space-y-2 text-sm text-subtext0">
                <li className="flex items-start gap-2">
                  <span className="text-green mt-0.5">✓</span>
                  <span>符合 Taskmaster.ai PRD 格式</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green mt-0.5">✓</span>
                  <span>支援多種 AI 模型選擇</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green mt-0.5">✓</span>
                  <span>自動生成詳細開發計劃</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green mt-0.5">✓</span>
                  <span>一鍵下載 txt 格式</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green mt-0.5">✓</span>
                  <span>本地儲存 API Key，安全可靠</span>
                </li>
              </ul>
            </div>

            {/* Links */}
            <div className="bg-mantle rounded-lg p-6 border border-surface1">
              <h3 className="text-lg font-bold text-accent mb-4">🔗 相關連結</h3>
              <div className="space-y-3">
                <a
                  href="https://docs.task-master.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-blue hover:text-sapphire transition-colors"
                >
                  📚 Taskmaster 文檔
                </a>
                <a
                  href="https://openrouter.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-blue hover:text-sapphire transition-colors"
                >
                  🔑 OpenRouter 官網
                </a>
                <a
                  href="https://github.com/catppuccin/catppuccin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-blue hover:text-sapphire transition-colors"
                >
                  🎨 Catppuccin 配色
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          <ResultDisplay />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-mantle border-t border-surface1 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-subtext0">
          <p>
            Made with 💜 using React 19 + Vite 6 + Catppuccin Mocha
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
