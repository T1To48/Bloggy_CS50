import { useState } from "react";
import {
  StyledInputWrapper,
  StyledInput,
  StyledInputLabel,
  StyledPassToggleIconWrapper,
  StyledInputError,
} from "./authInput.styles";
import {
  ExclamationCircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/solid";

const passowrd = "password";

const AuthPassInput = ({ value, onChange, isError, error }) => {
  const [isPassVisible, setIsPassVisible] = useState(false);
  const type = isPassVisible ? "text" : passowrd;

  const handleTogglePass = () => {
    setIsPassVisible((preVal) => !preVal);
  };

  return (
    <StyledInputWrapper>
      <StyledInput
        $isBlank={!value.length}
        $isError={isError}
        name={passowrd}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={"new-" + passowrd}
      />
      <StyledInputLabel $isError={isError}>{passowrd}</StyledInputLabel>
      <StyledPassToggleIconWrapper onClick={handleTogglePass}>
        {isPassVisible ? <EyeSlashIcon /> : <EyeIcon />}
      </StyledPassToggleIconWrapper>
      {isError && (
        <StyledInputError>
          <ExclamationCircleIcon /> <p>{error}</p>
        </StyledInputError>
      )}
    </StyledInputWrapper>
  );
};

export default AuthPassInput;
