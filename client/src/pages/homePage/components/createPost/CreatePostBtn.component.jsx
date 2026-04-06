import { Button } from "@/sharedComponents";
import { PlusIcon } from "@heroicons/react/24/outline";
import styled from "styled-components";

const StyledButton = styled(Button)`
  position: absolute;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 0.5rem 2rem;
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  svg {
    stroke-width: 2px;
    width: 3rem;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    gap: 0.5rem;

    width: 16rem;
  }
`;

const CreatePostBtn = ({ onClick }) => {
  return (
    <StyledButton onClick={onClick}>
      <PlusIcon /> New Post
    </StyledButton>
  );
};

export default CreatePostBtn;
