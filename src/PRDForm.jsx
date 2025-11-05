import { useStore } from './useStore';

export default function PRDForm() {
  const { formData, setFormData } = useStore();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ [name]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-accent mb-6">📝 專案資訊</h2>
      
      {/* 專案名稱 */}
      <div>
        <label htmlFor="projectName" className="block text-sm font-medium text-text mb-2">
          專案名稱 <span className="text-red">*</span>
        </label>
        <input
          type="text"
          id="projectName"
          name="projectName"
          value={formData.projectName}
          onChange={handleChange}
          placeholder="例：AI 驅動的任務管理系統"
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20"
          required
        />
      </div>

      {/* 專案描述 */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-text mb-2">
          專案描述 <span className="text-red">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="描述你的專案目標、核心價值和預期成果..."
          rows={4}
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20
                     resize-none"
          required
        />
      </div>

      {/* 核心功能 */}
      <div>
        <label htmlFor="coreFeatures" className="block text-sm font-medium text-text mb-2">
          核心功能 <span className="text-red">*</span>
        </label>
        <textarea
          id="coreFeatures"
          name="coreFeatures"
          value={formData.coreFeatures}
          onChange={handleChange}
          placeholder="列出主要功能，每行一個：&#10;- 使用者認證系統&#10;- 任務建立與管理&#10;- AI 自動排程"
          rows={6}
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20
                     resize-none font-mono text-sm"
          required
        />
      </div>

      {/* 技術棧 */}
      <div>
        <label htmlFor="techStack" className="block text-sm font-medium text-text mb-2">
          技術棧
        </label>
        <input
          type="text"
          id="techStack"
          name="techStack"
          value={formData.techStack}
          onChange={handleChange}
          placeholder="Python 3.14, Modern JavaScript, C++"
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20"
        />
        <p className="mt-2 text-sm text-subtext0">
          預設為 Python 3.14, Modern JavaScript, C++
        </p>
      </div>

      {/* 時程要求 */}
      <div>
        <label htmlFor="timeline" className="block text-sm font-medium text-text mb-2">
          時程要求
        </label>
        <input
          type="text"
          id="timeline"
          name="timeline"
          value={formData.timeline}
          onChange={handleChange}
          placeholder="2-3 週"
          className="w-full px-4 py-3 bg-surface0 border border-surface2 rounded-lg 
                     text-text placeholder-overlay0 
                     focus:outline-none focus:border-mauve focus:ring-2 focus:ring-mauve/20"
        />
        <p className="mt-2 text-sm text-subtext0">
          預設為 2-3 週
        </p>
      </div>
    </div>
  );
}
