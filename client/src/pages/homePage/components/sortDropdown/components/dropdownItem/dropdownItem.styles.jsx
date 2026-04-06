import styled from "styled-components";

export const StyledContainer = styled.div`
  cursor: pointer;
  & :hover {
    background: ${({ theme }) => theme.color.secondary};
  }
`;

export const StyledText = styled.div`
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  color: ${({ theme }) => theme.color.background};
  font-weight: ${({ theme }) => theme.fontWeight.semiBold};
  letter-spacing: 0.4px;
  line-height: 4rem;
  padding: 0 2rem;
`;
