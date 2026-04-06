import styled from "styled-components";

export const StyledDoubleInputsWrapper = styled.div`
  display: flex;
  gap: 15%;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    display: block;
  }
`;

export const StyledPasswordRules = styled.p`
  margin-top: 1rem;
  font-size: ${({ theme }) => theme.fontSize.xSmall.desktop};
  color: ${({ theme }) => theme.color.error};
  visibility: ${({ $isError }) => ($isError ? "visibile" : "hidden")};
`;
