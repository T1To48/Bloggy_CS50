import styled from "styled-components";

export const StyledPostsGrid = styled.section`
  display: grid;
  gap: 3rem;
  grid-template-columns: repeat(auto-fit, minmax(30rem, 1fr));
  position: relative;
  top: 7rem;
`;
