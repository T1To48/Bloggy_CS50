const fontSizes = {
  xSmall: {
    mobile: "1rem",
    tablet: "1.1rem",
    desktop: "1.2rem",
  },
  small: {
    mobile: "1.2rem",
    tablet: "1.3rem",
    desktop: "1.4rem",
  },
  normal: {
    mobile: "1.3rem",
    tablet: "1.4rem",
    desktop: "1.6rem",
  },
  medium: {
    mobile: "1.5rem",
    tablet: "1.6rem",
    desktop: "1.8rem",
  },
  large: {
    mobile: "2rem",
    tablet: "2.2rem",
    desktop: "2.4rem",
  },
  xLarge: {
    mobile: "2.6rem",
    tablet: "2.9rem",
    desktop: "3.2rem",
  },
  xxLarge: {
    mobile: "3rem",
    tablet: "3.4rem",
    desktop: "3.7rem",
  },
  giant: "5rem",
};

const theme = {
  fontSize: fontSizes,
  color: {
    primary: "#2F80ED",
    secondary: "#56CCF2",
    background: "#F9FAFB",
    text: "#333333",
    hover: "#1C62D1",
    accent: "#27AE60",
    error: "#EB5757",
    disabledBtnBg: "#8FB8F4",
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    maxBold: 800,
  },
  borderRadius: {
    small: "8px",
    medium: "30px",
    circle: "50%",
  },
  siteMaxWidth: {
    desktop: "1300px",
    tablet: "1024px",
    mobile: "768px",
  },
  boxShadow: {
    neumorphic1: "20px 20px 60px #c7c8c9,-20px -20px 60px #ffffff;",
  },
};

export default theme;
