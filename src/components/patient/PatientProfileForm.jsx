import { Field, Form, Formik } from 'formik'
import React from 'react'
import { updatePatientSchema } from '../../utils/validationSchema'
import { ErrorMessage as FormikError } from 'formik'
import ErrorMessage from '../ErrorMessage'

const PatientProfileForm = ({patient,onSubmit,onClose,error}) => {
  return (
    <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/50'> 
        <Formik
            initialValues={{ 
                name:patient.name,
                lastName:patient.lastName,
                username:patient.username,
                password:'',
                dateOfBirth:patient.dateOfBirth,
                phone:patient.phone,
                medicalHistory:patient.medicalHistory}}
            validationSchema={updatePatientSchema}
            onSubmit={onSubmit}
        >
            <Form className='bg-gray-300 w-[400px] flex flex-col p-5 gap-2 rounded'>
                <p className='text-2xl mb-3'>EDITAR PERFIL</p>
                <ErrorMessage message={error}/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="name">Nombre:</label>
                    <Field className='bg-white py-1 px-2'id="name" name="name" placeholder="Nombre:"/>
                </div>
                <FormikError name="name" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="lastName">Apellido:</label>
                    <Field className='bg-white py-1 px-2' id="lastName" name="lastName" placeholder="Apellido:"/>
                </div>
                <FormikError name="lastName" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="username">Email:</label>
                    <Field className='bg-white p-2' id="username" name="username" placeholder="Email:"/>
                </div>
                <FormikError name="username" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="name">Nueva contraseña:</label>
                    <Field className='bg-white p-2' id="password" name="password"/>
                </div>
                <FormikError name="password" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="dateOfBirth">Fecha de nacimiento:</label>
                    <Field type="date" className='bg-white p-2' id="dateOfBirth" name="dateOfBirth"/>
                </div>
                <FormikError name="dateOfBirth" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="phone">Teléfono:</label>
                    <Field className='bg-white p-2' id="phone" name="phone" placeholder="Telefono:"/>
                </div>
                <FormikError name="phone" component="span" className='text-sm text-red-500'/>
                <div className="flex justify-between">
                    <label className='font-semibold text-gray-700 p-1' htmlFor="medicalHistory">Historial médico:</label>
                    <Field className='bg-white p-2' id="medicalHistory" name="medicalHistory" placeholder="Historial médico:"/>
                </div>
                <FormikError name="medicalHistory" component="span" className='text-sm text-red-500'/>
                <button className='bg-green-700 hover:bg-green-800 hover:font-semibold text-white py-2 cursor-pointer' type='submit'>EDITAR</button>
                {/* {loading && <Loading/>} */}
                <button onClick={onClose} className='bg-red-700 hover:bg-red-800 hover:font-semibold text-white py-2 cursor-pointer' type='button'>CANCELAR</button>
            </Form>
        </Formik>
    </div>
  )
}

export default PatientProfileForm