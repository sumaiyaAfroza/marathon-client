import React, { use } from "react";
import { NavLink, Outlet } from "react-router";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { ThemeContext } from "../Context/Theme";



const DashboardLayout = () => {
  const {theme} = use(ThemeContext)
  return (
    // <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-200 to-blue-900 ">
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-100 to-blue-400 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-100" data-theme={theme || 'light'}>
      <Navbar />
      <div className="p-6 text-center border-b border-blue-700">
            <h2 className="text-xl font-bold tracking-wide">🏁 Dashboard</h2>
          </div>

      {/* Dashboard Body */}
      <div className="flex  mx-[100px]">
        {/* Sidebar */}
        <aside className="w-72 h-[100px]  text-black min-h-screen ">
           <div className="p-6 text-center border-b border-blue-700">
            <h2 className="text-2xl text-blue-700 dark:text-white font-bold tracking-wide">Marathon Events</h2>
          </div>

          <nav className="flex flex-col dark:text-white gap-2 p-4">
            <NavLink
              to="/dashboard/add-marathon"
              className={({ isActive }) =>
                `px-4 text-lg py-2 rounded-md transition-all ${
                  isActive
                    ? " bg-blue-600 font-semibold"
                    : "hover:bg-blue-400 hover:text-black "
                }`
              }
            >
              ➕ Add Marathon
            </NavLink>

            <NavLink
              to="/dashboard/my-marathons"
              className={({ isActive }) =>
                `px-4  text-lg py-2 rounded-md  transition-all ${
                  isActive
                    ? "bg-blue-600 font-semibold"
                    : "hover:bg-blue-400 hover:text-white"
                }`
              }
            >
              📋 My Marathon List
            </NavLink>

            <NavLink
              to="/dashboard/my-applies"
              className={({ isActive }) =>
                `px-4 py-2 rounded-md  text-lg transition-all ${
                  isActive
                    ? "bg-blue-600 font-semibold"
                    : "hover:bg-blue-400 hover:text-white"
                }`
              }
            >
              📝 My Apply List
            </NavLink>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 justify-center items-center p-8 flex rounded-tl-3xl ">
          {/* <div className="text-2xl font-bold mb-4 text-gray-800">
            Dashboard Panel
          </div> */}
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardLayout;




// import React from 'react'
// import { NavLink, Outlet } from 'react-router'
// import Navbar from '../component/Navbar'
// import Footer from '../component/Footer'

// const DashboardLayout = () => {
//   return (
//     <div>
//         <Navbar></Navbar>
        
//         <div className="min-h-screen flex flex-col bg-gray-100">
//             {/* Header */}
//             <header className="bg-white shadow p-4 text-center text-2xl font-bold">
//                 Dashboard
//             </header>

//             <div className="flex flex-1">
//                 {/* Sidebar */}
//                 <aside className="w-64 bg-white shadow p-4 space-y-4">
//                     <NavLink
//                         to="/dashboard/add-marathon"
//                         className={({ isActive }) =>
//                             `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
//                         }
//                     >
//                         Add Marathon
//                     </NavLink>


//                     <NavLink
//                         to="/dashboard/my-marathons"
//                         className={({ isActive }) =>
//                             `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
//                         }
//                     >
//                         My Marathon List
//                     </NavLink>
                    
//                     <NavLink
//                         to="/dashboard/my-applies"
//                         className={({ isActive }) =>
//                             `block px-4 py-2 rounded hover:bg-blue-100 ${isActive ? 'bg-blue-200 font-semibold' : ''}`
//                         }
//                     >
//                         My Apply List
//                     </NavLink>
//                 </aside>

//                 {/* Main content */}
//                 <main className="flex-1 p-6 bg-gray-50">
//                     <Outlet />
//                 </main>
//             </div>

            
//         </div>
//         <Footer></Footer> 
//     </div>
//   )
// }

// export default DashboardLayout
