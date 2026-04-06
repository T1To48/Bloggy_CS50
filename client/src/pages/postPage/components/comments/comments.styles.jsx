import styled from "styled-components";

export const StyledContainer = styled.div`
  width: 60%;
  max-height: 50vh;
  overflow-y: auto;
  padding: 0rem 4rem 5rem;
  display: grid;
  row-gap: 2rem;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    width: 100%;

    padding: 2rem;
  }
`;

export const StyledNoCommentsBanner = styled.div`
  opacity: 0.75;
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  img {
    width: 30%;
  }
`;
