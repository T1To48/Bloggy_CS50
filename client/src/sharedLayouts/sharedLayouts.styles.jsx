import styled from "styled-components";

export const StyledPageContentWrapper = styled.main`
  max-width: ${({ theme }) => theme.siteMaxWidth.desktop};
  min-height: 80vh;
  margin: ${({ $isHomePage }) =>
    $isHomePage ? "12rem auto" : "12rem auto 4rem"};

  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    max-width: ${({ theme }) => theme.siteMaxWidth.mobile};
    min-height: initial;
    margin: ${({ $isPostPage }) =>
      $isPostPage ? "10rem 0 5rem" : "10rem 1.2rem"};
  }
`;
