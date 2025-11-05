import { create } from 'zustand';

export const useStore = create((set) => ({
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
}));
