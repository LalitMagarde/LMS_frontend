import React from 'react'
import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom'
import Receipt from '../pages/Student/Receipt';
import TutorAuth from './TutorAuth';
import Auth from './Auth';
// import LandingPage from '../pages/LandingPage';

const Signin = lazy(() => import('../pages/Signin'));
const Signup = lazy(() => import('../pages/Signup'));
const Home = lazy(() => import('../pages/Home'));
const Profile = lazy(() => import('../pages/Profile'));
const UpdateProfile = lazy(() => import('../pages/UpdateProfile'));
const Course = lazy(() => import('../pages/Course'));
const Dashboardpage = lazy(() => import('../pages/Admin/Dashboardpage'));
const Dashboard = lazy(() => import('../pages/Admin/Dashboard'));
const Courses = lazy(() => import('../pages/Admin/Courses'));
const Createcourse = lazy(() => import('../pages/Admin/Createcourse'));
const Editcourse = lazy(() => import('../pages/Admin/Editcourse'));
const Lecturepage = lazy(() => import('../pages/Admin/Lecturepage'));
const Editlecture = lazy(() => import('../pages/Admin/Editlecture'));
const Mylearning = lazy(() => import('../pages/Student/Mylearning'));
const Courseinfo = lazy(() => import('../pages/Student/Courseinfo'));



const Mainroutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/signin' element={<Signin />} />
      <Route path='/signup' element={<Signup />} />





      <Route path='/user/updateprofile/:id' element={
        <Auth>
          <UpdateProfile />
        </Auth>
      } />



      <Route path='/user/profile/:id' element={
        <Auth>
          <Profile />
        </Auth>
      } />





      <Route path='/course/:courseid' element={<Course />} />


      <Route path='/student/mylearning' element={
        <Auth>
          <Mylearning />
        </Auth>
      } />



      <Route path='/student/mylearning/courseinfo/:courseid' element={
        <Auth>
          <Courseinfo />
        </Auth>
      } />




      <Route path='/student/receipt' element={
        <Auth>
          <Receipt />
        </Auth>
      } />



      <Route path='/admin/dashboard_page' element={
        <TutorAuth>
          <Dashboardpage />
        </TutorAuth>
      } >
        <Route path='dashboard' element={
          <TutorAuth>
            <Dashboard />
          </TutorAuth>
        } />
        <Route path='courses' element={
          <TutorAuth>
            <Courses />
          </TutorAuth>
        } />
        <Route path='courses/createcourse' element={
          <TutorAuth>
            <Createcourse />
          </TutorAuth>
        } />
        <Route path='courses/editcourse/:courseid' element={
          <TutorAuth>
            <Editcourse />
          </TutorAuth>
        } />
        <Route path='courses/editcourse/lectures/:courseid' element={
          <TutorAuth>
            <Lecturepage />
          </TutorAuth>
        } />
        <Route path='courses/editcourse/lectures/editlecture/:courseid/:lectureid' element={
          <TutorAuth>
            <Editlecture />
          </TutorAuth>
        } />

      </Route>



    </Routes>
  )
}

export default Mainroutes;