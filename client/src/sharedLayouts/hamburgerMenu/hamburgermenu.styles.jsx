import styled from "styled-components";
export const StyledMenuWrapper = styled.div`
  position: fixed;
  z-index: 1000;
  top: 8rem;
  background: ${({ theme }) => theme.color.primary};
  right: 0;
  padding: 5rem;
  width: 100%;
  height: calc(100% - 8rem);
  transform: ${({ $isOpen }) =>
    $isOpen ? "translateX(0)" : "translateX(100%)"};
  transition: transform 0.5s ease-in-out;
`;

export const StyledMenuList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rem;
  font-size: ${({ theme }) => theme.fontSize.large.mobile};
`;
const StyledManuItem = styled.li`
  width: 100%;
`;
