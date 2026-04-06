import styled from "styled-components";

const Button = styled.button`
  border: none;
  background: ${({ theme }) => theme.color.primary};
  color: white;
  font-weight: ${({ theme }) => theme.fontWeight.semiBold};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  padding: 1rem 0;
  transition: 0.2s ease;
  &:hover {
    background: ${({ theme }) => theme.color.hover};
  }
`;
export default Button;
