import { useNavigate } from "react-router";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import {
  StyledPostsWrapper,
  StyledPostCard,
  StyledPostNumber,
  StyledContextWrapper,
  StyledPostTitleWrapper,
  StyledBottom,
} from "./UserPostsMobile.styles";

const UserPostsMobile = ({ userPostsArr, managePost }) => {
  const navigate = useNavigate();
  if (userPostsArr)
    return (
      <StyledPostsWrapper>
        {userPostsArr.map((post, indx) => {
          const { id, title, text, created_at } = post;
          indx++;
          return (
            <StyledPostCard key={id} onClick={() => navigate("/post/" + id)}>
              <StyledPostNumber>{indx}</StyledPostNumber>
              <StyledContextWrapper>
                <StyledPostTitleWrapper>
                  <h3>{title}</h3>
                </StyledPostTitleWrapper>
                <p>{text}</p>
                <StyledBottom>
                  <p>{created_at.slice(0, 10)}</p>
                  <div>
                    <PencilSquareIcon
                      onClick={(e) => managePost(e, post, "EDIT")}
                    />
                    <TrashIcon onClick={(e) => managePost(e, post, "DELETE")} />
                  </div>
                </StyledBottom>
              </StyledContextWrapper>
            </StyledPostCard>
          );
        })}
      </StyledPostsWrapper>
    );
};

export default UserPostsMobile;
