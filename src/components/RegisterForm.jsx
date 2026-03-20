import { ErrorMessage as FormikError, Field, Form, Formik } from 'formik'
import React from 'react'
import { registerSchema } from '../utils/validationSchema';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useAuth';
import ErrorMessage from './ErrorMessage';
import Loading from './Loading';

const RegisterForm = () => {

    const { handleRegister,loading,error } = useRegister();

    const handleClick = (values) => {
        console.log(values);
        handleRegister(values);
    }

  return (
    <Formik
        initialValues={{ name:'',lastName:'',username:'',password:'',dateOfBirth:'',medicalHistory:'',phone:''}}
        validationSchema={registerSchema}
        onSubmit={handleClick}
    >
        <Form className='bg-gray-300 w-96 m-auto flex flex-col p-5 mt-4 gap-3'>
            <h1 className='text-2xl mb-2'>Crear cuenta</h1>
             {error && <ErrorMessage message={error}/>}

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="name">Nombre:</label>
                    <Field size={25} className='bg-white py-1 px-2 rounded' id="name" name="name" type="text" placeholder="Ingrese su nombre:"/>
                </div>
                <FormikError name="name" component="span" className='text-sm text-red-500'/>
            </div>

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="lastName">Apellido:</label>
                    <Field size={25} className='bg-white py-1 px-2 rounded' id="lastName" name="lastName" type="text" placeholder="Ingrese su apellido:"/>
                </div>
                <FormikError name="lastName" component="span" className='text-sm text-red-500'/>
            </div>

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="username">Email:</label>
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

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="dateOfBirth">Fecha de nacimiento:</label>
                    <Field size={25} type="date" id="dateOfBirth" className='bg-white py-1 px-2' name="dateOfBirth"/>    
                </div>
                <FormikError name="dateOfBirth" component="span" className='text-sm text-red-500'/>
            </div>

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="phone">Teléfono:</label>
                    <Field size={25} type="text" id="phone" className='bg-white py-1 px-2' name="phone" placeholder="123 456 789"/>    
                </div>
                <FormikError name="phone" component="span" className='text-sm text-red-500'/>
            </div>

            <div className="flex flex-col">
                <div className='flex justify-between'>
                    <label className='font-semibold text-gray-700 p-1' htmlFor="medicalHistory">Historial médico:</label>
                    <Field size={20} type="text" id="medicalHistory" className='bg-white py-1 px-2' name="medicalHistory"/>    
                </div>
                <FormikError name="phone" component="span" className='text-sm text-red-500'/>
            </div>
         
            <button className='bg-green-600 text-white font-semibold py-2 px-6 rounded-xl 
                hover:bg-green-700 active:scale-95 
                transition-all duration-300 ease-in-out 
                shadow-md hover:shadow-xl cursor-pointer block w-full' type='submit'>Registrarse</button>

            <Link
                to="/login"
                className="text-black border-2 hover:bg-gray-400 border-gray-400 font-semibold py-2 px-6 rounded-xl
                cursor-pointer block w-full"
            >
                Ir a login
            </Link>

            {loading && <Loading/>}
        </Form>
    </Formik>
  )
}

export default RegisterForm