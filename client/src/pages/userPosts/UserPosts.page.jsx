import { useState } from "react";
import { useSelector } from "react-redux";
import { UserPostsTable,UserPostsMobile } from "./components";
import DeletePostModal from "./deletePostModal/DeletePostModal.component";
import { PostModal as EditPostModal } from "@/sharedComponents";
import { useModal } from "@/customHooks";
import { StyledPostsContainer } from "./userPosts.styles";
import {
  isMobileState,
  useDeletePostMutation,
  useEditPostMutation,
  useGetUserPostsQuery,
} from "@/redux";
const UserPosts = () => {
  const isMobileMode = useSelector(isMobileState);
  const [isDelModalOpen, setIsDelModalOpen] = useModal();
  const [isEditModalOpen, setIsEditModalOpen] = useModal();
  const { data, isSuccess } = useGetUserPostsQuery();
  const editPostMutation = useEditPostMutation();
  const deletePostMutation = useDeletePostMutation();
  const [{ postId, postTitle, postText }, setSelectedPost] = useState({
    postId: "",
    postTitle: "",
    postText: "",
  });
  const handleEditDelPost = (e, post, action) => {
    e.stopPropagation();
    const { id, title, text } = post;
    setSelectedPost({
      postId: id,
      postTitle: title,
      postText: text,
    });
    if (action === "EDIT") setIsEditModalOpen(true);
    if (action === "DELETE") setIsDelModalOpen(true);
  };

  return (
    <StyledPostsContainer>
      <DeletePostModal
        isOpen={isDelModalOpen}
        closeModal={() => setIsDelModalOpen(false)}
        postId={postId}
        deletePostTrigger={deletePostMutation}
      />

      {isEditModalOpen && (
        <EditPostModal
          isOpen={isEditModalOpen}
          closeModal={() => setIsEditModalOpen(false)}
          postId={postId}
          postTitle={postTitle}
          postText={postText}
          mainBtnText={"Save"}
          ModalTitle={"Edit Post"}
          requestTrigger={editPostMutation}
        />
      )}

      <h1>My Posts</h1>
      {isMobileMode ? (
        <UserPostsMobile
          userPostsArr={isSuccess && data.data}
          managePost={handleEditDelPost}
        />
      ) : (
        <UserPostsTable
          userPostsArr={isSuccess && data.data}
          managePost={handleEditDelPost}
        />
      )}
    </StyledPostsContainer>
  );
};

export default UserPosts;
