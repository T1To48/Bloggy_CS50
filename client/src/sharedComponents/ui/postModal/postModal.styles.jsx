import { underline } from "@/globalStyles";
import styled from "styled-components";

export const StyledContainer = styled.div`
  height: 80vh;
  width: 45%;
  background-color: ${({ theme }) => theme.color.background};
  text-align: center;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  text-transform: capitalize;
  margin-top: 5rem;
  h3 {
    font-size: ${({ theme }) => theme.fontSize.large.desktop};
    ${underline};
    margin: 3rem;
  }
  form {
    margin: 0 1rem;
    height: 67vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3rem;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    width: 100%;
    border-radius: 0;
    form {
      margin: 0;
    }
  }
`;

export const StyledBtnsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 4rem;
  button {
    padding: 1.5rem 3rem;
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    font-weight: ${({ theme }) => theme.fontWeight.semiBold};
    color: ${({ theme }) => theme.color.text};
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    gap: 6rem;
  }
`;
