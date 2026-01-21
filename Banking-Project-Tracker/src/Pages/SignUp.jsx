import React from 'react'
import SignInOptions from '@/components/SignInOptions';
import Title from '@/components/Title';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import FormInput from '@/components/Input';
import { signUpWithEmail } from '@/firebase/auth';
import { toast } from 'react-toastify';
import { db } from '@/firebase/firebase'; 
import {doc,setDoc, serverTimestamp} from 'firebase/firestore'

const passwordRules = Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/[@$!%*?&#]/, "Must contain at least one special character")
    .required("Password is required");

const SignUp = () => {
  const formik = useFormik({ 
    initialValues:{
        fullname:"",
        email: '',
        number: '',
        password: ''
    },
    validationSchema: Yup.object({
        fullname: Yup.string().required(),
        email: Yup.string().email('enter a a valid email').required(),
        number: Yup.string().matches(/^\d+$/, "Only numbers allowed").required("Number is required"),
        password:passwordRules
      
      }),

   onSubmit: async (val) => {
    try {
      const userDetails = await signUpWithEmail(val.email, val.password);

      await setDoc(doc(db, 'users', userDetails.user.uid), {
        uid: userDetails.user.uid,
        fullname: val.fullname,
        email: val.email,
        number: val.number,
        createdAt: serverTimestamp(),
      });

    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setFieldError("email", "Email already in use");
      }
      if (error.code === 'auth/network-request-failed') {
        toast.error('connect to internet');
      }
    }
  }

  })

   const {handleSubmit,setFieldError, isSubmitting} = formik;
   
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-200">
      <div className='text-black text-center max-w-lg h-full p-8 w-full rounded-lg bg-white shadow-lg'>
        <form onSubmit={handleSubmit}>
          <Title title = {"Create your account"}/>
          <FormInput
            label="Fullname"
            name="fullname"
            type="text"
            placeholder="Enter your fullname"
            formik={formik}
          />

          <FormInput
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email"
            formik={formik}
            />

          <FormInput
            label="Phone Number"
            name="number"
            type="text"
            placeholder="Enter your phone number"
            formik={formik}
          />

          <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              formik={formik}
            />
            {/* sign up button */}
           <button
             disabled ={isSubmitting}
              type="submit"
              className='text-lg w-full bg-blue-700 text-white rounded-lg py-4 mt-9 hover:bg-blue-900 transition-colors disabled:cursor-not-allowed disabled:opacity-50'> 
              {isSubmitting ? (
                <div className ='flex gap-1 text-center justify-center items-center'>
                  <div className="text-lg w-4 h-4 border-t-2 border-white rounded-full animate-spin"></div>
                  <span>creating your account...</span>
                </div>
              ) : (
                  "Sign up"
              )}
            </button>
          <div className='my-10 flex items-center'>
            <span className='border-t-2 border-gray-300 grow'></span>
            <p className='mx-2 text-sm'>Or continue with</p>
            <span className='border-t border-gray-300 grow'></span>
          </div>
          {/* other options  */}
          <SignInOptions/>
          <div className='flex mt-9 text-center  justify-center'>
            <p className='text-gray-600'>Already have an account?</p>
            <Link
            to={'/login'} className='cursor-pointer ml-2'>
              Sign in
            </Link>
          </div>
        </form> 
      </div>

    </div>
  )
}

export default SignUp