import { NoCommentsImg } from "@/assets";
import { StyledNoCommentsBanner } from "./comments.styles";

const NoCommentsBanner = () => {
  return (
    <StyledNoCommentsBanner>
      <img src={NoCommentsImg} />
      <h3>No comments yet</h3>
      <p>Be the first to comment.</p>
    </StyledNoCommentsBanner>
  );
};

export default NoCommentsBanner;
