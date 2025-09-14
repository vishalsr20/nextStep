import { Routes, Route } from "react-router-dom"
import Login from "./components/Login"
import Navbar from "./components/Navbar"
import { useEffect, useState } from "react"
import Signup from "./components/Signup"
import Home from "./components/Home"
import bgimage from "./assets/bg-image.jpg"
import CreateRoadMap from "./components/CreateRoadMap"
import GeneratedRoadMap from "./components/GeneratedRoadMap"
import Todo from "./components/Todo"

function App() {
  const [isLogin, setIsLogin] = useState(false)

  useEffect(() => {
    const localData = localStorage.getItem("nextStep")
    if (localData) {
      setIsLogin(true)
    }
  }, []) // run only once on mount

  return (
    <div
      className="text-white bg-cover min-h-screen"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      <Navbar isLogin={isLogin} setIsLogin={setIsLogin} />
      <Routes>
        <Route path="/login" element={<Login isLogin={isLogin} setIsLogin={setIsLogin} />} />
        <Route path="/signup" element={<Signup isLogin={isLogin} setIsLogin={setIsLogin} />} />
        <Route path="/" element={<Home />} />
        <Route path="/createroadmap" element={<CreateRoadMap />} />
        <Route path="/generatedroadmap" element={<GeneratedRoadMap />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </div>
  )
}

export default App
