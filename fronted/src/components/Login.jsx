import { Link, useNavigate } from "react-router-dom";
import image from "../assets/nextStep-removebg-preview.png";
import { useState } from "react";
import Log from "../assets/login.jpg";
import axios from "axios"
import { LoginRoutes } from "../../utils/API";
import { toast } from "react-toastify";
const Login = ({isLogin,setIsLogin}) => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const SubmitHandler =async (e) =>{
    e.preventDefault();
  

    try{
      const { email, password} = values;
      const {data} =await axios.post(LoginRoutes,{
        email,password
      })
      if(data.success === false){
        toast.error(data.message || "Please filled all details correctly")
      }else{
        localStorage.setItem("nextStep",JSON.stringify(data))
       
        toast.success("Logged in successfully")
        setIsLogin(true)
        navigate("/createroadmap")
        
      }

    }catch(error){
      console.log("Error in fronted",error)
    }
  }

  function ChangeHandler(e) {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="flex flex-col shadow-md shadow-teal-200 mx-auto lg:flex-row justify-center items-center max-w-4xl mt-14 border rounded-lg s overflow-hidden">
      {/* Left Image Section */}
      <div className="hidden lg:block lg:w-1/2">
        <img src={Log} alt="Login Page Illustration" className="w-full h-full object-cover" />
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-1/2 bg-gray-100 p-8 flex flex-col justify-center items-center">
        {/* Header */}
        <div className="flex items-center mb-6">
          <img
            src={image}
            alt="Logo"
            width={50}
            className="rounded-lg object-contain mr-3"
          />
          <h1 className="text-3xl font-bold text-gray-700 hover:text-teal-500 transition-all duration-200 cursor-pointer">
            Login
          </h1>
        </div>

        {/* Form */}
        <form
          onSubmit={SubmitHandler}
          className="w-full space-y-4"
        >
          {/* Email Input */}
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            onChange={(e) => ChangeHandler(e)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
          />

          {/* Password Input */}
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            onChange={(e) => ChangeHandler(e)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-amber-400 text-white py-3 rounded-lg font-semibold hover:bg-amber-500 transition-all duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="w-full border-t my-4 border-gray-300"></div>

        {/* Additional Actions */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-500 font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>

          <button
            className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-200"
          >
            Forgotten Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
