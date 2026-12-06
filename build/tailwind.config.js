/* Design tokens copied from Promohub: cream 60%, petrol 30%, marigold 10%.
   Token names stay the same so every screen keeps working; only the values changed. */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "background": "#F7F4EC", "surface": "#F7F4EC", "surface-bright": "#F7F4EC", "surface-dim": "#DDD6C2",
        "surface-variant": "#EFEADB", "surface-container-lowest": "#FFFFFF", "surface-container-low": "#EFEADB",
        "surface-container": "#EADFC2", "surface-container-high": "#E7DEC6", "surface-container-highest": "#DDD3B6",
        "on-surface": "#1B2A2E", "on-surface-variant": "#55646A", "on-background": "#1B2A2E",
        "outline": "#7C8B90", "outline-variant": "#DAD9D0",
        "primary": "#17454F", "on-primary": "#ffffff", "primary-container": "#17454F", "on-primary-container": "#F3DFA2",
        "primary-fixed": "#F3DFA2", "primary-fixed-dim": "#C98F14", "on-primary-fixed": "#1B2A2E",
        "secondary": "#55646A", "secondary-container": "#E7DEC6", "on-secondary-container": "#1B2A2E",
        "secondary-fixed": "#E7DEC6", "on-secondary-fixed": "#1B2A2E",
        "tertiary": "#17454F", "tertiary-container": "#7A5500", "on-tertiary-container": "#F3DFA2",
        "tertiary-fixed": "#EADFC2", "on-tertiary-fixed": "#1B2A2E",
        "error": "#ba1a1a", "on-error": "#ffffff", "error-container": "#ffdad6", "on-error-container": "#93000a"
      },
      /* Promohub shapes: 26px cards, 18px inner tiles, pill buttons */
      borderRadius: { DEFAULT: "0.25rem", lg: "0.75rem", xl: "1.125rem", "2xl": "1.625rem", full: "9999px" },
      fontFamily: { sans: ["Plus Jakarta Sans", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] },
      fontSize: {
        "headline-xl-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.04em", fontWeight: "800" }],
        "headline-lg": ["24px", { lineHeight: "32px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg-mobile": ["20px", { lineHeight: "28px", fontWeight: "700" }],
        "title-md": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "currency-item": ["18px", { lineHeight: "24px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "currency-display": ["30px", { lineHeight: "36px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "body-md": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "700" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "700" }]
      }
    }
  }
};
