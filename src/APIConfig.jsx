import { useStore } from './useStore';

export default function APIConfig() {
  const { apiConfig, setApiConfig } = useStore();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setApiConfig({ [name]: value });
  };

  const modelGroups = {
    premium: [
      { value: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet (推薦)' },
      { value: 'anthropic/claude-3-opus', label: 'Claude 3 Opus' },
      { value: 'anthropic/claude-3-haiku', label: 'Claude 3 Haiku (快速)' },
      { value: 'openai/gpt-4-turbo', label: 'GPT-4 Turbo' },
      { value: 'openai/gpt-4o', label: 'GPT-4o' },
      { value: 'openai/gpt-4o-mini', label: 'GPT-4o Mini' },
      { value: 'google/gemini-pro-1.5', label: 'Gemini Pro 1.5' },
      { value: 'meta-llama/llama-3.1-70b-instruct', label: 'Llama 3.1 70B' },
      { value: 'mistralai/mistral-large', label: 'Mistral Large' },
    ],
    free: [
      { value: 'google/gemini-flash-1.5', label: 'Gemini Flash 1.5 ⭐' },
      { value: 'minimax/minimax-01', label: 'MiniMax M2 ⭐' },
      { value: 'meta-llama/llama-3.1-70b-instruct:free', label: 'Llama 3.1 70B' },
      { value: 'meta-llama/llama-3.1-8b-instruct:free', label: 'Llama 3.1 8B' },
      { value: 'meta-llama/llama-3.2-3b-instruct:free', label: 'Llama 3.2 3B' },
      { value: 'mistralai/mistral-7b-instruct:free', label: 'Mistral 7B' },
      { value: 'microsoft/phi-3-medium-128k-instruct:free', label: 'Phi-3 Medium' },
      { value: 'microsoft/phi-3-mini-128k-instruct:free', label: 'Phi-3 Mini' },
      { value: 'qwen/qwen-2-7b-instruct:free', label: 'Qwen 2 7B' },
      { value: 'google/gemma-2-9b-it:free', label: 'Gemma 2 9B' },
    ],
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-accent mb-6">🔑 API 設定</h2>
      
      {/* API Key */}
      <div>
        <label htmlFor="apiKey" className="block text-sm font-medium text-text mb-2">
          OpenRouter API Key <span className="text-red">*</span>
        </label>
        <input
          type="password"
          id="apiKey"
          name="apiKey"
          value={apiConfig.apiKey}
          onChange={handleChange}
          placeholder="sk-or-v1-..."
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20
                     font-mono text-sm"
          required
        />
        <div className="mt-2 space-y-1">
          <p className="text-sm text-subtext0">
            🔒 你的 API Key 只會儲存在瀏覽器本地，不會傳送到任何伺服器
          </p>
          <a 
            href="https://openrouter.ai/keys" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-blue hover:text-sapphire inline-flex items-center gap-1"
          >
            還沒有 API Key？點此前往 OpenRouter 取得
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      {/* 模型選擇 */}
      <div>
        <label htmlFor="model" className="block text-sm font-medium text-text mb-2">
          AI 模型
        </label>
        <select
          id="model"
          name="model"
          value={apiConfig.model}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg
                     text-text
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20
                     cursor-pointer"
        >
          <optgroup label="🆓 免費模型" className="bg-surface0">
            {modelGroups.free.map((model) => (
              <option key={model.value} value={model.value} className="bg-surface0">
                {model.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="💎 付費模型" className="bg-surface0">
            {modelGroups.premium.map((model) => (
              <option key={model.value} value={model.value} className="bg-surface0">
                {model.label}
              </option>
            ))}
          </optgroup>
        </select>
        <p className="mt-2 text-sm text-subtext0">
          💡 推薦使用 Claude 3.5 Sonnet 以獲得最佳品質，或選擇免費模型節省成本（Gemini Flash 1.5 和 MiniMax M2 標註 ⭐ 為免費模型中表現較好的選擇）
        </p>
      </div>

      {/* 提示框 */}
      <div className="bg-surface0 border border-surface2 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-blue mb-2">💰 費用說明</h3>
        <ul className="text-sm text-subtext0 space-y-1 list-disc list-inside">
          <li>使用 OpenRouter 統一介面存取多種 AI 模型</li>
          <li>標註「免費」的模型完全免費使用（需註冊 OpenRouter 帳號）</li>
          <li>付費模型費用根據所選模型和使用量計算</li>
          <li>Claude 3.5 Sonnet: ~$3/百萬 tokens (輸入) + $15/百萬 tokens (輸出)</li>
          <li>OpenRouter 提供 $5 免費額度給新用戶測試付費模型</li>
        </ul>
      </div>
    </div>
  );
}
