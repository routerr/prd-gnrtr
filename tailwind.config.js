/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Catppuccin Mocha 配色 (dark theme)
        mocha: {
          rosewater: '#f5e0dc',
          flamingo: '#f2cdcd',
          pink: '#f5c2e7',
          mauve: '#cba6f7',
          red: '#f38ba8',
          maroon: '#eba0ac',
          peach: '#fab387',
          yellow: '#f9e2af',
          green: '#a6e3a1',
          teal: '#94e2d5',
          sky: '#89dceb',
          sapphire: '#74c7ec',
          blue: '#89b4fa',
          lavender: '#b4befe',

          text: '#cdd6f4',
          subtext1: '#bac2de',
          subtext0: '#a6adc8',
          overlay2: '#9399b2',
          overlay1: '#7f849c',
          overlay0: '#6c7086',
          surface2: '#585b70',
          surface1: '#45475a',
          surface0: '#313244',

          base: '#1e1e2e',
          mantle: '#181825',
          crust: '#11111b',
        },

        // Catppuccin Latte 配色 (light theme)
        latte: {
          rosewater: '#dc8a78',
          flamingo: '#dd7878',
          pink: '#ea76cb',
          mauve: '#8839ef',
          red: '#d20f39',
          maroon: '#e64553',
          peach: '#fe640b',
          yellow: '#df8e1d',
          green: '#40a02b',
          teal: '#179299',
          sky: '#04a5e5',
          sapphire: '#209fb5',
          blue: '#1e66f5',
          lavender: '#7287fd',

          text: '#4c4f69',
          subtext1: '#5c5f77',
          subtext0: '#6c6f85',
          overlay2: '#7c7f93',
          overlay1: '#8c8fa1',
          overlay0: '#9ca0b0',
          surface2: '#acb0be',
          surface1: '#bcc0cc',
          surface0: '#ccd0da',

          base: '#eff1f5',
          mantle: '#e6e9ef',
          crust: '#dce0e8',
        },

        // Dynamic colors (will be set via CSS variables)
        rosewater: 'var(--color-rosewater)',
        flamingo: 'var(--color-flamingo)',
        pink: 'var(--color-pink)',
        mauve: 'var(--color-mauve)',
        red: 'var(--color-red)',
        maroon: 'var(--color-maroon)',
        peach: 'var(--color-peach)',
        yellow: 'var(--color-yellow)',
        green: 'var(--color-green)',
        teal: 'var(--color-teal)',
        sky: 'var(--color-sky)',
        sapphire: 'var(--color-sapphire)',
        blue: 'var(--color-blue)',
        lavender: 'var(--color-lavender)',

        text: 'var(--color-text)',
        subtext1: 'var(--color-subtext1)',
        subtext0: 'var(--color-subtext0)',
        overlay2: 'var(--color-overlay2)',
        overlay1: 'var(--color-overlay1)',
        overlay0: 'var(--color-overlay0)',
        surface2: 'var(--color-surface2)',
        surface1: 'var(--color-surface1)',
        surface0: 'var(--color-surface0)',

        base: 'var(--color-base)',
        mantle: 'var(--color-mantle)',
        crust: 'var(--color-crust)',

        // Dynamic accent color
        accent: 'var(--color-accent)',
      },
    },
  },
  plugins: [],
}
