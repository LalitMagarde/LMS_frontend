import React from 'react'
import Signup from '../pages/Signup'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';


const Auth = (props) => {

    const {user} = useSelector((store)=>store.userReducer);
    const navigate = useNavigate();

  return (
    <div>
    {
        user ?   props.children : navigate('/signup')
    }
    </div>
  )
}

export default Auth