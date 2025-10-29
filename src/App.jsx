import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncCurrentUser } from './store/actions/useractions'
import Mainroutes from './routes/Mainroutes'



const App = () => {
    
  const {user} = useSelector((store)=>store.userReducer);
  const dispatch = useDispatch();

   useEffect(()=>{
       !user && dispatch(asyncCurrentUser());
   },[user])

  return (
     <>
    <Mainroutes/>
    </>
  )
}

export default App