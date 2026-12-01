module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "background": "#F3F4F6", "surface": "#F3F4F6", "surface-bright": "#FFFFFF", "surface-dim": "#ECEEF1",
        "surface-variant": "#ECEEF1", "surface-container-lowest": "#FFFFFF", "surface-container-low": "#ECEEF1",
        "surface-container": "#E2E5E9", "surface-container-high": "#D7DBE2", "surface-container-highest": "#C9CED6",
        "on-surface": "#202329", "on-surface-variant": "#626873", "on-background": "#202329",
        "outline": "#747B86", "outline-variant": "#C9CED6",
        "primary": "#202329", "on-primary": "#F3F4F6", "primary-container": "#202329", "on-primary-container": "#F3F4F6",
        "primary-fixed": "#E2E5E9", "primary-fixed-dim": "#C9CED6", "on-primary-fixed": "#202329",
        "secondary": "#30343B", "secondary-container": "#D7DBE2", "on-secondary-container": "#202329",
        "secondary-fixed": "#D7DBE2", "on-secondary-fixed": "#202329",
        "tertiary": "#202329", "tertiary-container": "#30343B", "on-tertiary-container": "#F3F4F6",
        "tertiary-fixed": "#E2E5E9", "on-tertiary-fixed": "#202329",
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
