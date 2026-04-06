import PostCard from "./postCard/PostCard.component";
import { StyledPostsGrid } from "./postsGrid.styles";

const PostsGrid = ({ posts }) => {
  return (
    <StyledPostsGrid>
      {posts.map((post) => {
        const commentsCount = post.comments_count;
        return (
          <PostCard
            key={post.id}
            {...post}
            commentsCount={commentsCount}
          />
        );
      })}
    </StyledPostsGrid>
  );
};

export default PostsGrid;
