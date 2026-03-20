import React, { useEffect } from 'react'
import { useSpecialties } from '../../hooks/specialtyHooks';
import { Link } from 'react-router-dom';
import Loading from '../Loading';

const SpecialtiesList = ({activeSpecialties}) => {

  return (
    <div className="max-w-[800px] w-full mx-auto px-4">
      {activeSpecialties?.length > 0 ? (
        activeSpecialties.map(element => (
          <Link
            to={`/specialty/${element.id}`}
            key={element.id}
            className='p-4 m-2 inline-block w-60 cursor-pointer text-center
                 rounded-xl border border-cyan-200
                bg-white text-cyan-900
                transition-all duration-200
                font-semibold
                hover:bg-cyan-600 hover:text-white
                hover:shadow-lg hover:-translate-y-1'
          >
            {element.name}
          </Link>
        ))
      ) : (
        <p className='mt-5'>No hay datos disponibles.</p>
      )}
    </div>
  )
}

export default SpecialtiesList