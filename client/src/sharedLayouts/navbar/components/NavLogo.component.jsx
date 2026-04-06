import styled from "styled-components";
import { LogoIMG } from "@/assets";
import { NavLink } from "react-router";

const StyledNavLogo = styled.div`
  & img {
    width: 12rem;
  }
`;

const NavLogo = ({ closeHamMenu }) => {
  return (
    <StyledNavLogo onClick={closeHamMenu}>
      <NavLink to={"/"}>
        <img src={LogoIMG} />
      </NavLink>
    </StyledNavLogo>
  );
};

export default NavLogo;
