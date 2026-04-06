import { underline } from "@/globalStyles";
import styled from "styled-components";
import { PostThumbnailWrapper } from "@/sharedComponents";
export const StyledPostsContainer = styled.div`
  h1 {
    font-size: ${({ theme }) => theme.fontSize.xLarge.desktop};
    margin-bottom: 3rem;
    ${underline};
  }
`;
export const StyledTable = styled.table`
  width: 100%;
  font-size: ${({ theme }) => theme.fontSize.medium.desktop};
  text-align: center;
  border-collapse: collapse;
  tr:nth-child(even) {
    background: rgba(0, 0, 0, 0.1);
  }
  tr {
    background: rgba(0, 0, 0, 0.25);
    &:hover {
      cursor: pointer;
      background: rgba(5, 0, 0, 0.4);
    }
    td {
      padding: 1rem;
    }
    td:nth-child(1) {
      width: 10%;
    }
    td:nth-child(2) {
      width: 20%;
    }
    td:nth-child(3) {
      padding: 2rem;
      width: 45%;
    }
    td:nth-child(4) {
      width: 15%;
    }
    td:nth-child(5) {
      div {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1.5rem;
        div:first-child {
          color: green;
          :hover {
            color: darkgreen;
          }
        }
        div:last-child {
          color: red;
          :hover {
            color: darkred;
          }
        }
      }
      svg {
        width: 3rem;
        cursor: pointer;
        transition: 0.3s ease;
        background-color: inherit;
      }
    }
  }

  th {
    padding: 1.2rem 0;
    background: ${({ theme }) => theme.color.primary};
  }
`;

export const StyledTitleWrapper = styled(PostThumbnailWrapper)`
  word-break: break-word;
`;

export const StyledTextWrapper = styled(PostThumbnailWrapper)`
  text-align: justify;
  word-wrap: break-word;
  overflow-wrap: break-word;
  word-break: break-word;
`;
