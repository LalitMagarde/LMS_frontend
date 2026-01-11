import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { asyncUserEnrolledCourse } from '../store/actions/useractions';
import axios from '../../api/config';




const Course = () => {

  const {user} = useSelector((store)=>store.userReducer);
  const {courses} = useSelector((store)=>store.courseReducer);
  const {courseid} = useParams();
  const dispatch = useDispatch(); 
  const navigate = useNavigate();

  const [lectures,setLectures] = useState([]);
  const [enrolled,setEnrolled] = useState(false);


  const currentCourse = courses.find((course)=>course._id==courseid);
  
  const enrolledOrNot = user.courses.find((objId)=>objId==courseid);

  if(enrolledOrNot && !enrolled) setEnrolled(true);

  const fetchCourseLecture = async ()=>{
          
    const {data} = await axios.get(`/courses/course/populatedlecture/${courseid}`);
    setLectures(data);
    
  }

  
 useEffect(()=>{
    fetchCourseLecture();
 },[])

  const enrolledCoursesHandler = ()=>{
    navigate('/student/mylearning');
  }


   async function payNow() {
      const amount = currentCourse.price;
      
      console.log(import.meta.env.VITE_RAZOR_PAY_ORDER_API);
      // Create order by calling the server endpoint
      const response = await fetch( import.meta.env.VITE_RAZOR_PAY_ORDER_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ amount, currency: 'INR', receipt: 'receipt#1', notes: {} })
      });

      const order = await response.json();
      console.log(order);

      // Open Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_KEY_ID, // Replace with your Razorpay key_id
        amount,
        currency: 'INR',
        name: 'E-learning',
        description: 'Test Transaction',
        order_id: order.id, // This is the order_id created in the backend
        "handler":async function (response){
          console.log(response);
            // alert(response.razorpay_payment_id);
            // alert(response.razorpay_order_id);
            // alert(response.razorpay_signature)

            const {data} = await axios.post('/payment_validate',response);
            console.log(data);
            if(data.message=='payment successfull'){
                console.log('hi...'); 
                const dateTime = new Date();
                console.log(dateTime.toLocaleString());
                const info = {
                  courseId:courseid,
                  course:currentCourse.title,
                  date:dateTime.toLocaleString(),
                  userId:user._id,
                  amount,
                  paymentId:data.razorpay_payment_id
                }
                dispatch(asyncUserEnrolledCourse(info));
            }
          
        },
        // callback_url: 'http://localhost:3000/payment-success', // Your success URL
        prefill: {
          name: 'Gaurav Kumar',
          email: 'gaurav.kumar@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
      alert(response.error.code);
      alert(response.error.description);
      alert(response.error.source);
      alert(response.error.step);
      alert(response.error.reason);
      alert(response.error.metadata.order_id);
      alert(response.error.metadata.payment_id);
})

      rzp.open();
    }

  

    return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Section - Course Info */}
      <div className="lg:col-span-2">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">
          {currentCourse.title}
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          {currentCourse.subtitle}
        </p>

        {/* Author / Meta */}
        <div className="flex flex-wrap items-center text-sm text-gray-500 mb-6">
          <span className="mr-4">Created By <span className="font-medium">{currentCourse.author}</span></span>
          <span className="mr-4">Last updated: 2024-10-20</span>
          <span>Students enrolled: 1</span>
        </div>

        {/* Description */}
        <h2 className="text-xl font-semibold mb-2">Description :</h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          {currentCourse.description }
        </p>

        {/* Course Content */}
        <h2 className="text-xl font-semibold mb-3">Course Content :</h2>
        <div className="border rounded-lg p-4 bg-gray-50">
          <p className="font-medium mb-2">lectures :</p>
          <ul className="space-y-2 list-disc list-inside text-gray-700">
            {
             lectures && lectures.map((lecture,index)=>{
              // console.log(lecture.video)
             return  <li key={index} >{lecture.title}</li>
              })
            }
          </ul>
        </div>
      </div>

      {/* Right Section - Video + Price */}
      <div className="lg:col-span-1">
        <div className="border rounded-lg overflow-hidden shadow-sm">
          {/* Video */}
          <video
            controls
            className="w-full h-48 bg-black object-cover"
            src={lectures.length>0 && lectures[0].video}
          ></video>

          {/* Details */}
          <div className="p-4 space-y-3">
            <h3 className="font-medium text-gray-800">Lecture 1 : { lectures.length>0 ? lectures[0].title:"" }</h3>
            <p className="text-xl font-bold" id='amount' >₹{currentCourse.price}</p>
            {
             user && !user.admin ?
             <>
             {!enrolled ? 
             <button type='button'
             onClick={payNow}

             className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition">
              Buy Course Now
            </button>:
            (
               <button type='button'
             onClick={enrolledCoursesHandler}

             className="w-full bg-green-400 text-white py-2 rounded-md hover:bg-green-600 transition flex flex-col align-middle">
              <h2 className='font-semibold text-xl' >Allready Enrolled !</h2>
              <p>visit "My Learning"</p>
             </button>
            )
            }
             
             </> 
              :""
            }
            
          </div>
        </div>
      </div>
    </div>
  );


}

export default Course