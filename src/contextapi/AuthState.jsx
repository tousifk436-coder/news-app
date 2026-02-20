import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const authContext = createContext();

function AuthState({ children }) {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(
    JSON.parse(localStorage.getItem("isLogin")) || false
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("allUser")) || []
  );

  const signupFun = (auth) => {
    const existUser = user.find((obj) => obj.email == auth.email);
    if (existUser) {
      toast.error("Your account already exists!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      return;
    }
    setUser([...user, auth]);
    localStorage.setItem("allUser", JSON.stringify([...user, auth]));
    toast.success("Your account created successfully!", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
    navigate("/login");
  };

  const loginFun = (auth) => {
    const existUser = user.find(
      (elm) => elm.email == auth.email && elm.password == auth.password
    );
    console.log(existUser);
    if (!existUser) {
      toast.error("Invalid email or password!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      return;
    }

    setIsLogin(true);
    localStorage.setItem("isLogin", JSON.stringify(true));
    toast.success("You are logged IN!", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
    navigate("/");
  };

  return (
    <authContext.Provider
      value={{ user, setUser, signupFun, loginFun, isLogin, setIsLogin }}
    >
      {children}
    </authContext.Provider>
  );
}

export default AuthState;

export const useAuthState = () => useContext(authContext);
