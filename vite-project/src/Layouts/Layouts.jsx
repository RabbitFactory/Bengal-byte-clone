import React from 'react'

import { Outlet } from 'react-router'
import Navbar from '../Pages/Navbar/Navbar'
const Layouts = () => {
    return (
        <div className='h-[9999px]'>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    )
}

export default Layouts