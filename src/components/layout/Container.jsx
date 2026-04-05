import React from 'react'

const Container = ({children}) => {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {children}
      </div>
    </div>
  )
}

export default Container
