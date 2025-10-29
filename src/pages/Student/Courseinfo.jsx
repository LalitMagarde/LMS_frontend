import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import axios from '../../../api/config';
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { asyncAddCourseProgressInRedux, asyncUpdateCourseProgress } from '../../store/actions/courseprogressaction';
import { removeCourseProgress } from '../../store/reducer/courseprogressslice';



const Courseinfo = () => {
    
    const {courseid} = useParams();
    const {user} = useSelector((store)=>store.userReducer);
    const {courseProgress} = useSelector((store)=>store.courseProgressReducer);
    const [currentCourse,setCurrentCourse] = useState([]);
    const [Lectures,setLectures] = useState([]);
    const [currentLecture, setCurrentLecture] = useState(0);
    const dispatch = useDispatch();



    const fetchEnrolledCourses =  async ()=>{
      try{
        const {data} = await axios.get(`/user/${user._id}/courses`);
        const course = data.find((ele)=>ele._id==courseid);
        // console.log(course);
        setCurrentCourse(course);
        if(course){
          const fetchCourseLecture = async ()=>{
            const {data} = await axios.get(`/courses/course/populatedlecture/${courseid}`);
            // console.log(data);
            setLectures(data);
          }
          fetchCourseLecture();
        }
      }
      catch(error){
        console.log(error);
      }
    }


    let viewedLecture;

    if(courseProgress){
      viewedLecture = courseProgress.lectures;
    }
    else viewedLecture = [];
     

     const lecturestatus = (index)=>{
        const lecture = viewedLecture.find((lectureIndex) => lectureIndex===index);
        if(lecture || lecture==0){
          return true;
        }
        else return false;
     }




    useEffect(()=>{
        if(user) fetchEnrolledCourses();
    },[user])

    useEffect(()=>{
      if(user){
          dispatch(asyncAddCourseProgressInRedux({userid:user._id,courseid}));
      }
      return ()=>{
        dispatch(removeCourseProgress());
      };
    },[]);


   
    const onPlayHandler = async ()=>{
      try{
        if(!lecturestatus(currentLecture)){
        const data = dispatch(asyncUpdateCourseProgress({userid:user._id,courseid,lectureIndex:currentLecture,courseStatus:false}));
        }
      }
      catch(error){
        console.log(error);
      }
    }


    const markAsCompleteHandler = async () => {
      for (let index = 0; index < Lectures.length; index++) { 
        if (!lecturestatus(index)) {
         await dispatch(asyncUpdateCourseProgress({userid:user._id,courseid,lectureIndex:index,courseStatus:false}));
        }
      }
      await dispatch(asyncUpdateCourseProgress({userid:user._id,courseid,courseStatus:true}));
    };
 

  return (
    <div className="p-8 bg-white h-full w-full">
     { Lectures.length>0 ? 
      (<>  
       {/* Course Title */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {currentCourse.title}
        </h1>
        {
          courseProgress && courseProgress.completed ?
          <button className="bg-green-100 text-green-700 font-semibold px-4 py-2 rounded-md border-2 border-green-600"
        onClick={markAsCompleteHandler}
        >
          Course Completed
        </button>
        :
          <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-500"
        onClick={markAsCompleteHandler}
        >
          Mark as completed
        </button> 
        }
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[75vh]">
        {/* Video Section */}
        <div className="lg:col-span-2 bg-white shadow-md rounded-lg p-4 ">
          <video
            src={Lectures[currentLecture].video}
            controls
            onPlay={onPlayHandler}
            className="h-[90%] w-full rounded-md object-cover"
          ></video>
          <p className="bg-blue-500 text-white text-sm font-medium mt-2 p-2 rounded">
            Lecture {currentLecture + 1}: {Lectures[currentLecture].title}
          </p>
        </div>

        {/* Lecture List */}
        <div className="bg-white shadow-md rounded-lg p-4 overflow-y-auto scrollbar-hide">
          <h2 className="text-lg font-semibold mb-4">Course Lectures</h2>
          <ul className="space-y-3 ">
            {Lectures.map((lec, index) => (
              <li key={index}>
                <button
                  onClick={() => setCurrentLecture(index)}
                  
                  className={`flex items-center w-full text-left px-4 py-2 rounded-md shadow-sm transition
                    ${
                      currentLecture === index
                        ? "bg-gray-200 font-semibold"
                        : "bg-white hover:bg-gray-100"
                    }`}
                >
                  {
                    lecturestatus(index) ? 
                    <div className='w-[100%] flex justify-between items-center ' >
                      <div className='flex items-center gap-1'>
                      <span className="mr-2"><MdOutlineSlowMotionVideo size={20}/></span> {lec.title}
                      </div>
                       
                       <span className='py-0.5 px-1 border-2 border-green-400 rounded text-green-500 font-semibold text-[14px]'>completed</span>
                    </div>:<>
                     <span className="mr-2"><MdOutlineSlowMotionVideo size={20}/></span>
                     <p>{lec.title}</p>
                     </>
                  }
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </>
      ):(
      <h1>Loading....</h1>
    )
    }
    </div>
  );
}

export default Courseinfo;