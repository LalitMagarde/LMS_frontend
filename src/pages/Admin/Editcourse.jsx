import React from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { asynceditCourse, asyncpublishCourse } from '../../store/actions/courseactions';
import { useEffect } from 'react';
import { asyncRemoveCourse } from '../../store/actions/useractions';


const Editcourse = () => {
     
    const {courses} = useSelector((store)=>store.courseReducer);
    const {courseid} = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentCourse = courses?.find((ele)=>ele._id==courseid);
    // console.log(courses);
    // console.log(currentCourse);
    
   
    const {register,handleSubmit,formState: { errors },reset} = useForm({
       defaultValues: {
      title: `${currentCourse.title}`,
      subtitle:`${currentCourse.subtitle}`,
      price:`${currentCourse.price}`,
      category: `${currentCourse.category}`,
      level: `${currentCourse.level}`,
      description:`${currentCourse.description}`
    }
  });

    const onSubmit = (formdata) => {
      
      // console.log(formdata);
      const data = {formdata,currentCourse,file:formdata.thumbnail[0]};
      // console.log(course);
      
     dispatch(asynceditCourse(data));

    };
    
    const publishHandler = async ()=>{
      const data = {courses:courses,courseid:currentCourse._id};
      await dispatch(asyncpublishCourse(data));
      navigate(-1);

    }

    const removeCourseHandler = async ()=>{
      await dispatch(asyncRemoveCourse(courseid));
      navigate(-1);
    }


   
    useEffect(()=>{

    },[courses]);


  return (
     <div className="max-w-5xl mx-auto p-6 bg-gray-50">
      {/* ===== Top Header ===== */}
      <div className="flex justify-between items-center mb-6 px-4">
        <h1 className="text-xl font-bold underline">
          Add detail information regarding course
        </h1>
        <Link
          to={`/admin/dashboard_page/courses/editcourse/lectures/${currentCourse._id}`}
          className="text-sm font-medium text-gray-700 underline hover:text-blue-600"
        >
          Go to lectures page
        </Link>
      </div>


    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Basic Information</h2>
        <div className="space-x-4">
          <button
            type="button"
            className="px-4 py-1.5 bg-white text-black rounded hover:bg-gray-200 shadow"
            onClick={publishHandler}
          >
            Publish
          </button>
          <button
            type="button"
            className="px-4 py-1.5 bg-black text-white rounded hover:bg-gray-500"
            onClick={removeCourseHandler}
          >
            Remove Course
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Make changes to your courses here. Click save when you’re done.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-1">Title<span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="Ex. Fullstack development"
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded p-2"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-sm font-medium mb-1">Subtitle<span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="Ex. Become a MERN Stack developer from Zero to Hero in 2 months"
            {...register("subtitle", { required: "Subtitle is required" })}
            className="w-full border rounded p-2"
          />
          {errors.subtitle && (
            <p className="text-red-500 text-sm">{errors.subtitle.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">Description<span className="text-red-500">*</span></label>
          <textarea
            rows="4"
            {...register("description", { required: "Description is required" })}
            className="w-full border rounded p-2"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Category, Level, Price */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Category<span className="text-red-500">*</span></label>
            <select
              {...register("category", { required: "Category is required" })}
              className="w-full border rounded p-2"
            >
              <option value="">Select a category</option>
              <option value="webdev">Web Development</option>
              <option value="design">Design</option>
              <option value="data">Data Science</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Course Level<span className="text-red-500">*</span></label>
            <select
              {...register("level", { required: "Level is required" })}
              className="w-full border rounded p-2"
            >
              <option value="">Select a course level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            {errors.level && (
              <p className="text-red-500 text-sm">{errors.level.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Price in (INR)<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("price", {
                required: "Price is required",
                pattern: { value: /^[0-9]+$/, message: "Enter a valid number" },
              })}
              className="w-full border rounded p-2"
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Course Thumbnail<span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            {...register("thumbnail", { required: "Thumbnail is required" })}
            className="rounded px-2 py-0.5 border border-gray-500"
          />
          {errors.thumbnail && (
            <p className="text-red-500 text-sm">{errors.thumbnail.message}</p>
          )}
        </div>

        {/* Bottom Buttons */}
        <div className="flex  space-x-4 pt-4">
          <button
            type="button"
            className="px-4 py-1.5 bg-white shadow rounded text-black font-semibold hover:bg-gray-200"
            onClick={()=>{reset()}}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 bg-black text-white rounded hover:bg-neutral-700"
          >
            Save
          </button>
        </div>
      </form>
    </div>
    </div>
  );
}

export default Editcourse