import React from 'react'
import { Link } from 'react-router-dom';

const CourseCard = (props) => {
 
    
  const {course} = props; 


  return (
   
    <Link to={`/course/${course._id}`} className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-105 transition-transform duration-200">
    <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover p-4 border-2 rounded-xl" />
    <div className="p-4">
      <h2 className="text-lg font-semibold truncate">{course.title.slice(0,40)}...</h2>
      <div className='flex justify-between mt-2'>
        <p className="text-[0.9rem] text-sm text-gray-600"><b className='font-semibold' >Author:</b> {course.author}</p>
        <p className='text-[0.9rem] bg-blue-400 rounded-2xl py-0.5 px-2' >Beginner</p>
      </div>
        <h2 className="font-semibold text-xl">{course.price}</h2>
     
    </div>
    </Link>

  )
}

export default CourseCard