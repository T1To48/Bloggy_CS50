import { StyledModalContainer } from "./modal.styles";

const Modal = ({ children, isOpen, closeModal, isDeleteModal = false }) => {
  return (
    <StyledModalContainer
      $isOpen={isOpen}
      $isDeleteModal={isDeleteModal}
      onClick={closeModal}
    >
      {children}
    </StyledModalContainer>
  );
};

export default Modal;
