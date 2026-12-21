module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx,svelte}",
  ],
  theme: {
    extend: {
      // MAGIシステム配色（黒地 + オレンジを基調とした端末画面）。
      // クラス名（m3-*）は既存テンプレートとの互換のため維持し、値のみを差し替えている。
      //   primary   = MAGIオレンジ（主操作・入室・枠線）
      //   secondary = 沈んだ砂色（補助・中立チップ）
      //   tertiary  = 承認グリーン（成功・在室中）
      //   warning   = 警告イエロー（退室・注意）
      //   error     = 否決クリムゾン（エラー・破壊的操作）
      // on-primary 等の「塗りの上の文字色」は黒（コントラスト比 5:1 以上）。
      colors: {
        m3: {
          primary: '#FF6B00',
          'on-primary': '#000000',
          'primary-container': '#3A1A00',
          'on-primary-container': '#FFB070',
          secondary: '#CDBA9A',
          'on-secondary': '#000000',
          'secondary-container': '#2E271B',
          'on-secondary-container': '#F0E0BF',
          tertiary: '#34E48A',
          'on-tertiary': '#000000',
          'tertiary-container': '#062E1B',
          'on-tertiary-container': '#8CFFC2',
          warning: '#FFE000',
          'on-warning': '#000000',
          'warning-container': '#363000',
          'on-warning-container': '#FFEC66',
          error: '#FF2D4A',
          'on-error': '#000000',
          'error-container': '#470812',
          'on-error-container': '#FFB0BC',
          surface: '#050403',
          'surface-dim': '#000000',
          'surface-bright': '#1B1209',
          'surface-container-lowest': '#090705',
          'surface-container-low': '#0E0A06',
          'surface-container': '#15100A',
          'surface-container-high': '#1E1610',
          'surface-container-highest': '#2A1E13',
          'on-surface': '#FFB866',
          'on-surface-variant': '#C98A45',
          outline: '#B8691A',
          'outline-variant': '#5C3508',
          'inverse-surface': '#FF6B00',
          'inverse-on-surface': '#000000',
        }
      },
      fontFamily: {
        // UI本文: 幅の狭い角ゴシック系（Bahnschrift は Windows 10 以降に標準搭載）
        sans: [
          '"Bahnschrift"', '"BIZ UDPGothic"', '"Yu Gothic UI"', '"Meiryo UI"',
          '"Noto Sans JP"', 'sans-serif',
        ],
        // 見出し・判定表示: MAGIの劇中書体（Matisse EB）に近い極太明朝。
        // Matisse EB は商用フォントのため同梱せず、端末にある太い明朝へ順にフォールバックする。
        magi: [
          '"Matisse EB"', '"HGS明朝E"', '"HG明朝E"', '"BIZ UDPMincho"',
          '"Yu Mincho"', '"YuMincho"', '"MS PMincho"', '"Hiragino Mincho ProN"', 'serif',
        ],
      },
      // 影はオレンジの発光（ブラウン管の残光）として表現する
      boxShadow: {
        'm3-1': '0 0 0 1px rgba(255, 107, 0, 0.18), 0 0 10px rgba(255, 107, 0, 0.10)',
        'm3-2': '0 0 0 1px rgba(255, 107, 0, 0.30), 0 0 18px rgba(255, 107, 0, 0.18)',
        'm3-3': '0 0 0 1px rgba(255, 107, 0, 0.45), 0 0 32px rgba(255, 107, 0, 0.25)',
      },
      // MAGIのパネルは直角が基本。既存クラス（rounded-*）の値を 0 に揃えて丸みを廃止する。
      // 丸ボタン・丸バッジ・丸アイコンもすべて角型パネルになる。
      borderRadius: {
        DEFAULT: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        '3xl': '0',
        full: '0',
        'm3-dialog': '0',
      }
    },
  },
  plugins: [],
}
