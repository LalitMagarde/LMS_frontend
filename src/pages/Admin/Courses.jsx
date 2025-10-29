import React, { lazy, useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import axios from '../../../api/config';
import { useDispatch, useSelector } from 'react-redux';
import { asyncGetAllCourses } from '../../store/actions/courseactions';

const Coursetable = lazy(()=>import('./Coursetable'));




const Courses = () => {

    const {user} = useSelector((store)=>store.userReducer);
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const [course,setCourse] = useState([]);


  const allCourse = async () =>{
    try{
      
      const {data} =  await axios.get(`/user/${user._id}/courses`);

      await dispatch(asyncGetAllCourses());
      setCourse(data);
    }
    catch(error){
      console.log(error);
    }
  } 


  useEffect(()=>{
      user && allCourse();
  },[user]);




  return (
    <div className="p-6">
      {/* Button */}
      <div className="mb-4">
        <button onClick={()=>navigate('/admin/dashboard_page/courses/createcourse')} 
        className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
            
          Create New Course
        </button>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 bg-white rounded-lg shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border text-left">Title</th>
              <th className="px-4 py-2 border text-left">Price</th>
              <th className="px-4 py-2 border text-left">Status</th>
              <th className="px-4 py-2 border text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {course.length>0 && course.map((ele) => (
              <Coursetable course={ele}  key={ele.id} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Courses;