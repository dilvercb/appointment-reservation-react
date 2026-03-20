import { jwtDecode } from "jwt-decode";

export const getToken = () => {
  return localStorage.getItem('jwt');
};

export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;
  
  return !isTokenExpired();
};

export const isTokenExpired = () => {
  const decoded = decodeToken();

  if (!decoded?.exp) return true;

  return decoded.exp * 1000 < Date.now();
};

export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Error al decodificar token:", error);
    return null;
  }
};

export const getUserRole = () => {
  const decodedToken  = decodeToken();
  return decodedToken?.authorities.split(',') || [];
};

export const getUserName = () => {
  const decodedToken = decodeToken();
  return decodedToken?.sub || null;
};