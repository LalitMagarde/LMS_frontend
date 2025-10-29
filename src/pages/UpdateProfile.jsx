import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { asyncUpdateUser } from '../store/actions/useractions';

const UpdateProfile = () => {

  const {user} = useSelector((store)=>store.userReducer);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
      defaultValues:{
      name:user.name,
      email:user.email,
      password:user.password,
      image:"https://i.pinimg.com/736x/e7/25/3d/e7253d7e0c27c5ecb8351593b915d467.jpg"
     }
  }
    
  );

  const onSubmit = (data) => {
    
    data = {...data,_id:user._id};
    console.log(data);
    dispatch(asyncUpdateUser(data));
    console.log("Updated Data:", data);
    navigate(`/user/profile/${user._id}`);
  };



  return (
     <div className="h-[100vh] flex pt-10 justify-center bg-gray-100">
      <div className="w-full h-[75vh] max-w-md p-6  bg-white rounded-md shadow-md">
     

        {/* Header */}
        <h2 className="text-3xl font-semibold mb-2 underline">Update Profile</h2>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <label className="block mb-2 font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Patel"
            {...register("name", { required: "Name is required" })}
            className="w-full mb-1 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
          />
          {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name.message}</p>}


          {/* Image */}
           <label className="block mb-2 font-medium text-gray-700">Profile Image</label>
           <input
            type="text"
            placeholder="Patel"
            {...register("image")}
            className="w-full mb-1 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
          />




          {/* Email */}
          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="abc@gmail.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Enter a valid email",
              },
            })}
            className="w-full mb-1 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
          />
          {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email.message}</p>}

          {/* Password */}
          <label className="block mb-2 font-medium text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum length is 6 characters",
              },
            })}
            className="w-full mb-1 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mb-4">{errors.password.message}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-900 transition duration-300 mt-2 "
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  )
}

export default UpdateProfile