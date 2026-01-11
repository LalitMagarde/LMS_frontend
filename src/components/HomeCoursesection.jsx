import React, { useEffect, useState } from 'react'
import CourseCard from './CourseCard';
import { useDispatch, useSelector } from 'react-redux';
import { asyncGetAllCourses} from '../store/actions/courseactions';



const HomeCoursesection = () => {

  const {user} = useSelector((store)=>store.userReducer);
  const {courses} =useSelector((store)=>store.courseReducer);
  const dispatch = useDispatch();
  const [allcourses,setAllCourses] = useState([]);



  useEffect(()=>{
    !courses && dispatch(asyncGetAllCourses());
    },[courses]);
   
  useEffect(()=>{
    if(courses.length>0){
    if( user && user.admin){
          const userCourses = courses.filter((course)=>course.authorid==user._id && course.status=='published');
          // console.log(userCourses);
          setAllCourses(userCourses);
    }
    else{
          const allPublishedCourses = courses.filter((course)=>course.status=='published');
          // console.log(allPublishedCourses);
          setAllCourses(allPublishedCourses);
    }
   }
  },[courses,user]);

  

  return (
    <section className="py-12 px-6 bg-white text-center">
      {
        user && user.admin ? <h2 className="text-2xl font-bold mb-8">Published Courses</h2>:
        <h2 className="text-2xl font-bold mb-8">Our Courses</h2>
      }
        
        <div className="p-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" >
      {
        allcourses.length>0 && allcourses.map((course)=>
          <CourseCard course={course} key={course._id} />
        )
      }
            
      </div>
    </div>

      </section>
  )
}

export default HomeCoursesection