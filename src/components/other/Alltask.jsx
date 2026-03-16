import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

function Alltask() {
  const authData=useContext(AuthContext);
  console.log(authData.employees)
  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded '>
      <div className='bg-red-400  mb-2 py-2 px-4 flex justify-between rounded'>
        <h2 className='w-1/5 '>Employee Name</h2>
        <h3 className='w-1/5 '>New Task</h3>
        <h5 className='w-1/5 '>Active Task</h5>
        <h5 className='w-1/5 '>Completed</h5>
        <h5 className='w-1/5 '>Failed</h5>
      </div>
      <div className=''>
        {authData.employees.map(function(elem){
        return <div className=' mb-2 py-2 px-4 flex justify-between rounded'>
        <h2 className='w-1/5 text-lg font-medium '>{elem.firstname}</h2>
        <h3 className='w-1/5 text-blue-500'>{elem.taskStats.newTaskCount}</h3>
        <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskStats.activeCount}</h5>
        <h5 className='text-lg font-medium w-1/5 text-green-800'>{elem.taskStats.completedCount}</h5>
        <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskStats.failedCount}</h5>
      </div>
      })}
      </div>
      
    </div>
  )
}

export default Alltask