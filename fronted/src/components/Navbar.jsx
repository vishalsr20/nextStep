import React, { useState, useEffect } from "react";
import { 
  Home, Map, CheckSquare, LogOut, LogIn, UserPlus, Plus, Menu, X, Sparkles 
} from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Navbar = ({ isLogin = true, setIsLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const LogoutHandler = () => {
    setIsLogin(false);
    localStorage.removeItem("nextStep");
    toast.success("Logout");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    navigate(path); // ✅ now it actually navigates
    setIsMobileMenuOpen(false);
  };

  const navigationItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "RoadMap", path: "/generatedroadmap", icon: Map },
    { name: "Todo", path: "/todo", icon: CheckSquare },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-900/90 backdrop-blur-xl border-b border-white/10 shadow-2xl"
            : "bg-slate-900/60 backdrop-blur-sm border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => navigate("/")}
            >
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300 group-hover:scale-110">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                nextStep
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.path)}
                    className="group flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 relative overflow-hidden"
                  >
                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm font-medium">{item.name}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"></div>
                  </button>
                );
              })}
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {isLogin ? (
                <>
                  <button
                    onClick={() => handleNavigation("/createroadmap")}
                    className="group flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-4 py-2 rounded-lg text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-200 transform hover:scale-105"
                  >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
                    <span className="text-sm">Create RoadMap</span>
                  </button>

                  <button
                    onClick={LogoutHandler}
                    className="group flex items-center space-x-2 px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 rounded-lg transition-all duration-200 transform hover:scale-105"
                  >
                    <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleNavigation("/login")}
                    className="group flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 transform hover:scale-105"
                  >
                    <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    <span className="text-sm font-medium">Login</span>
                  </button>

                  <button
                    onClick={() => handleNavigation("/signup")}
                    className="group flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-4 py-2 rounded-lg text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-200 transform hover:scale-105"
                  >
                    <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm">Sign Up</span>
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-screen opacity-100 border-t border-white/10" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 py-6 space-y-4 bg-slate-900/95 backdrop-blur-xl">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.path)}
                  className="w-full group flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-left"
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}

            <div className="pt-4 border-t border-white/10 space-y-3">
              {isLogin ? (
                <>
                  <button
                    onClick={() => handleNavigation("/createroadmap")}
                    className="w-full group flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-4 py-3 rounded-lg text-white font-medium shadow-lg transition-all duration-200"
                  >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
                    <span>Create RoadMap</span>
                  </button>

                  <button
                    onClick={LogoutHandler}
                    className="w-full group flex items-center justify-center space-x-2 px-4 py-3 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 rounded-lg transition-all duration-200"
                  >
                    <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleNavigation("/login")}
                    className="w-full group flex items-center justify-center space-x-2 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                  >
                    <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    <span className="font-medium">Login</span>
                  </button>

                  <button
                    onClick={() => handleNavigation("/signup")}
                    className="w-full group flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-4 py-3 rounded-lg text-white font-medium shadow-lg transition-all duration-200"
                  >
                    <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                    <span>Sign Up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="h-16"></div>
    </>
  );
};

export default Navbar;
