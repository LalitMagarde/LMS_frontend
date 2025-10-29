import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncSigninUser } from "../store/actions/useractions";

const Signin = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(asyncSigninUser(data));
    console.log("Login Data:", data);
    navigate('/');
  };

  return (
    <div className="h-[88vh] pt-10 flex justify-center bg-gray-100">
      <div className="w-full h-[63vh] max-w-md p-6  bg-white rounded-md shadow-md">
        {/* Tabs */}
        <div className="flex mb-4 bg-gray-200 p-1 rounded">
            <button onClick={()=>{ navigate('/signup')}}
          className="flex-1 py-2  text-gray-600 rounded border-none">Signup</button>
          <button className="flex-1 py-2 bg-white rounded font-semibold">Signin</button>
          
        </div>

        {/* Header */}
        <h2 className="text-xl font-semibold mb-1">Signin</h2>
        <p className="text-sm text-gray-500 mb-4">
          Enter your details her to get loged in.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Eg. patel@gmail.com"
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
            placeholder="Eg. xyz"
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
            className="w-full bg-black text-white py-2 rounded-md mt-1 hover:bg-gray-900 transition duration-300"
          >
            Signin
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signin;
