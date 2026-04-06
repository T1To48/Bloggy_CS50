import { css } from "styled-components";

const underline = css`
  position: relative;
  &::before {
    content: "";
    position: absolute;
    background: ${({ theme }) => theme.color.primary};
    height: 1.5px;
    transition: width 0.3s ease-out, left 0.3s ease-out;
    transform: translateX(-50%);
    width: 100%;
    left: 50%;
    bottom: -4px;
  }
`;

export default underline;
