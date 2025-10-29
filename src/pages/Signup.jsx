import React from "react";
import { useForm } from "react-hook-form";
import Signin from "./Signin";
import { useNavigate } from "react-router-dom";
import {useDispatch} from 'react-redux';

import {nanoid} from 'nanoid';
import { asyncSignupUser } from "../store/actions/useractions";


const Signup = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    dispatch(asyncSignupUser(data));
    navigate('/Signin');
  };

  return (
    <div className="h-[88vh] flex pt-10 justify-center bg-gray-100">
      <div className="w-full h-[76vh] max-w-md p-6  bg-white rounded-md shadow-md">
        {/* Tabs  */}
        <div className="flex mb-4 bg-gray-200 p-1 rounded">
          <button className="flex-1 py-2 bg-white rounded font-semibold">Signup</button>
          <button  onClick={()=>{navigate('/Signin')}}
          className="flex-1 py-2  text-gray-600  border-none">Signin</button>
        </div>

        {/* Header */}
        <h2 className="text-xl font-semibold mb-1">Signup</h2>
        <p className="text-sm text-gray-500 mb-4">
          Create a new account and click signup when you're done.
        </p>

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
            className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-900 transition duration-300 mt-1 "
          >
            Signup
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
