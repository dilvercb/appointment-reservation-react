import { Field, Form, Formik } from 'formik';
import React from 'react'
import ErrorMessage from '../ErrorMessage';

const ScheduleForm = ({onSubmit,errorCreate,onClose}) => {

    const initialValues = {
    schedule: {
        monday: { enabled: false, start: "", end: "" },
        tuesday: { enabled: false, start: "", end: "" },
        wednesday: { enabled: false, start: "", end: "" },
        thursday: { enabled: false, start: "", end: "" },
        friday: { enabled: false, start: "", end: "" },
    }
    };

    const days = [
    { key: "monday", label: "Lunes" },
    { key: "tuesday", label: "Martes" },
    { key: "wednesday", label: "Miércoles" },
    { key: "thursday", label: "Jueves" },
    { key: "friday", label: "Viernes" },
    ];

  return (
    <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/50'>
        <div className="bg-white rounded w-[600px] pb-4 pt-5 px-4 relative">
            <ErrorMessage message={errorCreate}/>
            <Formik initialValues={initialValues} onSubmit={onSubmit}>
            {({ values }) => (
                <Form className='w-full'>
                <table className='bg-amber-200 w-full mt-2'>
                    <thead>
                    <tr>
                        <th className='py-2'>DIA</th>
                        <th className='py-2'>HORA INICIO</th>
                        <th className='py-2'>HORA FIN</th>
                    </tr>
                    </thead>
                    <tbody>
                    {days.map(day => (
                        <tr key={day.key}>
                            <td>
                                <label className={`w-20 m-auto text-left flex items-center gap-4 pb-2 ${
                                    !values.schedule[day.key].enabled ? 'text-gray-500' : 'text-black'
                                }`}>
                                    <Field
                                        type="checkbox"
                                        name={`schedule.${day.key}.enabled`}              
                                    />
                                    {day.label}
                                </label>
                            </td>
                            <td>
                                {values.schedule[day.key].enabled && 
                                <Field
                                    as="select"
                                    name={`schedule.${day.key}.start`}
                                
                                >
                                    <option value="">--</option>
                                    {Array.from({ length: 11 }, (_, i) => {
                                    const hour = i + 8;
                                    const hourString = String(hour).padStart(2, "0");
                                    return <option key={hour} value={`${hourString}:00`}>{hour}:00</option>;
                                    })}
                                </Field>
                                }
                            </td>
                            <td>
                                {values.schedule[day.key].enabled && 
                                <Field
                                    as="select"
                                    name={`schedule.${day.key}.end`}
                                
                                >
                                    <option value="">--</option>
                                    {Array.from({ length: 11 }, (_, i) => {
                                    const hour = i + 8;
                                    const hourString = String(hour).padStart(2, "0");
                                    return <option key={hour} value={`${hourString}:00`}>{hour}:00</option>;
                                    })}
                                </Field>
                                }
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <button className='bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl 
                    hover:bg-blue-700 active:scale-95 
                    transition-all duration-300 ease-in-out 
                    shadow-md hover:shadow-xl 
                    mx-auto mt-6 cursor-pointer' type="submit">Guardar</button>
                <button type='button' onClick={onClose} 
                    className="bg-red-600 text-white font-semibold py-3 px-6 rounded-xl 
                    hover:bg-red-700 active:scale-95 
                    transition-all duration-300 ease-in-out 
                    shadow-md hover:shadow-xl 
                    mx-auto mt-6 cursor-pointer ml-3">
                    Cerrar
                </button>
                </Form>
            )}
            </Formik>
        </div>
    </div>
  )
}

export default ScheduleForm