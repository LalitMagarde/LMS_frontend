import React from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const TutorAuth = (props) => {
  const {user} = useSelector((store)=>store.userReducer);
  const navigate = useNavigate();

  return (
    <div>
    {
        user && user.admin ?   props.children : navigate('/signup')
    }
    </div>
  )
}

export default TutorAuth