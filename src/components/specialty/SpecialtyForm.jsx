import { Field, Form, Formik } from 'formik'
import { ErrorMessage as FormikError } from 'formik'
import React from 'react'
import { useUpdateSpecialty } from '../../hooks/specialtyHooks' 
import Loading from '../Loading'
import ErrorMessage from '../ErrorMessage'
import { specialtySchema } from '../../utils/validationSchema'

const SpecialtyForm = ({specialty,setShowSpecialtyForm, onCreate,onUpdate,error,loading,setError}) => {

  const handleSubmit = (values) => {
    if(specialty){
      onUpdate(values);
    }else{
      onCreate(values)
    }
  }

  return (
    <>
      <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/50'>
        <div className="bg-white rounded w-[500px] p-3">
          <Formik 
            initialValues={{ 
              name:specialty?.name ?? '',
              active: specialty?.active ?? true 
            }} 
            validationSchema={specialtySchema}
            onSubmit={handleSubmit}>
            {({ values, setFieldValue }) => (
              <Form>
                <p className='text-2xl mb-2'>{specialty? 'Editar':'Agregar'} especialidad</p>
                <ErrorMessage message={error}/>
                <div className='flex flex-col'>
                  <div className='mb-3'>
                    <label className='text-gray-700 font-medium mr-3' htmlFor="name">Nombre:</label>
                    <Field type="text" name="name" id="name" className="px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                  text-gray-700 placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"/>  
                  </div>
                     <FormikError name="name" component="span" className='text-sm text-red-500'/>
                  <div>
                    <label className='text-gray-700 font-medium mr-3' htmlFor="active">Estado:</label>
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
                <button 
                  type="submit" 
                  className={`
                    ${specialty ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}
                  text-white font-semibold py-2 px-6 rounded-xl 
                    active:scale-95 
                    transition-all duration-300 ease-in-out 
                    shadow-md hover:shadow-xl 
                    mt-6 cursor-pointer mr-3
                    `}>
                  {specialty?'Editar':'Guardar'}
                </button>
                <button type='button' className='bg-red-600 text-white font-semibold py-2 px-6 rounded-xl 
                    hover:bg-red-700 active:scale-95 
                    transition-all duration-300 ease-in-out 
                    shadow-md hover:shadow-xl 
                    mt-6 cursor-pointer' onClick={() => {setShowSpecialtyForm(false);setError(null)}}>
                  Cerrar
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
      {loading && <Loading />}
    </>
  )
}

export default SpecialtyForm