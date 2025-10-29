import { createSlice } from "@reduxjs/toolkit";

const courseSlice = createSlice({
    name:"courses",
    initialState:{
        courses:[]
    },
    reducers:{
        loadCourses:(state,action)=>{
            state.courses=action.payload;
        }
    }
})

export const {loadCourses} = courseSlice.actions;
export default courseSlice.reducer;