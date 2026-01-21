import React,{useState} from 'react'
import Title from '@/components/Title'
import FormInput from '@/components/Input'
import { Label } from '@/components/ui/label'
import { Checkbox } from "@/components/ui/checkbox"
import SignInOptions from '@/components/SignInOptions'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Link } from 'react-router-dom'
import { logInWithEmail } from '@/firebase/auth'
import { toast } from 'react-toastify'
import { auth } from '@/firebase/firebase'
import { browserSessionPersistence, setPersistence } from 'firebase/auth'

const LogIn = () => {
  const passwordRules = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(/[A-Z]/, "Must contain at least one uppercase letter")
  .matches(/[a-z]/, "Must contain at least one lowercase letter")
  .matches(/[0-9]/, "Must contain at least one number")
  .matches(/[@$!%*?&#]/, "Must contain at least one special character")
  .required("Password is required");
 
  const [formError, setFormError] = useState(null);
  
  const formik = useFormik({
    initialValues: {
        email: '',
        password: '',
        rememberMe: false
    },
    validationSchema: Yup.object({
        email: Yup.string().email('Invalid email address').required('Required'),
        password: passwordRules,
        rememberMe:Yup.boolean(),
    }),
    onSubmit:async (values) => {
        try {
          setPersistence(
            auth,
            values.rememberMe ? browserSessionPersistence : undefined
          )

          const userDetails = await logInWithEmail(values.email, values.password);
          console.log(userDetails.user);
          console.log(userDetails.user.email, 'logged in successfully')
        } catch (error) {
          if(error.code === 'auth/invalid-credential'){
               setFormError("Invalid email or password")
          }
          if(error.code === 'auth/network-request-failed'){
            toast.error('connect to internet')
          }
          
        }
      }
      })
   
   const { values, handleSubmit, setFieldValue, isSubmitting} = formik;
  return (
    <div className='flex items-center justify-center min-h-screen bg-blue-200'>
        <div className='max-w-md w-full p-8 rounded-lg text-black shadow-md bg-white'>
            <form onSubmit={handleSubmit}>
                 <Title title={'Sign in'}/>
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              formik={formik}
              
            />
            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              formik={formik}
            />

            <div className='flex justify-between'>
                <div className='flex items-center gap-2'>
                   <Checkbox
                    id = 'rememberMe'
                    checked={values.rememberMe}
                    onCheckedChange={(val)=>setFieldValue('rememberMe',Boolean(val))}
                    className='bg-background'
                    />
                    <Label className='text-gray-500' htmlFor='rememberMe'>Remember me</Label>
                </div>
                <Link className='text-sm'>
                    Forget password
                </Link>
            </div>

            {formError && (
             <p className="text-red-500 text-sm text-center mt-2">
               {formError}
             </p>
            )}
            {/* sign in button */}      
             <button
              disabled ={isSubmitting}
              type="submit"
              className='text-lg w-full bg-blue-700 text-white rounded-lg py-4 mt-9 hover:bg-blue-900 transition-colors disabled:cursor-not-allowed disabled:opacity-50'> 
              {isSubmitting ? (
                <div className ='flex gap-1 text-center justify-center items-center'>
                  <div className="text-lg w-4 h-4 border-t-2 border-white rounded-full animate-spin"></div>
                  <span>logging you in...</span>
                </div>
              ) : (
                  "Sign in"
              )}
            </button>
          <div className='my-10 flex items-center'>
            <span className='border-t border-gray-300 grow'></span>
            <p className='mx-2 text-sm'>Or continue with</p>
            <span className='border-t border-gray-300 grow'></span>
          </div>
          {/* other options  */}
            <SignInOptions/>
            <div className='flex mt-15 text-center  justify-center'>
                <p className='text-gray-600'>Do you have an account?</p>
                <Link
                 to={'/signup'}
                 className='cursor-pointer ml-2'>
                    Create Account
                </Link>
            </div>
            </form>
        </div>
    </div>
  )
}

export default LogIn