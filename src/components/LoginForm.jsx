import { ErrorMessage as FormikError, Field, Form, Formik } from 'formik'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { loginSchema } from '../utils/validationSchema';
import { useLogin } from '../hooks/useAuth';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';

const LoginForm = () => {

    const { handleLogin,loading,error } = useLogin();

    const handleClick = (values) => {
        handleLogin(values);
    };

  return (
    <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={loginSchema}
        onSubmit={handleClick}
    >
        <Form className='bg-gray-300 w-90 m-auto flex flex-col p-5 mt-4 gap-3'>
           <h1 className="text-2xl mb-2">
                Accede a tu cuenta
            </h1>
            {error && <ErrorMessage message={error}/>}

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="username">
                        Email:
                    </label>
                    <Field
                        id="username"
                        name="username"
                        size={25}
                        type="email"
                        placeholder="ejemplo@correo.com"
                        className="bg-white py-1 px-2 rounded"
                    />
                </div>
                <FormikError name="username" component="span" className='text-sm text-red-500'/>
            </div>
  
            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="password">
                        Password:
                    </label>
                    <Field
                        id="password"
                        name="password"
                        size={25}
                        type="password"
                        className="bg-white py-1 px-2"
                        placeholder="******"
                    />
                </div>
                <FormikError name="password" component="span" className='text-sm text-red-500 mt-1'/>
            </div>

            <button className='bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl 
                hover:bg-blue-700 active:scale-95 
                transition-all duration-300 ease-in-out 
                shadow-md hover:shadow-xl cursor-pointer block w-full' 
                type='submit'>Iniciar sesión</button>
            <Link
                to="/register"
                className="text-black border-2 hover:bg-gray-400 border-gray-400 font-semibold py-2 px-6 rounded-xl
                cursor-pointer block w-full"
            >
                Registrarse
            </Link>

            {loading && <Loading/>}
        </Form>
    </Formik>
  )
}

export default LoginForm