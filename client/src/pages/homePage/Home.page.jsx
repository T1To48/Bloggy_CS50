import { useState, useEffect } from "react";
import { StyledContainer, StyledTopWrapper } from "./home.styles";
import { PostModal as NewPostModal } from "@/sharedComponents";
import { CreatePostBtn, PostsGrid, SortDropdown } from "./components";
import { useIsUserLoggedIn, useModal } from "@/customHooks";
import { useCreatePostMutation, useGetPostsListQuery } from "@/redux";
import { SORTING_DROPDOWN, SORTING_OPTIONS } from "@/utils";
import { useSearchParams } from "react-router";

const [DEFAULT_SELECTED_ITEM, _] = SORTING_DROPDOWN;
const { newest, comments, random } = SORTING_OPTIONS;

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortingQuery = searchParams.get("sortby");
  const [isModalOpen, setIsModalOpen] = useModal();
  const createPostMutation = useCreatePostMutation();
  const [selectedItem, setSelectedItem] = useState(
    sortingQuery || DEFAULT_SELECTED_ITEM
  );
  const { isSuccess, data, refetch } = useGetPostsListQuery(selectedItem);
  useIsUserLoggedIn();
  useEffect(() => {
    if (sortingQuery !== comments && sortingQuery !== random) {
      setSearchParams("");
      setSelectedItem(newest);
    }
  }, []);

  return (
    <StyledContainer>
      <NewPostModal
        requestTrigger={createPostMutation}
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        mainBtnText={"Share"}
        ModalTitle={"New Post"}
      />
      <StyledTopWrapper>
        <SortDropdown
          refetchPosts={refetch}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          setSearchParams={setSearchParams}
          sortingQuery={sortingQuery}
        />
        <CreatePostBtn onClick={() => setIsModalOpen(true)} />
      </StyledTopWrapper>
      <PostsGrid posts={isSuccess ? data.data : []} />
    </StyledContainer>
  );
};

export default Home;
