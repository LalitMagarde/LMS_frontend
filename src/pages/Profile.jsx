import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import axios from '../../api/config';
import { SlClose } from "react-icons/sl";

const Profile = () => {

  const { user } = useSelector((store) => store.userReducer);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [receipt,setReceipt] = useState();


  const fetchCourses = async () => {
    const { data } = await axios.get(`receipt/getreceipt/${user._id}`);
    setCourses(data);
  }

  useEffect(() => {
    if (user) fetchCourses();
    setReceipt();
  }, [user]);


  return (
    <div className="min-h-screen bg-gray-200 p-4 md:p-10 relative" >
      <div className="max-w-5xl mx-auto">
        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center gap-6">

          {user.image.length ?

            <img src={user.image} alt="" className="w-28 h-28 rounded-full border-2 border-white" />

            : <img src="https://i.pinimg.com/736x/e7/25/3d/e7253d7e0c27c5ecb8351593b915d467.jpg" alt="" className="w-28 h-28 rounded-full border-2 border-white" />

          }


          <div>
            <h2 className="text-2xl font-bold">PROFILE</h2>
            <p className="mt-2"><strong>Name : </strong> {user.name}</p>
            <p><strong>Email : </strong> {user.email}</p>
            {
              user.admin ? <p><strong>Role : </strong>TUTOR</p> :
                <p><strong>Role : </strong>STUDENT</p>
            }

            <button className="mt-3 px-4 py-1 bg-white text-black rounded hover:bg-gray-300 transition"
              onClick={() => navigate(`/user/updateprofile/${user._id}`)}
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Courses Section */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4">Courses you're enrolled in</h3>
          <div className="overflow-x-auto p-4">

            {courses.length == 0 ? (
              <h1 className="text-gray-600 ">You haven’t enrolled in any courses yet.</h1>
            ) : (
              <table className="min-w-full bg-white border-2  rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-700">
                    <th className="py-3 px-4 border-b">Title</th>
                    <th className="py-3 px-4 border-b">Price</th>
                    <th className="py-3 px-4 border-b">Date</th>
                    <th className="py-3 px-4 border-b">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.length>0 && courses.map((course, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 transition duration-200"
                    >
                      <td className="py-3 px-4 border-b">{course.course}</td>
                      <td className="py-3 px-4 border-b">₹ {course.amount}</td>
                      <td className="py-3 px-4 border-b">
                        {course.date.slice(0,10)}
                      </td>
                      <td className="py-3 px-4 border-b text-blue-600">
                        <button
                         onClick={()=>{setReceipt(course)}}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {
        receipt  ?
         <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-opacity-100 backdrop-blur-sm"></div>

          <div className=" absolute top-0 w-[40%] left-[30%] flex justify-center items-center min-h-screen bg-transparent p-6 blur-none">
            <div className="bg-white relative shadow-md rounded-2xl p-8 max-w-md w-full border border-gray-200">
              <button className='text-red-500 absolute top-3 right-4' onClick={()=>{setReceipt()}} ><SlClose size={25}  /></button>
              <h1 className="text-2xl font-bold text-center mb-6">Payment Receipt</h1>

              <div className="space-y-4 text-gray-700">
                <div className="flex border-b pb-2">
                  <span className="font-medium w-[30%]">Payment ID:</span>
                  <span>{receipt.paymentId}</span>
                </div>

                <div className="flex border-b pb-2">
                  <span className="font-medium w-[30%]">Course:</span>
                  <span>{receipt.course}</span>
                </div>

                <div className="flex border-b pb-2">
                  <span className="font-medium w-[30%]">Price:</span>
                  <span>₹{receipt.amount}</span>
                </div>

                <div className="flex border-b pb-2">
                  <span className="font-medium w-[30%]">Date & Time:</span>
                  <span>{receipt.date}</span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={() => window.print()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-200"
                >
                  Download / Print
                </button>
              </div>
            </div>
            </div>
          </div> : 
          <></>
        
      }
    </div>
  )
}

export default Profile;