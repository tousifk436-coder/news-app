import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import News from "./components/News";
import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ErrorPage from "./components/ErrorPage";
import { useAuthState } from "./contextapi/AuthState";
import LoginWrapper from "./components/LoginWrapper";

function App() {
  const { isLogin } = useAuthState();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      navigate("/login");
    }
  }, [isLogin]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <LoginWrapper>
              <News category="top" />
            </LoginWrapper>
          }
        />
        <Route path="/education" element={<News category="education" />} />
        <Route path="/science" element={<News category="science" />} />
        <Route path="/technology" element={<News category="technology" />} />
        <Route path="/business" element={<News category="business" />} />
        <Route path="/health" element={<News category="health" />} />
        <Route path="/sports" element={<News category="sports" />} />
        <Route path="/politics" element={<News category="politics" />} />
        <Route
          path="/entertainment"
          element={<News category="entertainment" />}
        />
        <Route path="/other" element={<News category="other" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
