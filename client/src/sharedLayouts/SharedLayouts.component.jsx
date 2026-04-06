import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import Navbar from "./navbar/Navbar.component";
import HamburgerMenu from "./hamburgerMenu/HamburgerMenu.component";
import { StyledPageContentWrapper } from "./sharedLayouts.styles";
import { useIsUserLoggedIn } from "@/customHooks";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleHamburgerMenu,
  useLogoutUserMutation,
  isHamburgerMenuOpenState,
  isLoggedInState,
  isMobileState,
} from "@/redux";
const SharedLayouts = () => {
  useIsUserLoggedIn();
  const dispatch = useDispatch();
  const location = useLocation();
  const [isPostPage, setIsPostPage] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);
  const [logoutUser] = useLogoutUserMutation();
  const handleUserLogout = async (e, linkText) => {
    if (linkText !== "Logout") return;
    e.preventDefault();
    await logoutUser();
    window.location.reload();
  };
  useEffect(() => {
    setIsPostPage(location.pathname.includes("/post/") && true);
    setIsHomePage(location.pathname === "/" && true);
  }, [location]);
  const [isLoggedIn, isMobile, isHamburgerMenuOpen] = [
    useSelector(isLoggedInState),
    useSelector(isMobileState),
    useSelector(isHamburgerMenuOpenState),
  ];
  return (
    <div>
      <Navbar
        logoutUser={handleUserLogout}
        switchNavContent={isLoggedIn && isMobile}
        isHamburgerMenuOpen={isHamburgerMenuOpen}
      />
      {isLoggedIn && isMobile && (
        <HamburgerMenu
          logoutUser={handleUserLogout}
          closeMenu={() => dispatch(toggleHamburgerMenu(false))}
          isMenuOpen={isHamburgerMenuOpen}
        />
      )}

      <StyledPageContentWrapper
        $isPostPage={isPostPage}
        $isHomePage={isHomePage}
      >
        <Outlet />
      </StyledPageContentWrapper>
    </div>
  );
};

export default SharedLayouts;
