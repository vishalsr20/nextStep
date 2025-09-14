import  { useState } from 'react'
import { ToastContainer,toast } from 'react-toastify';
import image from "../assets/nextStep-removebg-preview.png"
import axios from 'axios';
import { GenerateRoutes } from '../../utils/API';
import { useNavigate } from 'react-router-dom';
const CreateRoadMap = () => {
  const navigate = useNavigate()
  const [ values, setValues]= useState({
    skill:"",experience:"",time:"",goal:""
  })

  function ChangeHandler(e){
    setValues({
      ...values,
      [e.target.name]:e.target.value
    })
  }
  const storeData = localStorage.getItem("nextStep")
  let email="";

  if (storeData) {
    try {
      const parsedData = JSON.parse(storeData); // Parse the JSON string
      email = parsedData.email; // Get the email
    } catch (error) {
      console.error("Error parsing localStorage data:", error);
    }
  }

  const SubmitHandler =async (e) =>{
    e.preventDefault();
    
    const {skill,experience,time,goal} = values
    try{
      const {data} = await axios.post(GenerateRoutes,{
        skill,experience,time,goal,email
      })
      if(data.success === false){
        toast.error("All fileds are required")
      }else{
        toast.success("Roadmap generated")
        navigate("/generatedroadmap")
        
      }
    }catch(error){
      console.log("Error in fronted ",error.message)
    }
  }
  return (
    <div className="flex flex-col lg:flex-row max-w-4xl mx-auto my-10 border rounded-lg shadow-lg overflow-hidden">
   
      <div className="w-full lg:w-full bg-gray-100 p-8 flex flex-col justify-center items-center">
        {/* Header */}
        <div className="flex items-center mb-6">
          <img
            src={image}
            alt="Logo"
            width={50}
            className="rounded-lg object-contain mr-3"
          />
          <h1 className="text-3xl font-bold text-gray-700 hover:text-teal-500 transition-all duration-200 cursor-pointer">
            Create Account
          </h1>
        </div>

        {/* Form */}
        <form
          onSubmit={SubmitHandler}
          className="w-full space-y-4"
        >
          {/* Name Input */}
          <input
            type="text"
            placeholder="Enter skill you want to master"
            name="skill"
            onChange={(e) => ChangeHandler(e)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
          />

          {/* Email Input */}
          <select
      name="experience"
      onChange={(e) => ChangeHandler(e)}
      className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
      >
    <option value="">Select experience level</option>
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
    <option value="advanced">Advanced</option>
    </select>

          {/* Password Input */}
          <input
            type="number"
            placeholder="Enter time duration / days"
            name="time"
            onChange={(e) => ChangeHandler(e)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
          />

          {/* Confirm Password Input */}
          <input
            type="text"
            placeholder="Enter your goal"
            name="goal"
            onChange={(e) => ChangeHandler(e)}
            className="w-full p-3 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 focus:ring focus:ring-teal-200 focus:outline-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-amber-400 text-white py-3 rounded-lg font-semibold hover:bg-amber-500 transition-all duration-200"
            
          >
            Submit
          </button>
        </form>


      </div>
      <ToastContainer/>
    </div>
  );
}

export default CreateRoadMap
