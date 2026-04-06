import { underline } from "@/globalStyles";
import { BtnLoader, Button } from "@/sharedComponents";
import styled from "styled-components";

export const StyledContainer = styled.div`
  background: ${({ theme }) => theme.color.background};
  min-height: 45rem;
  min-width: 55rem;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    min-width: initial;
    width: 100%;
    border-radius: 0;
  }
`;

export const StyledHeader = styled.header`
  text-align: center;
  padding: 2rem 2rem 1rem;
  height: fit-content;
  ${underline};
  h1 {
    color: ${({ theme }) => theme.color.text};
  }
  div {
    cursor: pointer;
    svg {
      border-radius: ${({ theme }) => theme.borderRadius.circle};
      background: ${({ theme }) => theme.color.primary};
      color: ${({ theme }) => theme.color.text};
      position: absolute;
      padding: 0.3rem;
      top: 1.2rem;
      right: 1.2rem;
      width: 4rem;
      stroke-width: 2px;
    }
  }
`;

export const StyledCommentArea = styled.div`
  display: flex;
  justify-content: center;
  height: 100%;
  margin: 5rem 0;
  position: relative;
  textarea {
    font-size: ${({ theme }) => theme.fontSize.large.desktop};
    outline: 0;
    border: none;
    background-color: transparent;
    resize: none;
    height: 22rem;
    width: 80%;
    &::placeholder {
      ${({ theme, $isError }) => $isError && "color:" + theme.color.error};
    }
  }
`;
export const StyledBtnWrapper = styled.div`
  text-align: center;
`;
export const StyledSubmitButton = styled(Button)`
  padding: 1rem 1.5rem;
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  letter-spacing: 1px;
  color: ${({ theme }) => theme.color.text};
  width: 30%;
  height: 4.1rem;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    width: 70%;
  }
`;

export const SubmitButton = ({ disabled,onClick }) => {
  return <StyledSubmitButton onClick={onClick} disabled={disabled}> {disabled ? <BtnLoader/>:"CONFIRM"}</StyledSubmitButton>;
};

export const StyledInputError = styled.div`
  color: ${({ theme }) => theme.color.error};
  font-size: ${({ theme }) => theme.fontSize.xSmall.desktop};
  position: absolute;
  display: ${({ $isError }) => ($isError ? "block" : "none")};
  left: 2rem;
  svg {
    width: 2.2rem;
    color: ${({ theme }) => theme.color.error};
    left: 0.2rem;
    top: 0.25rem;
    stroke-width: 2px;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    left: 1rem;
  }
`;
