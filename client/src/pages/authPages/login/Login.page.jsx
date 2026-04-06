import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { AuthInput, AuthPassInput } from "@/sharedComponents";
import { isMobileState, isUserLoggedIn, useLoginUserMutation } from "@/redux";
import { handleInputChange, LOGIN_OBJECT } from "@/utils";
import {
  StyledAuthContainer,
  StyledFormWrapper,
  SubmitButton,
} from "../authPages.styles";
import { AuthPageDesktopImg } from "../components";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isMobile = useSelector(isMobileState);
  const [loginData, setLoginData] = useState(LOGIN_OBJECT);
  const { email, password } = loginData;
  const [showLoader, setShowLoader] = useState(false);
  const [loginUser, { isLoading, isError, error }] = useLoginUserMutation();
  const handleChange = (e) => {
    handleInputChange(e, setLoginData);
  };
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setShowLoader(true);
    const response = await loginUser(loginData);
    await new Promise((resolve) => setTimeout(resolve, 1700));
    setShowLoader(false);
    if (response?.data) {
      setLoginData(LOGIN_OBJECT);
      dispatch(isUserLoggedIn(true));
      navigate("/");
    }
  };

  return (
    <StyledAuthContainer>
      <AuthPageDesktopImg isMobile={isMobile} height={"60vh"} />

      <StyledFormWrapper>
        <h1>Login</h1>
        <form onSubmit={handleLoginSubmit}>
          <AuthInput
            type={"text"}
            value={email}
            label={"Email Address"}
            name={"email"}
            onChange={handleChange}
            isError={isError && error.data.type === "email" && !showLoader}
            error={isError && error.data.type === "email" && error.data.message}
          />
          <AuthPassInput
            value={password}
            onChange={handleChange}
            isError={isError && error.data.type === "password" && !showLoader}
            error={
              isError && error.data.type === "password" && error.data.message
            }
          />
          <SubmitButton disabled={showLoader || isLoading} />
        </form>
      </StyledFormWrapper>
    </StyledAuthContainer>
  );
};

export default Login;
