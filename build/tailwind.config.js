module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "background": "#F3EBDD", "surface": "#F3EBDD", "surface-bright": "#FFF9F0", "surface-dim": "#E3D7C8",
        "surface-variant": "#E7DDCF", "surface-container-lowest": "#FFFDF9", "surface-container-low": "#EEE4D6",
        "surface-container": "#E5D9CA", "surface-container-high": "#DCD0C2", "surface-container-highest": "#D2C5B6",
        "on-surface": "#171717", "on-surface-variant": "#514A43", "on-background": "#171717",
        "outline": "#786F66", "outline-variant": "#C9BFB2",
        "primary": "#171717", "on-primary": "#F3EBDD", "primary-container": "#171717", "on-primary-container": "#F3EBDD",
        "primary-fixed": "#E5D9CA", "primary-fixed-dim": "#D2C5B6", "on-primary-fixed": "#171717",
        "secondary": "#2B2B2B", "secondary-container": "#DED7CE", "on-secondary-container": "#302A25",
        "secondary-fixed": "#DED7CE", "on-secondary-fixed": "#171717",
        "tertiary": "#171717", "tertiary-container": "#252525", "on-tertiary-container": "#F3EBDD",
        "tertiary-fixed": "#E5D9CA", "on-tertiary-fixed": "#171717",
        "error": "#ba1a1a", "on-error": "#ffffff", "error-container": "#ffdad6", "on-error-container": "#93000a"
      },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px" },
      fontFamily: { sans: ["Public Sans", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] },
      fontSize: {
        "headline-xl-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "800" }],
        "headline-lg": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "700" }],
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
