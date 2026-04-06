import styled from "styled-components";

export const StyledModalContainer = styled.div`
  position: fixed;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  opacity: ${({ $isOpen }) => ($isOpen ? "1" : "0")};
  visibility: ${({ $isOpen }) => ($isOpen ? "visibile" : "hidden")};
  pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
  transition: opacity 0.2s ease, visibility 0.2s ease;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    align-items: ${({ $isDeleteModal }) => ($isDeleteModal ? "center" : "end")};
    transform: ${({ $isOpen }) =>
      $isOpen ? "translateY(0)" : "translateY(100%)"};
    opacity: 1;
    transition: none;
    transition: transform 0.2s linear;
  }
`;
