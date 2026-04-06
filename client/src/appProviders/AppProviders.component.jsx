import ReduxProvider from "./Redux.provider";
import StylesProvider from "./Styles.provider";
const AppProviders = ({ children }) => {
  return (
    <>
      <ReduxProvider>
        <StylesProvider>{children}</StylesProvider>
      </ReduxProvider>
    </>
  );
};

export default AppProviders;
