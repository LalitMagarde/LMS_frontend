import axios from "../../../api/config";
import { addcourseProgress } from "../reducer/courseprogressslice";




export const asyncAddCourseProgressInRedux = (frontendData) => async (dispatch,getstate) =>{
    try{
        const {userid,courseid} = frontendData;
    
        const {data} = await axios.get(`/courseprogress/getcourseprogress/${userid}/${courseid}`);
        // console.log(data);
        dispatch(addcourseProgress(data));
    }
    catch(error){
        console.log(error);
    }
}





export const asyncUpdateCourseProgress = (frontenddata) => async (dispatch,getstate)=>{
    try{
        const {userid,courseid,lectureIndex,courseStatus} = frontenddata;
        console.log(lectureIndex);
           
            const {data} = await axios.post(`/courseprogress/updatecourseprogress/${userid}/${courseid}`,{lectureIndex,courseStatus})
       

        dispatch(addcourseProgress(data));
        

    }
    catch(error){
        console.log(error);
    }
}



export const asyncGetAllCourseProgress = (userid) => async (dispatch,getstate)=>{
   try{
    const {data} =await axios.get(`/courseprogress/usercourses/${userid}`);

    return data;

   }
   catch(error){
        console.log(error);
   }
}