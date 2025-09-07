import React from 'react'

const MainDashboard = () => {
  return (
    <div className='h-full w-full bg-green-50'>
        <div className='h-24 w-full flex justify-between'>
             <div className='h-full w-1/2'>
                <h1 className='text-4xl px-3 py-1 text-white'>Dashboard</h1>
             </div>
             <div className='h-full w-1/4 bg-red-300'></div>
          </div>
    </div>
  )
}

export default MainDashboard