import { heartBeatAimation, underline } from "@/globalStyles";
import styled from "styled-components";

export const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const StyledPostTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSize.xLarge.desktop};
  width: 80%;
  padding: 0.5rem 2rem;
  ${underline};
  word-break: break-word;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    font-size: ${({ theme }) => theme.fontSize.xLarge.mobile};
  }
`;

export const StyledPostAuthor = styled.p`
  font-size: ${({ theme }) => theme.fontSize.small.desktop};
  padding: 1rem 0 3rem;
  text-transform: capitalize;
`;

export const StyledText = styled.div`
  font-size: ${({ theme }) => theme.fontSize.large.desktop};
  text-align: justify;
  line-height: 4.5rem;
  letter-spacing: 0.5px;
  padding: 2rem 4rem;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: -20px -20px 60px #e3e4e4, 20px 20px 60px #e3e4e4,
    20px 20px 60px #ffffff;
  word-wrap: break-word;
  overflow-wrap: break-word;
  word-break: break-word;
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    line-height: 3rem;
    font-size: ${({ theme }) => theme.fontSize.large.mobile};
    border-radius: 0;
    width: 100%;
    padding: 2rem;
    letter-spacing: initial;
  }
`;
export const StyledBottom = styled.div`
  align-self: self-start;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  width: 100%;
  font-size: ${({ theme }) => theme.fontSize.small.desktop};
  padding: 4rem 2rem;
  p {
    display: flex;
    align-items: center;
    font-size: ${({ theme }) => theme.fontSize.medium.desktop};
    padding: 0.7rem 1rem;
    border-radius: ${({ theme }) => theme.borderRadius.medium};
    background: ${({ theme }) => theme.color.primary};
    color: white;
    font-weight: ${({ theme }) => theme.fontWeight.semiBold};
    svg {
      width: 2.5rem;
    }
  }
  & > p:first-child {
    gap: 0.7rem;
  }

  & p:nth-child(2) {
    ${heartBeatAimation};
    gap: 0.7rem;
    padding: 0.7rem 1.2rem;
    cursor: pointer;
    svg {
      stroke-width: 3px;
    }
  }
  & > p:last-child {
    letter-spacing: 0.5px;
  }
  @media (max-width: ${({ theme }) => theme.siteMaxWidth.mobile}) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 2rem;
    p {
      justify-content: center;
      padding: 1rem;
    }
    & > p:first-child {
      grid-column: 1 / span 1;
      grid-row: 1 / span 1;
    }
    & p:nth-child(2) {
      grid-column: 1 / span 2;
      grid-row: 2 / span 1;
      padding: 1.2rem;
    }
    & > p:last-child {
      grid-column: 2 / span 1;
      grid-row: 1 / span 1;
    }
  }
`;
