import styled from "styled-components";
import { BtnLoader, Button } from "@/sharedComponents";
import { underline } from "@/globalStyles";

export const StyledAuthContainer = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-height: 70vh;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    grid-template-columns: 1fr;
    min-height: initial;
  }
`;

const StyledSide = styled.div``;

export const StyledImgWrapper = styled(StyledSide)`
  img {
    height: ${({ $imgHeight }) => $imgHeight};
  }
`;

export const StyledFormWrapper = styled(StyledSide)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: ${({ theme }) => theme.boxShadow.neumorphic1};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  aspect-ratio: 16/12;
  h1 {
    font-size: ${({ theme }) => theme.fontSize.xLarge.desktop};
    letter-spacing: 4px;
    width: 30%;
    text-align: center;
    ${underline}
  }
  form {
    height: 30rem;
    width: 90%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 5rem;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    box-shadow: none;
    h1 {
      width: 50%;
    }
    form {
      height: ${({ $adjustHeight }) => ($adjustHeight ? "38rem" : "25rem")};
    }
  }
`;

const StyledSubmitButton = styled(Button)`
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  letter-spacing: 1px;
  align-self: center;
  width: 100%;
  height: 4.1rem;
  &:disabled {
    background: ${({ theme }) => theme.color.disabledBtnBg};
  }
`;

export const SubmitButton = ({ disabled }) => {
  return (
    <StyledSubmitButton disabled={disabled}>
      {" "}
      {disabled ? <BtnLoader /> : "Submit"}
    </StyledSubmitButton>
  );
};
