import { underline } from "@/globalStyles";
import styled from "styled-components";

export const StyledContainer = styled.div`
  min-height: 20rem;
  min-width: 30rem;
  background-color: white;
  text-align: center;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  h3 {
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    ${underline};
    margin: 4rem 4rem 6rem;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    margin: 0 2rem;
    h3 {
      font-size: ${({ theme }) => theme.fontSize.large.mobile};
      margin: 3rem 4rem 4rem;
    }
  }
`;

export const StyledBtnsContainer = styled.div`
  button {
    margin: 0 2rem;
    font-size: ${({ theme }) => theme.fontSize.small.desktop};
    color: ${({ theme }) => theme.color.text};
    padding: 1rem 2rem;
  }

  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    button {
      font-size: ${({ theme }) => theme.fontSize.large.mobile};
    }
  }
`;
