import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import {useDispatch, useSelector} from "react-redux";
import { useNavigate, useParams } from 'react-router-dom';
import { asyncaddLecture } from '../../store/actions/courseactions';
import axios from '../../../api/config';




const Lecturepage = () => {

  const {courses} = useSelector((store)=>store.courseReducer);
  const dispatch = useDispatch();
  const {courseid} = useParams();
  const navigate = useNavigate();

 
  const currentCourse = courses.find((course)=>course._id==courseid);

  const { register, handleSubmit, reset , formState:{ errors } } = useForm();
  
  const [lectures,setLectures] = useState([]);



  const fetchCourseLecture = async ()=>{
          
    const {data} = await axios.get(`/courses/course/populatedlecture/${courseid}`);
    setLectures(data);

  }

  
  
  const onSubmit = (formdata)=>{
    console.log(formdata);
    const data = {currentCourse,lecture:formdata}; 
    dispatch(asyncaddLecture(data));
    reset();
  }

  useEffect(()=>{
   fetchCourseLecture();
  },[courses])



  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Heading */}
      <h2 className="text-2xl font-bold">
        Let&apos;s add lectures, add some basic details for your new lecture
      </h2>
      <p className="text-gray-500 mb-4">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus,
        laborum!
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 mb-6"
      >
        {/* Title */}
        <div >
            <label className="block font-medium mb-1">
              Title <span className="text-red-500">*</span>
            </label>
           <input
          type="text"
          placeholder="Your Title Name"
          {...register("title", { required: "title id required" })}
          className="w-full  flex-1 border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
         {errors.title && <p className="text-red-500">{errors.title.message}</p>}
          </div>
        
         {/* Video Upload */}
          <div>
            <label className="block font-medium mb-1">
              Video <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              {...register("video",{ required: "video required" })}
              className="block text-sm text-gray-600 border rounded-md px-3 py-2"
            />
            {errors.video && <p className="text-red-500">{errors.video.message}</p>}
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("isFree")}
              id="isFree"
              className="h-4 w-4"
            />
            <label htmlFor="isFree" className="text-gray-700">
              Is this video FREE?
            </label>
          </div>

        <div className="flex gap-4 mt-4">
          <button
            type="button"
            className="px-4 py-1.5 border rounded-md text-gray-700 hover:bg-gray-100"
            onClick={()=>navigate(-1)}
          >
            Back to course
          </button>
          <button
          type='submit'
            className="px-4 py-1.5 bg-black text-white rounded-md hover:bg-gray-600"
          >
            Create lecture
          </button>
        </div>
      </form>

      {/* Lecture List */}
      <div className="space-y-3 mt-10 pt-4 border-t border-black">
        <h1 className='font-semibold text-xl'>Lectures :</h1>
        {lectures.map((lec,index) => (
          <div
            key={lec.index}
            className="flex justify-between items-center px-4 py-1.5 border rounded-lg bg-gray-50 hover:bg-gray-100"
          >
            <span className="font-medium">
              Lecture - {index} : {lec.title}
            </span>
            <button
             onClick={()=>{navigate(`/admin/dashboard_page/courses/editcourse/lectures/editlecture/${courseid}/${lec._id}`)}}
             className="text-gray-500 hover:text-black">
              edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lecturepage