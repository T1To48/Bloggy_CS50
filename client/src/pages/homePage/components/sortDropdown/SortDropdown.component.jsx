import { useCallback, useEffect, useRef, useState } from "react";
import { StyledDropdownContainer } from "./sortDropdown.styles";
import { DropdownItem } from "./components";
import { SORTING_DROPDOWN } from "@/utils";

const [DEFAULT_SELECTED_ITEM, DROPDOWN_ITEMS] = SORTING_DROPDOWN;

const SortDropdown = ({
  selectedItem,
  setSelectedItem,
  refetchPosts,
  setSearchParams,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [itemsList, setItemsList] = useState(DROPDOWN_ITEMS);
  const dropdownRef = useRef();
  const toggleDropdown = () => setIsDropdownOpen((preVal) => !preVal);

  const handleSelectItem = useCallback(
    (selectItem) => {
      setItemsList((preVal) =>
        preVal
          .map((listItem) =>
            selectItem === listItem ? selectedItem : listItem
          )
          .sort()
      );

      setSelectedItem(selectItem);
      if (selectItem != DEFAULT_SELECTED_ITEM)
        setSearchParams({ sortby: selectItem });
      else setSearchParams("");
      refetchPosts(selectItem);
      setIsDropdownOpen(false);
    },
    [refetchPosts, selectedItem, setSearchParams, setSelectedItem]
  );

  useEffect(() => {
    if (selectedItem === "comments") {
      setItemsList(["newest", "random"]);
    } else if (selectedItem === "random") {
      setItemsList(["comments", "newest"]);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <StyledDropdownContainer ref={dropdownRef}>
      <DropdownItem text={selectedItem} onClick={toggleDropdown} />

      {isDropdownOpen &&
        itemsList.map((item) => {
          return (
            <DropdownItem
              text={item}
              onClick={() => handleSelectItem(item)}
              key={item}
            />
          );
        })}
    </StyledDropdownContainer>
  );
};

export default SortDropdown;
