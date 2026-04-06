import styled from "styled-components";

export const StyledCommentConainer = styled.div`
  text-align: left;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  background: rgba(0, 0, 0, 0.3);
  > p {
    padding: 0 2rem 1rem;
    font-size: ${({ theme }) => theme.fontSize.xSmall.desktop};
  }
`;
export const StyledContentWrapper = styled.div`
  padding: 2rem;
  padding-bottom: 1rem;
  h3 {
    font-size: ${({ theme }) => theme.fontSize.small.desktop};
    color: ${({ theme }) => theme.color.primary};
    margin-bottom: 0.3rem;
  }
  p {
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    word-break: break-word;
  }
`;
