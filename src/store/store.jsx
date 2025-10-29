import {configureStore} from '@reduxjs/toolkit';
import userSlice from './reducer/userslice';
import courseSlice from './reducer/courseslice';
import courseProgressSlice from './reducer/courseprogressslice'


const store = configureStore({
    reducer:{
        userReducer:userSlice,
        courseReducer:courseSlice,
        courseProgressReducer:courseProgressSlice
    }
})

export default store;