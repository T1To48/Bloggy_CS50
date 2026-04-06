import { NavLink } from "react-router";
import styled from "styled-components";

export const StyledMenuItem = styled.li`
  width: 100%;
`;
export const StyledMenuItemWrapper = styled(NavLink)`
  display: flex;
  justify-content: space-between;
  text-align: left;
`;
export const StyledPageName = styled.p`
  color: ${({ theme }) => theme.color.background};
  letter-spacing: 2px;
  font-weight: ${({ theme }) => theme.fontWeight.semiBold};
`;
export const StyledItemIcon = styled.div`
  width: 2.5rem;
  color: ${({ theme }) => theme.color.background};
`;
