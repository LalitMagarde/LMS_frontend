import React, { lazy } from 'react'
import { useEffect } from 'react';


const HomeCoursesection = lazy(()=>import('../components/HomeCoursesection'));
const HomeMidsection = lazy(()=>import('../components/HomeMidsection'));
const HomeNavbar = lazy(()=>import('../components/HomeNavbar'));




const Home = () => {

// Profile page ka kam karna hai


  return (

    <div className="min-h-screen w-full font-sans">
    
      <HomeNavbar/>

     
      <HomeMidsection />

     
      <HomeCoursesection/>


    </div>
  );
}


export default Home

