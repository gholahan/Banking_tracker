import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react";
import { FaRegEyeSlash, FaRegEye } from 'react-icons/fa'


const FormInput = ({
  label,
  name,
  type = "text",
  placeholder,
  formik,
}) => {
  const { values, errors, touched, handleChange, handleBlur } = formik
  const [hidePassword, setHidePassword] = useState(true);

  return (
    <div className="flex flex-col gap-3.5 mb-6">
      <Label htmlFor={name} className="text-md">
        {label}
      </Label>
      <div className="relative">
      <Input
        id={name}
        name={name}
        type={type === "password" && hidePassword ? "password" : "text"}
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className="bg-background py-5.5"
      />

      {type === "password" && (
        <span
          onClick={() => setHidePassword(!hidePassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
        >
          {hidePassword ? <FaRegEyeSlash /> : <FaRegEye />}
        </span>
      )}
      </div>
       {errors[name] && touched[name] && (
        <p className="text-red-500 text-sm">{errors[name]}</p>
      )}
    </div>
  )
}

export default FormInput
