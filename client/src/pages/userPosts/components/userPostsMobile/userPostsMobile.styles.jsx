import styled from "styled-components";
export const StyledPostsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;
export const StyledPostCard = styled.div`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontSize.medium.mobile};
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.25);
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  height: 15rem;
  overflow: hidden;
  svg {
    width: 3rem;
    stroke-width: 2px;
  }
`;
export const StyledPostNumber = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSize.large.mobile};
  background-color: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.background};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  height: 100%;
  min-width: 2rem;
  padding: 0.3rem;
`;

export const StyledContextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem;
  height: 100%;
  width: 90%;
  h3 {
    font-size: ${({ theme }) => theme.fontSize.medium.mobile};
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  > p {
    text-align: left;
    height: 35%;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    text-overflow: ellipsis;
    @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
      line-height: 17px;
    }
  }
`;
export const StyledPostTitleWrapper = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
  height: 25%;
`;
export const StyledBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 35%;
  margin-top: 0.2rem;
  p {
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    background: ${({ theme }) => theme.color.primary};
    color: white;
    font-weight: ${({ theme }) => theme.fontWeight.semiBold};
    padding: 0.7rem;
  }
  svg:first-child {
    color: green;
    margin-right: 0.4rem;
  }
  svg:last-child {
    color: red;
  }
`;
