import { StyledContainer, StyledText } from "./dropdownItem.styles";

const DropdownItem = ({ text, onClick }) => {
  return (
    <StyledContainer onClick={onClick}>
      <StyledText>{text}</StyledText>
    </StyledContainer>
  );
};

export default DropdownItem;
