import React from 'react'

const ErrorMessage = ({message}) => {

    if (!message) return null;

  return (
    <p className="text-red-700 p-2 font-bold">
      <span className="mr-1">⚠️</span>
      {message}
    </p>
  )
}

export default ErrorMessage