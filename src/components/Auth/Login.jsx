import React, { useState } from 'react'

function Login({handleLogin}) {
   const [email,setEmail]=useState('');
   const [password,setPassword]=useState('');
  const submitHandler=(e)=>{
    e.preventDefault();
    handleLogin(email,password)
    setEmail("");
    setPassword("");

  }
 
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl p-20 border-emerald-600'>
        <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col items-center justify-center'>
          <input required className=' text-black outline-none bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xl placeholder:text-gray-400' type="email" placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)} value={email} />
          <input required className='mt-3 text-black outline-none bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xl placeholder:text-gray-400'  type="password" name="" id="" placeholder='enter password' onChange={(e)=>setPassword(e.target.value)} value={password} />
          <button className='mt-5 text-white outline-none  bg-emerald-600 rounded-full py-3 px-5 text-xl cursor-pointer' >Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login