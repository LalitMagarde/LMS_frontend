import React, { useState } from 'react'
import axios from '../../../api/config'
import { useSelector } from 'react-redux';

const Dashboard = () => {

  const { user } = useSelector((store) => store.userReducer);
  const [courses, setCourse] = useState([]);
  const [allReceipt, setAllReceipt] = useState([]);


  const fetchCourses = async () => {
    const { data } = await axios.get(`/user/${user._id}/courses`);
    setCourse(data);
    console.log(data);
    fetchReceipt();
  }

  const fetchReceipt = async () => {
    const { data } = await axios.get('/receipt/getallreceipt');
    setAllReceipt(data);
    console.log(data);
  }


  let noOfPurchase;

  const noOfBuyers = (courseid) => {
    const data = allReceipt.filter((receipt) => receipt.courseId == courseid);
    noOfPurchase = data.length;
    return data.length;
  }

  let count=0;
  let revenue = 0;
  const totalRevenue = () => {
    
    courses.map((course) => {
      allReceipt.map((receipt) => {
        if (receipt.courseId == course._id) {
              count++;
              revenue=revenue + course.price
      }
      })
    })
    return revenue;
  }


  useState(() => {
    if (user) {
      fetchCourses();
    }
  }, [user])



  return (
    <div className="min-h-screen bg-gray-50 p-6 md:px-10 pt-7">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Instructor Dashboard</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500 font-medium">Total Revenue</h2>
          <p className="text-3xl font-bold text-indigo-600 mt-2">₹ {totalRevenue()}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500 font-medium">Total Sales</h2>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{count}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition">
          <h2 className="text-sm text-gray-500 font-medium">Total Courses</h2>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{courses.length}</p>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 border-b inline-block">Your Courses</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-indigo-100 text-gray-700 text-sm">
                <th className="py-3 px-6 text-left font-semibold">Course Title</th>
                <th className="py-3 px-6 text-left font-semibold">Price (₹)</th>
                <th className="py-3 px-6 text-left font-semibold">Purchases</th>
                <th className="py-3 px-6 text-left font-semibold">Revenue (₹)</th>
                <th className="py-3 px-6 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {courses && courses.length > 0 ? (
                courses.map((course, i) => (
                  <tr
                    key={i}
                    className="border-t hover:bg-indigo-50 transition"
                  >
                    <td className="py-3 px-6 font-medium text-gray-800 whitespace-nowrap">
                      {course.title}
                    </td>
                    <td className="py-3 px-6 text-gray-700 whitespace-nowrap">
                      ₹ {course.price}
                    </td>
                    <td className="py-3 px-6 text-gray-700 whitespace-nowrap">
                      {noOfBuyers(course._id)}
                    </td>
                    <td className="py-3 px-6 text-indigo-600 font-semibold whitespace-nowrap">
                      ₹ {noOfPurchase * course.price}
                    </td>
                    <td className="py-3 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${noOfPurchase > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                          }`}
                      >
                        {noOfPurchase > 0 ? "Active" : "No Sales"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center text-gray-500 py-6 text-sm"
                  >
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Total Summary */}
      <div className="mt-10 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold mb-2">Summary</h3>
        <p className="text-lg">
          You’ve earned <span className="font-bold">₹{revenue}</span> from{" "}
          <span className="font-bold">{count}</span> total purchases across{" "}
          <span className="font-bold">{courses.length}</span> courses.
        </p>
      </div>
    </div>
  )
}

export default Dashboard