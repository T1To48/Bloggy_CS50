import { ChatBubbleOvalLeftIcon } from "@heroicons/react/24/solid";
import {
  StyledPostCard,
  StyledPostTitle,
  StyledAuthor,
  PostText,
  StyledCardFooter,
  StyledLine,
} from "./postCard.styles";
import { useNavigate } from "react-router";
const PostCard = ({ title, author, text, date, commentsCount, id }) => {
  const navigate = useNavigate();
  return (
    <StyledPostCard onClick={() => navigate("/post/" + id)}>
      <StyledPostTitle>{title}</StyledPostTitle>
      <StyledAuthor>
        By <b>{author}</b>
      </StyledAuthor>
      <StyledLine />
      <PostText>{text}</PostText>
      <StyledCardFooter>
        <p>
          {commentsCount} <ChatBubbleOvalLeftIcon />
        </p>
        <p>{date}</p>
      </StyledCardFooter>
    </StyledPostCard>
  );
};

export default PostCard;
