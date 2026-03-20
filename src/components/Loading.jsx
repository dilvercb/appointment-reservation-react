import React from 'react'

const Loading = () => {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-white/50">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  )
}

export default Loading