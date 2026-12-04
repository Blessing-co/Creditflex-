module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "background": "#F3ECDD", "surface": "#F3ECDD", "surface-bright": "#F3ECDD", "surface-dim": "#D3C9B3",
        "surface-variant": "#E3D9C4", "surface-container-lowest": "#FBF7EE", "surface-container-low": "#EFE7D6",
        "surface-container": "#EAE1CE", "surface-container-high": "#E3D9C4", "surface-container-highest": "#DCD1BA",
        "on-surface": "#1D1B18", "on-surface-variant": "#5A5448", "on-background": "#1D1B18",
        "outline": "#7A7366", "outline-variant": "#D9D0BC",
        "primary": "#A9481F", "on-primary": "#ffffff", "primary-container": "#1D1B18", "on-primary-container": "#F0B491",
        "primary-fixed": "#F2D9C8", "primary-fixed-dim": "#E0875A", "on-primary-fixed": "#3A1708",
        "secondary": "#5A5448", "secondary-container": "#E3D9C4", "on-secondary-container": "#3A3732",
        "secondary-fixed": "#E3D9C4", "on-secondary-fixed": "#1D1B18",
        "tertiary": "#673d00", "tertiary-container": "#885200", "on-tertiary-container": "#ffd09f",
        "tertiary-fixed": "#ffddbb", "on-tertiary-fixed": "#2b1700",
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
