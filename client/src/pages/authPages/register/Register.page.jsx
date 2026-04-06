import { useState } from "react";
import { RegisterIMG } from "@/assets/index";
import { AuthInput, AuthPassInput } from "@/sharedComponents";
import { handleInputChange, REGISTER_OBJECT } from "@/utils";
import {
  StyledDoubleInputsWrapper,
  StyledPasswordRules,
} from "./register.styles";
import {
  StyledAuthContainer,
  StyledImgWrapper,
  StyledFormWrapper,
  SubmitButton,
} from "../authPages.styles";
import { isMobileState, useRegisterUserMutation } from "@/redux";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { AuthPageDesktopImg } from "../components";

const Register = () => {
  const navigate = useNavigate();
  const isMobile = useSelector(isMobileState);
  const [registerData, setRegisterData] = useState(REGISTER_OBJECT);
  const { email, username, password } = registerData;
  const [showLoader, setShowLoader] = useState(false);
  const [registerUser, { isLoading, isError, error }] =
    useRegisterUserMutation();
  const handleChange = (e) => {
    handleInputChange(e, setRegisterData);
  };
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setShowLoader(true);
    const response = await registerUser(registerData);
    await new Promise((resolve) => setTimeout(resolve, 1700));
    setShowLoader(false);
    if (response?.data) {
      setRegisterData(REGISTER_OBJECT);
      navigate("/login");
    }
  };
  return (
    <StyledAuthContainer>
      <AuthPageDesktopImg isMobile={isMobile} height={"45vh"} />
      <StyledFormWrapper $adjustHeight={true} >
        <h1>Register</h1>
        <form onSubmit={handleRegisterSubmit}>
          <StyledDoubleInputsWrapper>
            <AuthInput
              type={"text"}
              value={email}
              label={"Email Address"}
              name={"email"}
              onChange={handleChange}
              isError={isError && error.data.type === "email" && !showLoader}
              error={
                isError && error.data.type === "email" && error.data.message
              }
            />
            <AuthInput
              type={"text"}
              value={username}
              label={"Username"}
              name={"username"}
              onChange={handleChange}
              isError={isError && error.data.type === "username" && !showLoader}
              error={
                isError && error.data.type === "username" && error.data.message
              }
            />
          </StyledDoubleInputsWrapper>
          <AuthPassInput
            value={password}
            onChange={handleChange}
            isError={isError && error.data.type === "password" && !showLoader}
            error={
              isError && error.data.type === "password" && error.data.message
            }
          />
          <SubmitButton disabled={showLoader || isLoading} />
          <StyledPasswordRules
            $isError={isError && error.data.type === "password" && !showLoader}
          >
            Password must be 8-16 chars, at least -one lowercase letter, -one
            uppercase letter, -one digit, -one special character & No spaces
          </StyledPasswordRules>
        </form>
      </StyledFormWrapper>
    </StyledAuthContainer>
  );
};

export default Register;
