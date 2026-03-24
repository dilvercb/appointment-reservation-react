import { Field, Form, Formik } from 'formik';
import React, { useContext } from 'react'
import { useSaveAppointment } from '../../hooks/useAppointment';
import Loading from '../Loading';
import ErrorMessage from '../ErrorMessage';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AppointmentForm = ({setShowAppointmentForm,appointmentData}) => {

  const { addAppointment,loading,error } = useSaveAppointment();
  const { isAuth } = useContext(AuthContext);
  const navigate =useNavigate();

    const handleClick = (values) => {

      if(isAuth){
        addAppointment(values);
      }else{
        navigate("/register");
      }
    }

    if (loading) return <Loading/>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className='w-[450px] bg-blue-100 p-4 rounded-2xl'>
          <Formik initialValues={{date:appointmentData.fecha,time:appointmentData.hora,reason:'',idDoctor:appointmentData.doctorId}} onSubmit={handleClick}>
            <Form>
              {error && <ErrorMessage message={error}/>}
              <p className='text-2xl'>Confirmar cita médica</p>
              <p className='p-3'>Por favor, verifique los datos de su cita médica antes de confirmar:</p>
              <div className='flex flex-col text-left px-20'>
                <div>
                  <label>Fecha: </label>
                  <Field type='text' name="date"/>
                </div>
                <div>
                  <label>Hora: </label>
                  <Field type='text' name="time"/>
                </div>
                <div>
                  <label>Motivo: </label>
                  <Field className='bg-white' type='text' name="reason"/>
                </div>
              </div>
              <p className='p-3 font-semibold'>¿Desea confirmar esta cita?</p>
              <button className='bg-blue-500 text-white px-6 py-2 rounded cursor-pointer hover:bg-blue-700 mr-3' type='submit'>ACEPTAR</button>
              <button className='bg-red-500 text-white px-6 py-2 rounded cursor-pointer hover:bg-red-700' type='button' onClick={()=>setShowAppointmentForm(false)}>CANCELAR</button>
            </Form>
          </Formik>
        </div>
    </div>
  )
}

export default AppointmentForm