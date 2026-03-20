import { createContext, useEffect, useState } from "react";
import { isAuthenticated } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [ isAuth,setIsAuth ] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsAuth(isAuthenticated());
  }, []);

  const logout = () => {
    localStorage.removeItem('jwt');
    setIsAuth(false);
    navigate("/", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ isAuth,setIsAuth,logout }}>
      {children}
    </AuthContext.Provider>
  );
};
