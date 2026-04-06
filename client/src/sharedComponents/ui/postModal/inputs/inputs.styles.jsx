import styled from "styled-components";

export const StyledInputContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 2rem;
  text-align: center;
  height: ${({ $isText }) => ($isText ? "100%" : "initial")};
  position: relative;

  label {
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    font-weight: ${({ theme }) => theme.fontWeight.semiBold};
    width: 30%;
    margin-bottom: 1rem;
    color: ${({ $isError, theme }) =>
      $isError ? theme.color.error : theme.color.primary};
  }
  input,
  textarea {
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    outline: none;
    margin: 0 auto;
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    padding: 1rem;
    width: 80%;
    border: 1px solid
      ${({ $isError, theme }) =>
        $isError ? theme.color.error : theme.color.primary};
  }

  textarea {
    margin-top: 2rem;
    border: none;
    resize: none;
    font-size: ${({ theme }) => theme.fontSize.large.desktop};
    height: 100%;
    box-shadow: ${({ theme }) => theme.boxShadow.neumorphic1};
    text-align: justify;
    line-height: 3.5rem;
    padding: 1.5rem;
    border: 1px solid
      ${({ $isError, theme }) => ($isError ? theme.color.error : "none")};
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    textarea {
      font-size: ${({ theme }) => theme.fontSize.large.mobile};
    }
  }
`;

export const StyledInputError = styled.div`
  color: ${({ theme }) => theme.color.error};
  font-size: ${({ theme }) => theme.fontSize.xSmall.desktop};
  position: absolute;
  display: ${({ $isError }) => ($isError ? "block" : "none")};
  left: 4rem;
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
