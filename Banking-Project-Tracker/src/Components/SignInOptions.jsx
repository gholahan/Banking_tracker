import React from 'react'
import { FcGoogle } from "react-icons/fc";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaApple } from "react-icons/fa";

const SignInOptions = () => {
  return (
    <div className='flex sm:flex-wrap gap-3.5 justify-between px-11'>
        <button type="button" className='flex gap-2 items-center py-2 px-3 bg-white rounded-md cursor-pointer border-3 border-black/15 shadow-md'>
            <FcGoogle size={25}/>
            <span>Goggle</span>
        </button>
        <button type="button">
            <FaFacebook size={25} color='#1877F2'/>
        </button>
        <button type="button">
            <FaApple size={25}/>
        </button>
        <button type="button">
            <FaXTwitter size={25}/>
        </button>
    </div>
  )
}

export default SignInOptions