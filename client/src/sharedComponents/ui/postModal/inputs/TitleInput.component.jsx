import { ExclamationCircleIcon } from "@heroicons/react/24/solid";
import { StyledInputContainer, StyledInputError } from "./inputs.styles";

const TitleInput = ({ name, value, onChange, isError }) => {
  return (
    <StyledInputContainer $isError={isError} $isText={false}>
      <label htmlFor={name}>{name}:</label>
      <input
        id={name}
        type="text"
        value={value}
        name={name}
        onChange={onChange}
      />
      <StyledInputError $isError={isError}>
        <ExclamationCircleIcon />
      </StyledInputError>
    </StyledInputContainer>
  );
};

export default TitleInput;
