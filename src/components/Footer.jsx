import React from 'react'
import { resourcesLinks ,platformLinks ,contactusLinks} from '../constants/Index'
export default function Footer() {
  return (
    <footer className="mt-20 border-t py-10 border-neutral-700">
      <div className="container mx-auto px-4">
       <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center justify-items-center'>
        <div className='mx-auto'>
          <h3 className='text-md font-semibold mb-4'>
            Resources
          </h3>
          <ul className='space-y-2'>
            {resourcesLinks.map((link,index)=>(
              <li key={index} className='mb-2 '>
                <a  href={link.href} className='text-neutral-300 hover:text-white '>{link.text}

                </a>
              </li>
            ))}
          </ul>
        </div>

         <div className='mx-auto'>
          <h3 className='text-md font-semibold mb-4'>
            Platform
          </h3>
          <ul className='space-y-2'>
            {platformLinks.map((link,index)=>(
              <li key={index} className='mb-2 '>
                <a  href={link.href} className='text-neutral-300 hover:text-white '>{link.text}

                </a>
              </li>
            ))}
          </ul>
        </div>

         <div className='mx-auto'>
          <h3 className='text-md font-semibold mb-4'>
            Contact Us
          </h3>
          <ul className='space-y-2'>
            {contactusLinks.map((link,index)=>(
              <li key={index} className='mb-2 '>
                <a  href={link.href} className='flex items-center justify-center space-x-2 text-neutral-300 hover:text-white '>
                  <span className='text-lg'>{link.icon}</span>
                  <span className='text-sm'>{link.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        </div>

       <div className="flex flex-col items-center mt-6 lg:mt-20 px-4">
         <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-bold  ">
        Thanks for visiting
        <span className="block bg-linear-to-r from-orange-500 to-red-800 text-transparent bg-clip-text mt-2">
          VissionIR !!!
        </span>
      </h1>
      <p className="text-sm text-neutral-400 mt-4">© 2026 VissionIR <span className="inline-block h-4 border-l border-neutral-600 mx-3 align-middle" aria-hidden="true"></span> All rights reserved.</p>
      </div>
      </div>
    </footer>
  )
}
