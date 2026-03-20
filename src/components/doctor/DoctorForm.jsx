import { Field, Form, Formik } from 'formik'
import React from 'react'
import { createDoctorSchema,updateDoctorSchema } from '../../utils/validationSchema'
import { ErrorMessage as FormikError } from 'formik'
import { useSpecialties } from '../../hooks/specialtyHooks'
import ErrorMessage from '../ErrorMessage'
import Loading from '../Loading'

const DoctorForm = ({onSubmit,onClose,doctor,error,loadingDoctor}) => {
    const { specialties,loading } = useSpecialties();

  return (
    <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/50'>
        <div className="bg-white rounded w-[430px] p-5">
            <Formik
                initialValues={{ 
                    name:doctor?.name ?? '',lastName:doctor?.lastName ?? '',username:doctor?.username ?? '',password:'',licenseNumber:doctor?.licenseNumber ?? '',idSpecialty:doctor?.idSpecialty ?? '',active:doctor?.active ?? true
                }} 
                validationSchema={ doctor ? updateDoctorSchema : createDoctorSchema }
                onSubmit={onSubmit}>
                {({ values, setFieldValue }) => (
                    <Form className='flex flex-col gap-1'>

                        <p className='text-2xl mb-2'>{doctor ? 'Editar':'Agregar'} doctor</p>
                        <ErrorMessage message={error}/>

                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="name">Nombre:</label>
                                <Field size={26} className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                    text-gray-700 placeholder-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                    type="text" name="name" id="name"/>
                            </div>
                            <FormikError name="name" component="span" className='text-sm text-red-500'/>
                        </div>
                        
                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="lastName">Apellido:</label>
                                <Field size={26} className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                text-gray-700 placeholder-gray-400
                                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                type="text" name="lastName" id="lastName"/>
                            </div>
                            <FormikError name="lastName" component="span" className='text-sm text-red-500'/>
                        </div>                     

                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="username">Email:</label>
                                <Field size={26} className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                    text-gray-700 placeholder-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                    type="text" name="username" id="username"/>
                            </div>
                            <FormikError name="username" component="span" className='text-sm text-red-500'/>
                        </div>

                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="password">{doctor? 'Nueva ':null}Contraseña:</label>
                                <Field size={26} className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                    text-gray-700 placeholder-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    type="text" name="password" id="password"/>
                            </div>
                            <FormikError name="password" component="span" className='text-sm text-red-500'/>
                        </div>                        

                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="licenseNumber">Número de Licencia:</label>
                                <Field size={23} className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                    text-gray-700 placeholder-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                                    type="text" name="licenseNumber" id="licenseNumber"/>
                            </div>
                            <FormikError name="licenseNumber" component="span" className='text-sm text-red-500'/>
                        </div>                        

                        <div className='flex flex-col'>
                            <div className='flex justify-between'>
                                <label className='text-gray-700 font-medium p-1' htmlFor="idSpecialty">Especialidad:</label>
                                {loading ? <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin m-auto"></div> : <Field className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                                    text-gray-700 placeholder-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"  
                                    as="select" name="idSpecialty" id="idSpecialty">
                                    <option value="">Seleccione una especialidad</option>
                                    {specialties.map((s) => (
                                        <option key={s.id} value={s.id}>
                                        {s.name}
                                        </option>
                                    ))}
                                </Field>}
                            </div>
                            <FormikError name="idSpecialty" component="span" className='text-sm text-red-500'/>
                        </div>                        

                        <div className='flex justify-between'>
                            <label className='text-gray-700 font-medium p-1' htmlFor="active">Estado:</label>
                            <div className='w-60 p-1'>
                                <label className="inline-flex items-center mr-4">
                                    <input
                                        type="radio"
                                        name="active"
                                        checked={values.active === true}
                                        onChange={() => setFieldValue('active', true)}
                                    />
                                    Activo
                                </label>
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        name="active"
                                        checked={values.active === false}
                                        onChange={() => setFieldValue('active', false)}
                                    />
                                    Inactivo
                                </label>
                            </div>
                        </div>

                        <div>
                            <button className={`
                                ${doctor ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}
                            text-white font-semibold py-2 px-6 rounded-xl 
                                active:scale-95 
                                transition-all duration-300 ease-in-out 
                                shadow-md hover:shadow-xl 
                                mt-6 cursor-pointer mr-3
                                `}type="submit">
                                    {doctor?'Editar':'Guardar'}
                            </button>
                            <button className='bg-red-600 text-white font-semibold py-2 px-6 rounded-xl 
                                hover:bg-red-700 active:scale-95 
                                transition-all duration-300 ease-in-out 
                                shadow-md hover:shadow-xl 
                                cursor-pointer' onClick={onClose} type='button'>
                                Cerrar
                            </button> 
                        </div>               
                    </Form>
                 )}
            </Formik>
        </div>
        {loadingDoctor && <Loading />}
    </div>
  )
}

export default DoctorForm