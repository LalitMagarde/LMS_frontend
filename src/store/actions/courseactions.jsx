import axios from '../../../api/config';
import { loadCourses } from '../reducer/courseslice';





export const asyncGetAllCourses = ()=> async (dispatch,getstate)=>{
    try{
        // console.log("get all course called");
        const {data} = await axios.get('/courses/allcourses');
        // console.log(data);
        dispatch(loadCourses(data));
        return data;

    }
    catch(error){
        console.log(error);
    }    
}




export const asyncpublishCourse = (frontendData)=>async (dispatch,getstate)=>{
    
    try{
        const {courses,courseid} = frontendData ;
        const currentCourse = courses.find((ele)=>ele._id==courseid);
        const updatedCourse = {...currentCourse,status:"published"};

        // console.log(updatedCourse);


        const {data} = await axios.post('/courses/course/updatecourse',updatedCourse);

        dispatch(asyncGetAllCourses());

    }
    catch(error){
        console.log(error);
    }  

} 


export const asynceditCourse = (frontendData) => async (dispatch,getstate)=>{
    try{
        const {formdata,currentCourse,file} = frontendData;
        console.log(file);

        formdata.thumbnail="";
        // console.log(formdata);
         
        const updatedCourse = {...currentCourse,...formdata};
        // console.log(updatedCourse);
        

        const formDataToSend = new FormData();
        formDataToSend.append('file',file);
        formDataToSend.append('updatedCourse',JSON.stringify(updatedCourse));

        // console.log(formDataToSend);

        const {data} = await  axios.post('/courses/course/updatecourse',formDataToSend);

        dispatch(asyncGetAllCourses());
        

    }
    catch(error){
        console.log(error);
    }
}




export const asyncaddLecture = (alldata) => async (dispatch, getstate) => {
    try {
        const { currentCourse, lecture } = alldata;

        const {video} = lecture;

        const formDataToBeSend = new FormData();
        formDataToBeSend.append('file',video[0]);
        formDataToBeSend.append('lecture',JSON.stringify(lecture));

        const {data} = await axios.post('/lectures/addlecture',formDataToBeSend);
        const lectureid = data;
        console.log(currentCourse.lectures);

        const updatedCourse = { ...currentCourse, lectures:[...currentCourse.lectures,lectureid]};

        // console.log(updatedCourse);
          
    {

        const {data} = await  axios.post('/courses/course/updatecourse',updatedCourse);
        // console.log(data);


        dispatch(asyncGetAllCourses());

        // return  updatedlecture;

    }
    }
    catch (error) {
        console.log(error);
    }
}