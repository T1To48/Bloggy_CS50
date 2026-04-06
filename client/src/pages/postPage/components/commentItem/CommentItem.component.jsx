import {
  StyledCommentConainer,
  StyledContentWrapper,
} from "./commentItem.styles";

const CommentItem = ({ username, comment_text, created_at }) => {
  return (
    <StyledCommentConainer>
      <StyledContentWrapper>
        <h3>{username}</h3>
        <p>{comment_text}</p>
      </StyledContentWrapper>
      <p>{created_at.slice(0, 10)}</p>
    </StyledCommentConainer>
  );
};

export default CommentItem;
