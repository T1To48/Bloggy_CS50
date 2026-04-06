import { StyledMenuWrapper, StyledMenuList } from "./hamburgermenu.styles";
import MenuItem from "./menuItem/MenuItem.component";
import { USER_NAV_LINKS_ARR } from "@/utils";

const HamburgerMenu = ({ isMenuOpen, closeMenu, logoutUser }) => {
  return (
    <StyledMenuWrapper $isOpen={isMenuOpen}>
      <StyledMenuList>
        {USER_NAV_LINKS_ARR.map((link) => {
          const { text, linkTo } = link;
          return (
            <MenuItem
              pageName={text}
              key={text}
              linkTo={linkTo}
              handleClose={
                text === "Logout" ? (e) => logoutUser(e, text) : closeMenu
              }
            />
          );
        })}
      </StyledMenuList>
    </StyledMenuWrapper>
  );
};

export default HamburgerMenu;
