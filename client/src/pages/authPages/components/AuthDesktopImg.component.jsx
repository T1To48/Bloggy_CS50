import { LoginIMG,RegisterIMG } from "@/assets/index";
import { StyledImgWrapper } from "../authPages.styles";
const AuthPageDesktopImg = ({ isMobile, height }) => {
  if (isMobile) return null;
  return (
    <StyledImgWrapper $imgHeight={height}>
      <img src={height==="45vh"?RegisterIMG:LoginIMG} />
    </StyledImgWrapper>
  );
};

export default AuthPageDesktopImg;
