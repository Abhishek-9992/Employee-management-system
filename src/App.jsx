import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

function App() {
  const authData=useContext(AuthContext);

  const [user,setUser]=useState(null);
  const [loggedInUserData,setloggedInUserData]=useState(null);

  useEffect(() => {
    
      const loggedInUser=localStorage.getItem("loggedInUser")
      if(loggedInUser){
        const userData=JSON.parse(loggedInUser)
        setUser(userData.role)
        setloggedInUserData(userData.data)
      }
   
    
  }, [])
  

  const handleLogin=(email,password)=>{
    if(email=='admin@me.com' && password=='123'){
      setUser('admin');
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
    }
    else if(authData ){
      const employee=authData.employees.find((e)=>email==e.email && e.password==password)
      if(employee){
         setUser('employee' )
         setloggedInUserData(employee);
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
      }
     
    }
    else{
      alert(`..Inalid Credential!!`)
    }
  }
  return (
    <>
      {!user ? <Login  handleLogin={handleLogin}/> : ''}
      {user=='admin' ? <AdminDashboard/> : (user=='employee' ?<EmployeeDashboard data={loggedInUserData}/>:null)}
      {/* (user=='employee' ?<EmployeeDashboard data={loggedInUserData}/>:null) */}
      
    </>
    
  )
}

export default App