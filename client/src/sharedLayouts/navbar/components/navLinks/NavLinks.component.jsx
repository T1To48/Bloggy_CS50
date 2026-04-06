import styled from "styled-components";
import { NavLink } from "react-router";
import { GUEST_NAV_LINKS_ARR, USER_NAV_LINKS_ARR } from "@/utils";
import { useSelector } from "react-redux";

const StyledNavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2vw;
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  & > a {
    color: ${({ theme }) => theme.color.background};
    padding: 1rem 1.1rem;
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    box-shadow: inset 20px 20px 60px #1f569f, inset -20px -20px 60px #3faaff;
  }
`;

const NavLinks = ({ handleUserLogout }) => {
  const isLoggedInState = useSelector((state) => state.interfaceSlice.loggedIn);
  const NAV_LINKS_ARR = isLoggedInState
    ? USER_NAV_LINKS_ARR
    : GUEST_NAV_LINKS_ARR;

  return (
    <StyledNavLinks>
      {NAV_LINKS_ARR.map((navLink) => (
        <NavLink
          to={navLink.linkTo}
          key={navLink.text}
          onClick={(e) => handleUserLogout(e, navLink.text)}
        >
          {navLink.text}
        </NavLink>
      ))}
    </StyledNavLinks>
  );
};

export default NavLinks;
