import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { asyncGetAllCourses } from '../store/actions/courseactions';
import { Link } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";

const HomeMidsection = () => {

  
  const {user} = useSelector((store)=>store.userReducer);
  const {courses} =useSelector((store)=>store.courseReducer);
  const dispatch = useDispatch();
  const [allcourses,setAllCourses] = useState([]);
  const [searchResult,setSearchResult] = useState([]);
  
  
  useEffect(()=>{
     dispatch(asyncGetAllCourses());
    },[dispatch]);
   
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


 
  let timeId;


  const searchFilterHandler = (e)=>{
    const searchedElement = e.target.value;

    if(searchedElement=="") setSearchResult([]); 
    else{
     clearTimeout(timeId);

     let Result;

     timeId = setTimeout(() => {
      Result = allcourses.filter((course)=>{
        return course.title.toLowerCase().includes(searchedElement.toLowerCase());
      }
      )
      setSearchResult(Result);
    },500);
  }
  }






  return (
    <section className="bg-gradient-to-r from-[#256be4]  via-[#4E47E6]  to-[#256be4] text-white text-center py-16 px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Find the Best Courses for You</h1>
        <p className="text-lg mb-8">Discover, Learn, and Upskill with our wide range of courses</p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-2 mb-6">

          <div className='flex flex-col relative hover:rounded hover:bg-white '>

          <input
            type="text"
            placeholder="Search Courses"
            className="px-4 py-1 rounded-full text-black w-80 bg-white outline-none "           onChange={(e)=>{searchFilterHandler(e)}}
          />
          { searchResult.length>0 ?
          <div className='absolute rounded bg-white top-8.5 w-[100%] flex flex-col
          gap-2 p-2 '>
            {searchResult.map((course)=>
              <Link key={course._id}  to={`/course/${course._id}`}
              className='bg-white p-1 rounded text-black font-semibold text-[1.1rem] flex items-center
              gap-2 hover:bg-gray-200 w-[100%]'
              > <IoSearch className='inline' size={20} /> {course.title.split(0,20)}...</Link>)
            }
          </div>
          :""
          }

          </div>

          <button 
          onClick={(e)=>{searchFilterHandler(e)}}
          className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-1 
          rounded-full  border-white border-2"
          >
            Search
          </button>
          
        </div>

        
        <button
         className="bg-white text-blue-700 px-4 py-1.5 rounded-full font-medium hover:bg-gray-100">
          Explore Courses
        </button>
      </section>
  )
}

export default HomeMidsection