import styled from "styled-components";

export const StyledDropdownContainer = styled.div`
  background: ${({ theme }) => theme.color.primary};
  width: 20rem;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  overflow: hidden;
  position: absolute;
  z-index: 100;
  div:hover {
    background: ${({ theme }) => theme.color.hover};
  }
  transition: 0.2s ease;
  text-transform: capitalize;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    width: 16rem;
  }
`;
