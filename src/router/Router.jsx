import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Error from "../component/Error";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../component/Dashboard";
import Marathons from "../component/Marathons";
import DashboardLayout from "../Layout/DashboardLayout";
import AddMarathon from "../component/AddMarathon";
import MyMarathonList from "../component/MyMarathonList";
import MyApplyList from "../component/MyApplyList";


export const router = createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
            {
                index:true,
                Component: Home,
               
            },
            {
                path:'/login',
                Component: Login
            },
            {
                path:'/register',
                Component: Register
            },
            {
                path: '/marathons',
                Component: Marathons
            },
            {
                path:'/dashboard',
                element: <PrivateRoute><Dashboard></Dashboard></PrivateRoute>
            }
        ] 
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        children: [
            {
                index: true,
                element: <Dashboard />
            },
            {
                path:'/dashboard/add-marathon',
                Component: AddMarathon
            },
            {
                path:'/dashboard/my-marathons',
                Component: MyMarathonList
            },
            {
                path:'/dashboard/my-applies',
                Component: MyApplyList
            }
            // Add more nested dashboard routes like:
            // { path: 'profile', element: <Profile /> }
        ]
    },

    {
        path: "*",
        element: <Error></Error>
    }  
])