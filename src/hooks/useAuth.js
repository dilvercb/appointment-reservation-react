import { useContext, useState } from "react";
import { login, register } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const {setIsAuth} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (data) => {
        try {
            setError(null);
            setLoading(true);
            const response = await login(data);
            console.log(response.data);
            localStorage.setItem('jwt', response.data.jwt);
            setIsAuth(true);
            navigate('/', { replace: true });
        } catch (err) {
            if (!err.response) {
                setError('Error de red');
            } else {
                setError('Usuario o contraseña incorrectos');
            }
        } finally {
            setLoading(false);
        }
    };

    return { handleLogin, loading, error };
}

export const useRegister = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const {setIsAuth} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = async (data) => {
        try {
            setError(null);
            setLoading(true);
            const response = await register(data);
            console.log(response.data);
            localStorage.setItem('jwt', response.data.jwt);
            setIsAuth(true);
            navigate('/', { replace: true });
        } catch (err) {
            console.log(err);
            setError('Ocurrió un error.');
        } finally {
            setLoading(false);
        }
    };

    return { handleRegister, loading, error };
}