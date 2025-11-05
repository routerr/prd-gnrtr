import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      // 表單數據
      formData: {
        projectName: '',
        description: '',
        coreFeatures: '',
        techStack: 'Python 3.14, Modern JavaScript, C++',
        timeline: '2-3 週',
      },

      // API 設定
      apiConfig: {
        apiKey: '',
        model: 'anthropic/claude-3.5-sonnet',
      },

      // 主題設定
      themeConfig: {
        theme: 'mocha', // 'mocha' or 'latte'
        accentColor: 'rosewater', // Fixed to rosewater
      },

      // 生成的 PRD
      generatedPRD: '',

      // 生成的計劃
      generatedPlan: '',

      // 載入狀態
      isGenerating: false,

      // 錯誤訊息
      error: null,

      // Actions
      setFormData: (data) => set((state) => ({
        formData: { ...state.formData, ...data }
      })),

      setApiConfig: (config) => set((state) => ({
        apiConfig: { ...state.apiConfig, ...config }
      })),

      setThemeConfig: (config) => set((state) => ({
        themeConfig: { ...state.themeConfig, ...config }
      })),

      setGeneratedPRD: (prd) => set({ generatedPRD: prd }),

      setGeneratedPlan: (plan) => set({ generatedPlan: plan }),

      setIsGenerating: (loading) => set({ isGenerating: loading }),

      setError: (error) => set({ error }),

      resetForm: () => set({
        formData: {
          projectName: '',
          description: '',
          coreFeatures: '',
          techStack: 'Python 3.14, Modern JavaScript, C++',
          timeline: '2-3 週',
        },
        generatedPRD: '',
        generatedPlan: '',
        error: null,
      }),
    }),
    {
      name: 'prd-generator-storage',
      partialize: (state) => ({
        apiConfig: state.apiConfig,
        themeConfig: state.themeConfig,
      }),
    }
  )
);
