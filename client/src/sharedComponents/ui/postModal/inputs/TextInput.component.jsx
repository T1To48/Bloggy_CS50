import { ExclamationCircleIcon } from "@heroicons/react/24/solid";
import { StyledInputContainer, StyledInputError } from "./inputs.styles";

const TextInput = ({ name, value, onChange, isError }) => {
  return (
    <StyledInputContainer $isError={isError} $isText={true}>
      <label htmlFor={name}>{name}:</label>
      <textarea id={name} value={value} name={name} onChange={onChange} />
      <StyledInputError $isError={isError}>
        <ExclamationCircleIcon />
      </StyledInputError>
    </StyledInputContainer>
  );
};

export default TextInput;
