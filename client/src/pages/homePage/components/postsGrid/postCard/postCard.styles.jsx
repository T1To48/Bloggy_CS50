import { underline } from "@/globalStyles";
import styled from "styled-components";
import { PostThumbnailWrapper } from "@/sharedComponents";
export const StyledPostCard = styled.div`
  padding: 1rem;
  height: 20rem;
  padding: 2rem 2rem 1.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  transition: 0.2s ease;
  &:hover {
    box-shadow: 0px 10px 20px rgba(47, 128, 237, 0.5);
    background-color: rgba(0, 0, 0, 0.1);
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    &:hover {
      background-color: transparent;
      box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.25);
    }
  }
`;
export const StyledPostTitle = styled(PostThumbnailWrapper).attrs({ as: "h3" })`
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  word-break: break-word;
  -webkit-line-clamp: 1;
`;
export const StyledAuthor = styled.p`
  text-align: right;
`;
export const PostText = styled(PostThumbnailWrapper)`
  font-size: ${({ theme }) => theme.fontSize.small.desktop};
  margin: 1.5rem 0;
  -webkit-line-clamp: 4;
  text-align: justify;
  color: ${({ theme }) => theme.color.text};
  height: 40%;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    height: 7rem;
    line-height: 17px;
  }
`;
export const StyledCardFooter = styled.div`
  display: flex;
  font-size: ${({ theme }) => theme.fontSize.xSmall.desktop};
  justify-content: space-between;
  height: 15%;
  p {
    display: flex;
    align-items: center;
  }
  & > p:first-child {
    gap: 0.7rem;
    padding: 0.3rem 0.6rem;
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    background: ${({ theme }) => theme.color.primary};
    color: white;
    svg {
      width: 1.9rem;
    }
  }

  & > :last-child {
    margin-right: 1rem;
  }
`;

export const StyledLine = styled.div`
  ${underline}
`;
