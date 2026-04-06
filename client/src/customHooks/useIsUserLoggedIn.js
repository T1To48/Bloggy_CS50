import { useIsLoggedInQuery } from "@/redux";
import { useDispatch } from "react-redux";
import { isUserLoggedIn } from "@/redux";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { REGISTER, LOGIN } from "@/utils";

const useIsUserLoggedIn = () => {
  const navigate = useNavigate();
  const location = useLocation().pathname;
  const { isSuccess, isError } = useIsLoggedInQuery();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSuccess) {
      dispatch(isUserLoggedIn(true));
      if (location === REGISTER || location === LOGIN) {
        navigate("/");
      }
    }
    if (isError) {
      dispatch(isUserLoggedIn(false));
      if (location !== REGISTER && location !== LOGIN) {
        navigate("/login");
      }
    }
  }, [isSuccess, isError, dispatch, navigate, location]);

  return {};
};

export default useIsUserLoggedIn;
