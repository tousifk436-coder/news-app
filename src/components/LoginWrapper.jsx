import React, { useEffect } from "react";
import { useAuthState } from "../contextapi/AuthState";
import { useNavigate } from "react-router-dom";

function LoginWrapper({ children }) {
  const { isLogin } = useAuthState();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      navigate("/login");
      return;
    }
  }, [isLogin]);

  return <>{children}</>;
}

export default LoginWrapper;
