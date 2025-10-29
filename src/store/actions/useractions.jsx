import { loginUser,logoutUser } from "../reducer/userslice";
import axios from '../../../api/config'
import { asyncGetAllCourses } from "./courseactions";


export const asyncUserEnrolledCourse = (info) => async (dispatch,getstate)=>{
    try{
       const {userReducer} = getstate();
       const user = userReducer.user;

       const {courseId} = info; 
       const courseid = courseId;

       
       const updatedUser = {...user,courses:[...user.courses,courseid]};

       {
        const {data} = await axios.post('receipt/add_receipt',info);
       }
       
       const {data} = await axios.post(`courseprogress/create/${user._id}/${courseid}`); 

       await dispatch(asyncUpdateUser(updatedUser));
    }
    catch(error){
        console.log(error);
    }
}






export const asyncSignupUser = (user) => async (dispatch,getstate)=>{
       try{
         
          axios.post('/user/signup',user);  
          console.log('userSuccessfully registered');
        //   console.log(user);
          
       }
       catch(error){
        console.log(error);
       }
}

export const asyncSigninUser =  (user) => async (dispatch,getstate) =>{
    
    try{
        const {data} = await axios.post('user/users',user);
        
        localStorage.setItem('user',JSON.stringify(data));
        dispatch(asyncCurrentUser());
        
    }
    catch(error){
        console.log(error);
    }

}

export const asyncCurrentUser = ()=> async (dispatch,getstate )=>{

    try{
        
        const currentUser = JSON.parse(localStorage.getItem('user'));
        
        dispatch(loginUser(currentUser));
        // console.log(currentUser);
    }
    catch(error){
        console.log(error);
    }
}

export const asyncUpdateUser =  (user) => async (dispatch,getstate) =>{
    
    try{
        await axios.patch(`/user/update/${user._id}`,user);
        const preUser = JSON.parse(localStorage.getItem('user'));
        localStorage.removeItem('user');
        localStorage.setItem('user',JSON.stringify({...preUser,...user}));
        dispatch(logoutUser());
        dispatch(asyncCurrentUser());

    }
    catch(error){
        console.log(error);
    }

}

export const asyncSignoutUser =  () => async (dispatch,getstate) =>{
    
    try{
          localStorage.removeItem('user');
        
        dispatch(logoutUser());
        const {data} = await axios.get('/user/logout');
      
        console.log(data);
        
        console.log("hiii");
    }
    catch(error){
        console.log(error);
    }

}


export const asyncUserCreateCourse = (course) => async (dispatch,getstate)=>{
    try{
       const {userReducer} = getstate();
       
       const user = userReducer.user;

       const remainingItem = { 
        author:user.name,
        authorid:user._id,
        price:"",
        level:"",
        lecture:[],
        subtitle:"",
        thumbnail:"",
        description:"",
        status:"draft"}

        const newCourse = {...course,...remainingItem};

        const {data} = await axios.post('/courses/create_course',newCourse);
        console.log(data);
  
   
       const updatedUser = {...user,courses:[...user.courses,data._id]};
 
       await dispatch(asyncUpdateUser(updatedUser));

       await dispatch(asyncGetAllCourses());

    }
    catch(error){
        console.log(error);
    }
} 


export const asyncRemoveCourse = (courseid) => async (dispatch,getstate)=>{
    try{
        const {userReducer} = getstate();
       
        const user = userReducer.user;

        const updatedCourses = user.courses.filter((course)=> course!=courseid);
        

        const updatedUser = {...user,courses:updatedCourses};
        console.log(updatedUser);
        


        await dispatch(asyncUpdateUser(updatedUser));

        const {data} = await axios.delete(`/courses/remove_course/${courseid}`);
        console.log(data);
        


    }
    catch(error){
        console.log(error);
    }
} 

