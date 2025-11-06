import React from 'react'
import { CiSearch } from 'react-icons/ci'

export default function Navber() {
  return (
        
        <div className="navbar bg-white/10 shadow-sm justify-between">
            <div className='flex gap-5'>
            <div className="md:hidden">
                <button className="">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
                </button>
            </div>
            <div className='flex space-x-5 md:space-x-10'>
                <div className="">
                    <a className="text-2x font-one">DRAMATIC</a>
                </div>
                <div className='hidden md:block'>
                <ul
                    className="flex space-x-5 font-mon">
                    <li><a>HOME</a></li>
                    <li><a>TV SHOW</a></li>
                    <li><a>MOVIES</a></li>
                    <li><a>NEW</a></li>
                </ul>
            </div>
            </div>
            </div>
             <div className="flex gap-2">
            <input type="text" placeholder="search" className="focus:outline-none w-24 md:w-auto rounded-full" />
               <div className="dropdown dropdown-end">
                 <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                   <div className="w-10 rounded-full border-amber-300 border-2">
                     <img
                       alt="Tailwind CSS Navbar component"
                       src="https://i.ibb.co.com/d4nZ7D22/1755511022-918278ab50dceaf47d7ad50ebfe23252.jpg" />
                   </div>
                 </div>
                 <ul
                   tabIndex="-1"
                   className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                   <li>
                     <a className="justify-between">
                       Profile
                       <span className="badge">NEW</span>
                     </a>
                   </li>
                   <li><a>Settings</a></li>
                   <li><a>Logout</a></li>
                 </ul>
               </div>
             </div>
        </div>
  )
}
