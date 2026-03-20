import React, { useState } from 'react'
import ScheduleForm from './ScheduleForm';
import { useSchedule } from '../../hooks/useSchedule';
import Loading from '../Loading';
import { formatDayToSpanish } from '../../utils/formatters';

const SchedulesList = ({schedule}) => {
    
  return (
    <div>
        {schedule?.length > 0 ? (
        <div className="border border-gray-400 rounded overflow-hidden m-auto inline-block">
          <table className='w-full'>
            <thead className='bg-green-700 text-white'>
              <tr>
                <th className='p-3'>DIA</th>
                <th className='p-3'>HORA INICIO</th>
                <th className='p-3'>HORA FIN</th>
              </tr>
            </thead>
            <tbody className='bg-green-50'>
              {schedule.map(element => (
                <tr key={element.id}>
                  <td className='p-1'>{formatDayToSpanish(element.dayOfWeek)}</td>
                  <td className='p-1'>{element.startTime.slice(0,5)}</td>
                  <td className='p-1'>{element.endTime.slice(0,5)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        ) : (
          <p className='mt-8 mb-8'>No hay horarios disponibles.</p>
        )}
    </div>
  )
}

export default SchedulesList