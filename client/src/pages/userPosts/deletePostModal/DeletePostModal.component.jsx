import { Button, Modal } from "@/sharedComponents";
import { StyledContainer, StyledBtnsContainer } from "./deletePostModal.styles";

const DeletePostModal = ({ isOpen, closeModal, deletePostTrigger, postId }) => {
  const [deletePost] = deletePostTrigger;
  const handleDeletePost = async () => {
    await deletePost(postId);
    closeModal();
  };

  return (
    <Modal isDeleteModal={true} isOpen={isOpen} closeModal={closeModal}>
      <StyledContainer onClick={(e) => e.stopPropagation()}>
        <h3>Are you sure you want to delete this post?</h3>
        <StyledBtnsContainer>
          <Button onClick={handleDeletePost}>Confirm</Button>
          <Button onClick={closeModal}>Cancel</Button>
        </StyledBtnsContainer>
      </StyledContainer>
    </Modal>
  );
};

export default DeletePostModal;
