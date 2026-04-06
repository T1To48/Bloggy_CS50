import CommentItem from "../commentItem/CommentItem.component";
import { StyledContainer } from "./comments.styles";
import NoCommentsBanner from "./NoCommentsBanner.component";
const Comments = ({ commentsArr }) => {
  return (
    <StyledContainer>
      {!commentsArr.length ? (
        <NoCommentsBanner />
      ) : (
        commentsArr.map((comment) => (
          <CommentItem {...comment} key={comment.id} />
        ))
      )}
    </StyledContainer>
  );
};

export default Comments;
