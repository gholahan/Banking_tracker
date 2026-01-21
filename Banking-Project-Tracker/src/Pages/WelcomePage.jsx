import Title from '@/components/Title'
import React from 'react'
import { Link } from 'react-router-dom'

const WelcomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div
          className="hidden md:block bg-cover bg-center"
          style={{ backgroundImage: "url('/images/welcome-bg.jpg')", minHeight: 420 }}
          aria-hidden="true"
        >
          <div className="w-full h-full bg-black/30 flex items-center justify-center">
            <h2 className="text-white text-2xl font-bold">Banking Tracker</h2>
          </div>
        </div>

        <div className="p-8 md:p-12 flex flex-col justify-center items-start">
          <div className="w-full mb-4">
            <Title title={'Welcome Back'} classes={'text-3xl md:text-4xl font-extrabold'} />
            <p className="mt-3 text-sm md:text-base text-gray-600">
              We’re glad to see you. Pick up where you left off and enjoy a seamless experience designed just for you.
            </p>
          </div>

          <div className="w-full mt-6 space-y-3">
            <Link
              to={'/login'}
              className="block w-full md:w-auto text-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Sign in
            </Link>

            <Link
              to={'/signup'}
              className="block w-full md:w-auto text-center px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Create an Account
            </Link>

            <Link to={'/'} className="inline-block text-sm text-gray-600 hover:underline mt-2">
              Continue as Guest
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default WelcomePage