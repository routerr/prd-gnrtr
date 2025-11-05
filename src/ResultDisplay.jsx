import { useStore } from './useStore';

export default function ResultDisplay() {
  const { generatedPRD, generatedPlan } = useStore();

  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      alert('✅ 已複製到剪貼簿！');
    } catch (err) {
      console.error('複製失敗:', err);
      alert('❌ 複製失敗，請手動複製');
    }
  };

  if (!generatedPRD && !generatedPlan) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* PRD 結果 */}
      {generatedPRD && (
        <div className="bg-mantle rounded-lg p-6 border border-surface1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-green">✅ 生成的 PRD</h2>
            <div className="flex gap-3">
              <button
                onClick={() => copyToClipboard(generatedPRD)}
                className="px-4 py-2 bg-surface0 hover:bg-surface1 text-text 
                         rounded-lg border border-surface2 
                         flex items-center gap-2 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                複製
              </button>
              <button
                onClick={() => downloadFile(generatedPRD, 'prd.txt')}
                className="px-4 py-2 bg-blue hover:bg-sapphire text-base 
                         rounded-lg flex items-center gap-2 transition-all
                         font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                下載 prd.txt
              </button>
            </div>
          </div>
          
          <div className="bg-surface0 rounded-lg p-6 max-h-[600px] overflow-y-auto">
            <pre className="text-text whitespace-pre-wrap text-sm leading-relaxed font-mono">
              {generatedPRD}
            </pre>
          </div>
        </div>
      )}

      {/* 開發計劃結果 */}
      {generatedPlan && (
        <div className="bg-mantle rounded-lg p-6 border border-surface1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-peach">🗺️ 開發計劃</h2>
            <div className="flex gap-3">
              <button
                onClick={() => copyToClipboard(generatedPlan)}
                className="px-4 py-2 bg-surface0 hover:bg-surface1 text-text 
                         rounded-lg border border-surface2 
                         flex items-center gap-2 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                複製
              </button>
              <button
                onClick={() => downloadFile(generatedPlan, 'development-plan.txt')}
                className="px-4 py-2 bg-peach hover:bg-yellow text-base 
                         rounded-lg flex items-center gap-2 transition-all
                         font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                下載計劃
              </button>
            </div>
          </div>
          
          <div className="bg-surface0 rounded-lg p-6 max-h-[600px] overflow-y-auto">
            <pre className="text-text whitespace-pre-wrap text-sm leading-relaxed font-mono">
              {generatedPlan}
            </pre>
          </div>
        </div>
      )}

      {/* 使用說明 */}
      <div className="bg-surface0 border border-surface2 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-lavender mb-3">📘 接下來該做什麼？</h3>
        <ol className="text-sm text-subtext0 space-y-2 list-decimal list-inside">
          <li>下載 <code className="text-blue bg-mantle px-2 py-1 rounded">prd.txt</code> 檔案</li>
          <li>在你的專案目錄中執行 <code className="text-blue bg-mantle px-2 py-1 rounded">npm install -g task-master-ai</code></li>
          <li>初始化 Taskmaster: <code className="text-blue bg-mantle px-2 py-1 rounded">task-master init</code></li>
          <li>將 <code className="text-blue bg-mantle px-2 py-1 rounded">prd.txt</code> 放到 <code className="text-blue bg-mantle px-2 py-1 rounded">.taskmaster/docs/</code> 目錄</li>
          <li>解析 PRD: <code className="text-blue bg-mantle px-2 py-1 rounded">task-master parse-prd prd.txt</code></li>
          <li>開始開發！🚀</li>
        </ol>
      </div>
    </div>
  );
}
