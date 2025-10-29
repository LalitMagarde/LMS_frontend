import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

import axios from '../../../api/config';




const Editlecture = () => {
    
    const navigate = useNavigate();
    const {courseid,lectureid} = useParams();
    const [lecture,setLecture] = useState({});




   const {register,handleSubmit,formState: { errors },reset} = useForm({
    defaultValues:{
              title: `${lecture.title}`,
              video:`${lecture.video}`,
              isFree:`${lecture.isFree}`
          }
   })
  
    
    const fetchLecture = async ()=>{
       try{
          const {data} = await axios.get(`/lectures/findlecture/${lectureid}`);
          console.log(data);
          setLecture(data);
          reset({
              title: data.title,
              video: data.video,
              isFree: data.isFree
          })
       }
       catch(error){
        console.log(error);
       }
        
    }
   
    useEffect(()=>{
       fetchLecture();
    },[])
 
  


  const onSubmit = async (formdata)=>{
    const updatedlecture= {...lecture,...formdata};
    const {data} = await axios.post(`/lectures/updatelecture/${lectureid}`,updatedlecture);
    fetchLecture();
  }


  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Heading */}
      <h2 className="text-2xl font-bold">
        Let&apos;s update lecture, update the details which you want to change in you lecture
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
              {...register("video")}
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
            Back to LecturePage
          </button>
          <button
          type='submit'
            className="px-4 py-1.5 bg-black text-white rounded-md hover:bg-gray-800"
          >
            Update lecture
          </button>
        </div>
      </form>
      </div>
  )
}

export default Editlecture