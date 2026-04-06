import { useEffect } from "react";
import { useNavigate } from "react-router";

const RedirectUndefinedRoute = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/");
  }, []);
  return null;
};

export default RedirectUndefinedRoute;
