import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { lazy } from 'react';

import axios from '../../../api/config';
import { asyncGetAllCourseProgress } from '../../store/actions/courseprogressaction';

const CourseCard = lazy(()=>import('../../components/CourseCard'));





const Mylearning = () => {

   const {user} = useSelector((store)=>store.userReducer);
   const [enrolledCourses,setEnrolledCourses] = useState([]);
   const [courseProgreses,setCourseProgreses] = useState([]);
   const dispatch = useDispatch();

   const fetchEnrolledCourses =  async ()=>{
    try{
       const {data} = await axios.get(`/user/${user._id}/courses`);
       setEnrolledCourses(data);
    }
    catch(error){
        console.log(error);
    }
   }

   const findCourseProgreses = async ()=>{
      const data = await dispatch(asyncGetAllCourseProgress(user._id));
      setCourseProgreses(data);
   }

   const courseStatus = async (courseid)=>{
      try{
        console.log(courseProgreses);
        const courseCompleted = courseProgreses.find((course)=>course.courseId==courseid);

        console.log(courseCompleted.completed);

        return courseCompleted.completed;

      }
      catch(error){
      console.log(error);
      }
   }

  //  console.log(enrolledCourses);
  
   useEffect(()=>{
    if(user){
      fetchEnrolledCourses();
      findCourseProgreses();
    } 
   },[user])


  return (
    <div className="px-3 pt-2 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 border-b-2 p-6 ">
        📚 My Learning
      </h1>

      <h1 className="text-3xl font-bold mb-6 text-gray-800 mx-auto w-fit border-b ">
        Your Enrolled Courses
      </h1>

      { 
      enrolledCourses?.length > 0 ? (
        <div className="px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 p-3">
          {enrolledCourses.map((course) => (


          <Link to={`/student/mylearning/courseinfo/${course._id}`} key={course._id} className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-105 transition-transform duration-200 relative">
              <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover p-2 border-2 rounded-xl border-gray-400" />
              { 
                courseStatus(course._id)==true && 
                <span key={course._id} className='absolute top-3 right-3 bg-green-100 border-2  border-green-500 text-green-700 px-1.5 rounded'>completed</span>

              }
              
              <div className="p-4">
              <h2 className="text-lg font-semibold truncate">{course.title.slice(0,40)}...</h2>
               
              <div className='flex justify-between mt-2'>
              <p className="text-[0.9rem] text-sm text-gray-600"><b className='font-semibold' >Author:</b> {course.author}</p>
              <p className='text-[0.9rem] bg-blue-400 rounded-2xl py-0.5 px-2' >Beginner</p>
              </div>
              </div>
          </Link>



          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-600">
          <p className="text-lg">You haven’t enrolled in any courses yet.</p>
        </div>
      )}
    </div>
  );
}

export default Mylearning