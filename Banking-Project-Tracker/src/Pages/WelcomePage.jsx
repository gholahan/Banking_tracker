import Title from '@/components/Title'
import React from 'react'
import {Link} from 'react-router-dom'

const WelcomePage = () => {
  return (
    <div className='h-screen flex items-center justify-center bg-blue-200'>
       <div className='relative flex flex-col h-full max-w-md w-full text-center rounded-lg overfl  ow-hidden shadow-lg '>
           <div className='flex-1 bg-cover bg-center bg-no-repeat' style={{ backgroundImage:"url('/images/welcome-bg.jpg')" }}> 
             {/* wait till we have the image */}
           </div>
           <div className='-mt-16 z-10 rounded-t-2xl flex flex-col items-center bg-brown-100 p-5'>
            <div className='h-1 w-14 bg-black rounded-full'></div>
            <Title title={'Welcome Back'} classes={'text-3xl py-4.5 font-bold'}/>
            <p className="mt-3 mb-10 text-sm leading-relaxed text-gray-700">
              We’re glad to see you. Pick up where you left off and enjoy a seamless experience designed just for you.
            </p>
           
            <Link
              to={'/login'}
              className=' w-full bg-blue-700 text-black rounded-lg py-4 hover:bg-[#331dc2] transition-colors border-2 border-black'> 
                 Sign in
            </Link>
            <Link
              to={'/signup'}
              className=' w-full bg-white border-2 border-black text-gray-400 rounded-lg py-4 mt-5 hover:bg-[#7c341d] hover:text-white transition-colors'> 
                 Create an Account
            </Link>
            <a className='cursor-pointer text-black hover:text-gray-600 py-5 text-center text-md'>
              Continue as Guest
            </a> 
           </div>
       </div>
    </div>
  )
}

export default WelcomePage