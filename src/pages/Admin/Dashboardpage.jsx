import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { RiBookShelfLine } from "react-icons/ri";
import { IoStatsChartOutline } from "react-icons/io5";


const Dashboardpage = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-200 border-r hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold border-b-2 border-b-gray-700 pb-2">Dashboard</h2>

          <nav className="mt-6 space-y-3">
            <Link to={'/admin/dashboard_page/dashboard'}
             className=" text-gray-700 hover:text-blue-800 flex gap-1.5 items-center text-xl">
              <IoStatsChartOutline size={20} />
              Dashboard
            </Link>
            <Link to={'/admin/dashboard_page/courses'}
             className=" text-gray-700 hover:text-blue-800 flex gap-1.5 text-xl items-center ">
              <RiBookShelfLine size={21}/>
              Courses
            </Link>
          </nav>
        </div>
      </aside>

       <main className="flex-1 p-6">
        <Outlet/>
      </main>
    </div>
    
  )
}

export default Dashboardpage