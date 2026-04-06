import {  useState } from "react";
import { Button, Modal } from "@/sharedComponents";
import { StyledContainer, StyledBtnsWrapper } from "./postModal.styles";
import TextInput from "./inputs/TextInput.component";
import TitleInput from "./inputs/TitleInput.component";
import { handleInputChange } from "@/utils";

const PostModal = ({
  isOpen,
  closeModal,
  postId = "",
  postTitle = "",
  postText = "",
  requestTrigger,
  mainBtnText,
  ModalTitle,
}) => {
  const [trigger, { isLoading, isError, error, reset }] = requestTrigger;
  const [postInfo, setPostInfo] = useState({
    title: postTitle,
    text: postText,
  });
  const { title, text } = postInfo;
  const handleChange = (e) => {
    handleInputChange(e, setPostInfo);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const editPostArgs = postId && {
      postId: postId,
      postInfo: postInfo,
    };
    const response = await trigger(editPostArgs || postInfo);
    if (response?.data) {
      closeModal();
      setPostInfo({
        title: postTitle,
        text: postText,
      });
    }
  };
  const handleCloseModal = () => {
    closeModal();
    setPostInfo({
      title: postTitle,
      text: postText,
    });
    reset();
  };

  return (
    <Modal isOpen={isOpen} closeModal={handleCloseModal}>
      <StyledContainer onClick={(e) => e.stopPropagation()}>
        <h3>{ModalTitle}</h3>
        <form onSubmit={handleSubmit}>
          <TitleInput
            name="title"
            value={title}
            onChange={handleChange}
            isError={isError && error.data.type === "title"}
          />
          <TextInput
            name="text"
            value={text}
            onChange={handleChange}
            isError={isError && error.data.type === "text"}
          />
          <StyledBtnsWrapper>
            <Button disabled={isLoading}>{mainBtnText}</Button>
            <Button
              type="button"
              onClick={handleCloseModal}
              disabled={isLoading}
            >
              Cancel
            </Button>
          </StyledBtnsWrapper>
        </form>
      </StyledContainer>
    </Modal>
  );
};

export default PostModal;
