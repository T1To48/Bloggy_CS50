import { ExclamationCircleIcon } from "@heroicons/react/24/solid";
import {
  StyledInputWrapper,
  StyledInput,
  StyledInputLabel,
  StyledInputError,
} from "./authInput.styles";

const AuthInput = ({ type, value, label, name, onChange, isError, error }) => {
  return (
    <StyledInputWrapper>
      <StyledInput
        $isBlank={!value.length}
        $isError={isError}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoFocus={name === "email"}
      />
      <StyledInputLabel $isError={isError}>{label}</StyledInputLabel>
      {isError && (
        <StyledInputError>
          <ExclamationCircleIcon /> <p>{error}</p>
        </StyledInputError>
      )}
    </StyledInputWrapper>
  );
};

export default AuthInput;
