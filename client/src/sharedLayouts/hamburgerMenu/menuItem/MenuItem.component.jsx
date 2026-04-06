import { ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  StyledMenuItem,
  StyledMenuItemWrapper,
  StyledPageName,
  StyledItemIcon,
} from "./menuItem.styles";

const MenuItem = ({ handleClose, pageName, linkTo }) => {
  return (
    <StyledMenuItem>
      <StyledMenuItemWrapper to={linkTo} onClick={handleClose}>
        <StyledPageName>{pageName}</StyledPageName>

        <StyledItemIcon>
          <ChevronRightIcon />
        </StyledItemIcon>

      </StyledMenuItemWrapper>
    </StyledMenuItem>
  );
};

export default MenuItem;
