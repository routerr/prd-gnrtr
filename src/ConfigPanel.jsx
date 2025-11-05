import { useStore } from './useStore';

function ConfigPanel() {
  const { themeConfig, setThemeConfig } = useStore();

  const accentColors = [
    { name: 'rosewater', label: 'Rosewater', mocha: '#f5e0dc', latte: '#dc8a78' },
    { name: 'flamingo', label: 'Flamingo', mocha: '#f2cdcd', latte: '#dd7878' },
    { name: 'pink', label: 'Pink', mocha: '#f5c2e7', latte: '#ea76cb' },
    { name: 'mauve', label: 'Mauve', mocha: '#cba6f7', latte: '#8839ef' },
    { name: 'red', label: 'Red', mocha: '#f38ba8', latte: '#d20f39' },
    { name: 'maroon', label: 'Maroon', mocha: '#eba0ac', latte: '#e64553' },
    { name: 'peach', label: 'Peach', mocha: '#fab387', latte: '#fe640b' },
    { name: 'yellow', label: 'Yellow', mocha: '#f9e2af', latte: '#df8e1d' },
    { name: 'green', label: 'Green', mocha: '#a6e3a1', latte: '#40a02b' },
    { name: 'teal', label: 'Teal', mocha: '#94e2d5', latte: '#179299' },
    { name: 'sky', label: 'Sky', mocha: '#89dceb', latte: '#04a5e5' },
    { name: 'sapphire', label: 'Sapphire', mocha: '#74c7ec', latte: '#209fb5' },
    { name: 'blue', label: 'Blue', mocha: '#89b4fa', latte: '#1e66f5' },
    { name: 'lavender', label: 'Lavender', mocha: '#b4befe', latte: '#7287fd' },
  ];

  const handleThemeChange = (theme) => {
    console.log('Theme changed to:', theme);
    setThemeConfig({ theme });
  };

  const handleAccentColorChange = (accentColor) => {
    console.log('Accent color changed to:', accentColor);
    setThemeConfig({ accentColor });
  };

  // Ensure themeConfig has default values
  const currentTheme = themeConfig?.theme || 'mocha';
  const currentAccent = themeConfig?.accentColor || 'mauve';

  return (
    <div className="space-y-8">
      {/* Debug Info */}
      <div className="p-3 bg-surface0 rounded text-xs font-mono">
        <p className="text-subtext0">
          Current Theme: <span className="text-accent font-bold">{currentTheme}</span> |
          Accent: <span className="text-accent font-bold">{currentAccent}</span>
        </p>
      </div>

      {/* Theme Selector */}
      <div>
        <label className="block text-sm font-semibold text-text mb-3">
          主題模式
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleThemeChange('mocha')}
            className={`p-6 rounded-lg border-2 transition-all
              ${currentTheme === 'mocha'
                ? 'border-accent bg-accent/10'
                : 'border-surface1 hover:border-surface2 bg-surface0'
              }`}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-mocha-base border-2 border-mocha-text"></div>
              <span className="font-bold text-text">Mocha</span>
            </div>
            <p className="text-xs text-subtext0">深色主題</p>
          </button>

          <button
            onClick={() => handleThemeChange('latte')}
            className={`p-6 rounded-lg border-2 transition-all
              ${currentTheme === 'latte'
                ? 'border-accent bg-accent/10'
                : 'border-surface1 hover:border-surface2 bg-surface0'
              }`}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-latte-base border-2 border-latte-text"></div>
              <span className="font-bold text-text">Latte</span>
            </div>
            <p className="text-xs text-subtext0">淺色主題</p>
          </button>
        </div>
      </div>

      {/* Accent Color Selector */}
      <div>
        <label className="block text-sm font-semibold text-text mb-3">
          主色調
        </label>
        <div className="grid grid-cols-7 gap-3">
          {accentColors.map((color) => {
            const colorValue = currentTheme === 'mocha' ? color.mocha : color.latte;
            const isSelected = currentAccent === color.name;

            return (
              <button
                key={color.name}
                onClick={() => handleAccentColorChange(color.name)}
                className={`group relative aspect-square rounded-lg transition-all
                  ${isSelected
                    ? 'ring-4 ring-accent ring-offset-2 ring-offset-base scale-110'
                    : 'hover:scale-105'
                  }`}
                style={{ backgroundColor: colorValue }}
                title={color.label}
              >
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-base drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2
                              opacity-0 group-hover:opacity-100 transition-opacity
                              whitespace-nowrap text-xs text-text bg-mantle
                              px-2 py-1 rounded pointer-events-none z-10">
                  {color.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Section */}
      <div className="mt-8 p-6 bg-surface0 rounded-lg border border-surface1">
        <h3 className="text-sm font-semibold text-text mb-4">預覽</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center text-base font-bold">
              A
            </div>
            <div>
              <p className="font-semibold text-text">主色調元素</p>
              <p className="text-xs text-subtext0">這是您選擇的主色調預覽</p>
            </div>
          </div>

          <button className="w-full px-4 py-3 bg-gradient-to-r from-accent to-blue
                           rounded-lg font-semibold text-base
                           hover:opacity-90 transition-opacity">
            預覽按鈕樣式
          </button>

          <div className="flex gap-2">
            <div className="flex-1 p-3 bg-base rounded border border-surface1">
              <p className="text-xs text-subtext0">背景色</p>
            </div>
            <div className="flex-1 p-3 bg-mantle rounded border border-surface1">
              <p className="text-xs text-subtext0">次要背景</p>
            </div>
            <div className="flex-1 p-3 bg-surface0 rounded border border-surface1">
              <p className="text-xs text-subtext0">表面色</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-sm text-text">
          <span className="font-semibold">提示：</span>
          您的主題設定會自動儲存在瀏覽器中，下次訪問時會自動套用。
        </p>
      </div>
    </div>
  );
}

export default ConfigPanel;
