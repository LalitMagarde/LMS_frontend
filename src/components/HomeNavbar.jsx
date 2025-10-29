import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { asyncSignoutUser } from '../store/actions/useractions';




const HomeNavbar = () => {
    
    const {user} = useSelector((store)=>store.userReducer);
    const navigate = useNavigate();
    const [menu,setMenu] = useState(false);
    const dispatch = useDispatch();


    const logoutHandler =async ()=>{
      dispatch(asyncSignoutUser());
    }

    



  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow">
        <div className="text-2xl font-bold flex items-center gap-2">
          <span className="text-black">🏫 E-Learning</span>
        </div>
        <div className="flex items-center gap-10">
 
         { user? <button className="w-10 h-10 rounded-full bg-gray-300"
            onClick={()=>{setMenu(!menu)}}
            ></button>
         
         :
            <button className='bg-transparent text-gray-700 font-semibold'
             onClick={()=>navigate('/signup')}
            >Sign in</button>
         }

          <button className="bg-gray-100 p-2 rounded-md">🌞</button>
        </div>
         {
          user && menu ? (<div className="absolute right-11 top-12 mt-2 w-40 bg-white text-black shadow-lg rounded-lg p-2">
            <ul className="space-y-2 flex flex-col ">
              <Link className="hover:bg-gray-100 p-2 rounded cursor-pointer"
              to={`/user/profile/${user._id}`} >My Profile</Link>
              
              {
                !user.admin?
                 <Link className="hover:bg-gray-100 p-2 rounded cursor-pointer"
                 to={'/student/mylearning'}
                 >My Learning</Link> : ""
              }
   
              <Link className="hover:bg-gray-100 p-2 rounded cursor-pointer"
              onClick={logoutHandler}
              >Log out →</Link>
            </ul>
            { user && user.admin ? 
             <button onClick={()=>navigate('/admin/dashboard_page')}
              className="w-full mt-2 bg-purple-500 text-white rounded-lg py-2 hover:bg-purple-600">
              Dashboard
            </button>:"" }
           
          </div>)
          : <div className='absolute' ></div>
        }
          
      </nav>
  )
}

export default HomeNavbar