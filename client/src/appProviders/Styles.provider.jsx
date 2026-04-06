import { ThemeProvider } from "styled-components";
import { theme, GlobalStyles } from "@/globalStyles";

const StylesProvider = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {children}
    </ThemeProvider>
  );
};

export default StylesProvider;
