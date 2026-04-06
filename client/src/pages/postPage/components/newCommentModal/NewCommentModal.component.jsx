import { useState } from "react";
import { Modal } from "@/sharedComponents";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  StyledContainer,
  StyledHeader,
  StyledCommentArea,
  StyledBtnWrapper,
  SubmitButton,
  StyledInputError,
} from "./newCommentModal.styles";
import { useCreateCommentMutation } from "@/redux";
import { ExclamationCircleIcon } from "@heroicons/react/24/solid";

const NewCommentModal = ({ isOpen, closeModal, postId }) => {
  const [comment, setComment] = useState("");

  const [submitComment, { isLoading, isError, reset }] =
    useCreateCommentMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await submitComment({ postId, comment });
    if (response?.data) {
      setComment("");
      closeModal();
    }
  };

  const handleCloseModal = () => {
    closeModal();
    setComment("");
    reset();
  };
  return (
    <Modal isOpen={isOpen} closeModal={handleCloseModal}>
      <StyledContainer onClick={(e) => e.stopPropagation()}>
        <StyledHeader>
          <h1>New Comment</h1>
          <div onClick={handleCloseModal}>
            <XMarkIcon />
          </div>
        </StyledHeader>
        <form onSubmit={handleSubmit}>
          <StyledCommentArea $isError={isError}>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write A Comment..."
            />
            <StyledInputError $isError={isError}>
              <ExclamationCircleIcon />
            </StyledInputError>
          </StyledCommentArea>
          <StyledBtnWrapper>
            <SubmitButton disabled={isLoading} />
          </StyledBtnWrapper>
        </form>
      </StyledContainer>
    </Modal>
  );
};

export default NewCommentModal;
