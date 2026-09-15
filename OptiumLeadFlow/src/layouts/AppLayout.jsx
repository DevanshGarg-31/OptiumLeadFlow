import React from 'react'
import Sidebar from '../components/Sidebar.jsx'
import{Outlet} from 'react-router-dom'
export default function AppLayout(){
return(
    <div className='app-layout'>
        <Sidebar/>
        <div className='content'>
            <Outlet/>
        </div>
    </div>
)
}