import React from 'react'
import {useForm} from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { asyncUserCreateCourse } from '../../store/actions/useractions';
import { useNavigate } from 'react-router-dom';



const Createcourse = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {register,handleSubmit,formState: { errors }} = useForm();

  const onSubmit = (data) => {
     console.log("Form Data:", data);
    dispatch(asyncUserCreateCourse(data));
    navigate(-1);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-2">
        Let’s add course, add some basic details for your new course
      </h2>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title Field */}
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            placeholder="Your Course Name"
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Category Field */}
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            {...register("category", { required: "Category is required" })}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="">Select a category</option>
            <option value="programming">Programming</option>
            <option value="design">Design</option>
            <option value="marketing">Marketing</option>
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm">{errors.category.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

export default Createcourse