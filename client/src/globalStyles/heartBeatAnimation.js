import { keyframes, css } from "styled-components";
const heartBeatKeyFrames = keyframes`
  0% { transform: scale(1);}
  14% { transform: scale(1.1);}
  28% { transform: scale(1);}
  42% { transform: scale(1.1);}
  70% { transform: scale(1);}
`;
const heartBeatAimation = css`
  animation: ${heartBeatKeyFrames} 2.2s infinite ease-in-out;
`;
export default heartBeatAimation;
