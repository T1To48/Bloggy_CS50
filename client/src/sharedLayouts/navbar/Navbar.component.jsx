import { NavLinks, NavLogo, HamMenuIcon } from "./components";
import { useDispatch } from "react-redux";
import { StyledNavWrapper } from "./navbar.styles";
import { toggleHamburgerMenu } from "@/redux";

const Navbar = ({ logoutUser, switchNavContent, isHamburgerMenuOpen }) => {
  const dispatch = useDispatch();

  const toggleHamMenu = () => {
    dispatch(toggleHamburgerMenu(!isHamburgerMenuOpen));
  };
  return (
    <StyledNavWrapper>
      <NavLogo closeHamMenu={() => dispatch(toggleHamburgerMenu(false))} />
      {switchNavContent ? (
        <HamMenuIcon
          isOpen={isHamburgerMenuOpen}
          openMenu={toggleHamMenu}
          closeMenu={toggleHamMenu}
        />
      ) : (
        <NavLinks handleUserLogout={logoutUser} />
      )}
    </StyledNavWrapper>
  );
};

export default Navbar;
