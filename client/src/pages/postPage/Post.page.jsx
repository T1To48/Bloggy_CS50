import { ChatBubbleOvalLeftIcon } from "@heroicons/react/24/solid";
import { Comments, NewCommentModal } from "./components";
import { PlusIcon } from "@heroicons/react/24/outline";
import {
  StyledContainer,
  StyledPostTitle,
  StyledPostAuthor,
  StyledText,
  StyledBottom,
} from "./post.styles";
import { useModal } from "@/customHooks";
import { useGetPostQuery } from "@/redux";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";

const Post = () => {
  const navigate = useNavigate();
  const params = useParams();
  const postId = params.postId;
  const [isModalOpen, setIsModalOpen] = useModal();
  const { isSuccess, data, isError } = useGetPostQuery(postId);

  useEffect(() => {
    if (isError) navigate("/");
  }, [isError, navigate]);

  const { post, comments } = isSuccess && data.data;
  const { title, author, text, comments_count, created_at } = isSuccess && post;
  if (isSuccess)
    return (
      <>
        <NewCommentModal
          isOpen={isModalOpen}
          closeModal={() => setIsModalOpen(false)}
          postId={postId}
        />
        <StyledContainer>
          <StyledPostTitle>{title}</StyledPostTitle>
          <StyledPostAuthor>
            <b>by</b> <span>{author}</span>
          </StyledPostAuthor>
          <StyledText>{text}</StyledText>

          <StyledBottom>
            <p>
              {comments_count} <ChatBubbleOvalLeftIcon />
            </p>
            <p onClick={() => setIsModalOpen(true)}>
              <PlusIcon /> New Comment
            </p>
            <p>{created_at.slice(0, 10)}</p>
          </StyledBottom>

          <Comments commentsArr={comments} />
        </StyledContainer>
      </>
    );
};

export default Post;
