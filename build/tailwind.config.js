/* Design tokens from the Agility Pay reference: cream 60%, black 30%, burnt orange 10%.
   Token names stay the same so every screen keeps working; only the values changed. */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "background": "#FDFBF6", "surface": "#FDFBF6", "surface-bright": "#FDFBF6", "surface-dim": "#EEEEEE",
        "surface-variant": "#F3EFE6", "surface-container-lowest": "#FFFFFF", "surface-container-low": "#FFFAF5",
        "surface-container": "#F5F1E8", "surface-container-high": "#EEEEEE", "surface-container-highest": "#DDDDDD",
        "on-surface": "#141311", "on-surface-variant": "#6B6B6B", "on-background": "#141311",
        "outline": "#8A8A8A", "outline-variant": "#DDDDDD",
        "primary": "#141311", "on-primary": "#FDFBF6", "primary-container": "#141311", "on-primary-container": "#FF7449",
        "primary-fixed": "#FFF0EA", "primary-fixed-dim": "#FF6233", "on-primary-fixed": "#141311",
        "secondary": "#6B6B6B", "secondary-container": "#EEEEEE", "on-secondary-container": "#141311",
        "secondary-fixed": "#EEEEEE", "on-secondary-fixed": "#141311",
        "tertiary": "#141311", "tertiary-container": "#B83B14", "on-tertiary-container": "#FFF0EA",
        "tertiary-fixed": "#FFF0EA", "on-tertiary-fixed": "#B83B14",
        "error": "#ba1a1a", "on-error": "#ffffff", "error-container": "#ffdad6", "on-error-container": "#93000a"
      },
      /* Agility Pay shapes: 20px cards, 16px rows, 12px inputs, pill buttons */
      borderRadius: { DEFAULT: "0.25rem", lg: "0.75rem", xl: "1rem", "2xl": "1.25rem", full: "9999px" },
      fontFamily: { sans: ["Roboto", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] },
      fontSize: {
        "headline-xl-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.04em", fontWeight: "700" }],
        "headline-lg": ["24px", { lineHeight: "32px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg-mobile": ["20px", { lineHeight: "28px", fontWeight: "700" }],
        "title-md": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "currency-item": ["18px", { lineHeight: "24px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "currency-display": ["30px", { lineHeight: "36px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "body-md": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "700" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "700" }]
      }
    }
  }
};
