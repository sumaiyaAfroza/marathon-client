import React from 'react'
import { NavLink, Outlet } from 'react-router'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'

const DashboardLayout = () => {
  return (
    <div>
        <Navbar></Navbar>
        
        <div className="min-h-screen flex flex-col bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow p-4 text-center text-2xl font-bold">
                Dashboard
            </header>

            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-64 bg-white shadow p-4 space-y-4">
                    <NavLink
                        to="/dashboard/add-marathon"
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
                        }
                    >
                        Add Marathon
                    </NavLink>


                    <NavLink
                        to="/dashboard/my-marathons"
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
                        }
                    >
                        My Marathon List
                    </NavLink>
                    
                    <NavLink
                        to="/dashboard/my-applies"
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
                        }
                    >
                        My Apply List
                    </NavLink>
                </aside>

                {/* Main content */}
                <main className="flex-1 p-6 bg-gray-50">
                    <Outlet />
                </main>
            </div>

            
        </div>
        <Footer></Footer>




        {/* <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer> */}
      
    </div>
  )
}

export default DashboardLayout
