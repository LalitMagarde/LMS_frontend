import { createSlice } from "@reduxjs/toolkit";


const courseProgressSlice  = createSlice({
    name:"couresProgress",
    initialState:{
        courseProgress:{}
    },
    reducers:{
        addcourseProgress:(state,action)=>{
            state.courseProgress=action.payload;  
        },
        removeCourseProgress:(state,action)=>{
            state.courseProgress=null;
        }
    }
}) 


export const {addcourseProgress,removeCourseProgress} = courseProgressSlice.actions;
export default courseProgressSlice.reducer;