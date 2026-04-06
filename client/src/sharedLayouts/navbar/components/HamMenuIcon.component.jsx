import React from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const HamMenuIcon = ({ isOpen, openMenu, closeMenu }) => {
  if (isOpen) {
    return <XMarkIcon onClick={closeMenu} />;
  }
  return <Bars3Icon onClick={openMenu} />;
};

export default HamMenuIcon;
