import {Menu, X, Laptop} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { navItems } from '../constants/Index.jsx'
import Signin from '../pages/Signin.jsx'
import { Link as ScrollLink } from "react-scroll";
import logo1 from '../assets/logo1.png'

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const toggleMobileDrawer = () => {
    setMobileDrawerOpen(!mobileDrawerOpen)
  };
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto text-sm ">

        <div className="flex items-center justify-between">
          

          {/* LEFT: Logo + Menu */}
          <div className="flex items-center">
            
            <img src={logo} alt="Logo" className="h-10 w-20 mr-2" />
            <span className="text-xl tracking-tight mr-40">VissionIR</span>
            <ul className="hidden lg:flex ml-14 space-x-12  ">
              <Link to="/#features" className="cursor-pointer text-white hover:text-orange-500">Features</Link>
              <Link to="/#Workflow" className="cursor-pointer text-white hover:text-orange-500">Workflow</Link>
              <Link to="/#Pricing" className="cursor-pointer text-white hover:text-orange-500">Pricing</Link>
              
              <Link to="/#Testimonials" className="cursor-pointer text-white hover:text-orange-500">Testimonials</Link>
            </ul>
          </div>

          {/* { codes and logo} */}

           <div className="flex items-center space-x-2">
            <Link to="/languages" className="flex items-center text-white hover:text-orange-500">
              <Laptop className="mr-2" />
              <span className="text-xl tracking-tight">Languages</span>
              <img src={logo1} alt="Logo1" className="h-8 w-16 ml-2" />
            </Link>
          </div>

          {/* RIGHT: Buttons */}
          <div className="hidden lg:flex space-x-6 items-center  ">
            <a href="/Signin" className="py-2 px-3 border rounded-md hover:bg-indigo-600 border-neutral-700">
              Sign In
            </a>
            <a
              href="/Signup"
              className="py-2 px-3 bg-linear-to-r from-orange-500 to-orange-800 rounded-md text-white"
            >
              Create an account
            </a>
          </div>
<div className="lg:hidden md:flex flex-col justify-end"> 
            <button onClick={toggleMobileDrawer} >
              {mobileDrawerOpen ? <X /> : <Menu/>}
            </button>
            <div/>
          </div>
        </div>
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul >
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <div className="flex space-x-6">
              <a href="/SignIn" className="py-2 px-3 border rounded-md">
                Sign In
              </a>
              <a
                href="/Signup"
                className="py-2 px-3 bg-linear-to-r from-orange-500 to-red-800 rounded-md text-white"
            ></a>
            </div>Create an account
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
