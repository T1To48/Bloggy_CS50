import styled from "styled-components";

export const StyledNavWrapper = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 7rem;
  padding: 0.5rem 20rem;
  background-color: ${({ theme }) => theme.color.primary};
  width: 100vw;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    height: 8rem;
    padding: 0.5rem 1rem;
    
    svg {
      width: 5rem;
      color: ${({ theme }) => theme.color.background};
    }
  }
`;
