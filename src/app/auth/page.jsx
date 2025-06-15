"use client";
import React, { useState } from "react";
import { LoginFormNursery } from "./components/LoginForm";
import { RegisterFormNursery } from "./components/RegisterForm";
// Animation styles for card flip
const cardStyle = {
  transformStyle: "preserve-3d",
  transition: "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
};

const cardFaceStyle = {
  backfaceVisibility: "hidden",
  position: "absolute",
  width: "100%",
  height: "100%",
};
const NurseryAuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    nurseryName: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log("Login submitted:", {
        email: formData.email,
        password: formData.password,
      });
      // Handle login logic here
    } else {
      console.log("Register submitted:", formData);
      // Handle registration logic here
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
      nurseryName: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-green-50 to-yellow-50 flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8">
        <div className="max-w-md text-center">
          {/* Happy Children Illustration */}
          <div className="mb-8 relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Background circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-green-200 rounded-full opacity-20"></div>

              {/* Children figures */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Child 1 */}
                  <div className="absolute top-8 left-8 w-16 h-20 bg-purple-300 rounded-full flex items-center justify-center transform rotate-12 hover:rotate-6 transition-transform duration-300">
                    <div className="w-8 h-8 bg-white rounded-full mb-2"></div>
                    <div className="absolute bottom-2 w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>

                  {/* Child 2 */}
                  <div className="absolute top-4 right-8 w-16 h-20 bg-green-300 rounded-full flex items-center justify-center transform -rotate-12 hover:-rotate-6 transition-transform duration-300">
                    <div className="w-8 h-8 bg-white rounded-full mb-2"></div>
                    <div className="absolute bottom-2 w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>

                  {/* Child 3 */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-20 bg-yellow-300 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                    <div className="w-8 h-8 bg-white rounded-full mb-2"></div>
                    <div className="absolute bottom-2 w-2 h-2 bg-yellow-600 rounded-full"></div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-16 left-1/2 w-4 h-4 bg-pink-300 rounded-full animate-bounce"></div>
                  <div className="absolute bottom-16 right-4 w-3 h-3 bg-blue-300 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 left-4 w-5 h-5 bg-purple-200 rounded-full animate-ping"></div>
                </div>
              </div>

              {/* Floating toys */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-red-300 rounded-lg transform rotate-45 animate-bounce"></div>
              <div className="absolute -top-2 -right-6 w-6 h-6 bg-blue-300 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -right-2 w-7 h-7 bg-green-300 rounded-lg transform rotate-12 animate-bounce"></div>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4 font-comic">
            Little Steps Nursery
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Where every child's journey begins with love, care, and endless
            possibilities. Join our community of nurturing educators and happy
            families.
          </p>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          {/* Card Container with 3D perspective */}
          <div className="relative" style={{ perspective: "1000px" }}>
            {/* Rotating Card */}
            <div
              style={{
                ...cardStyle,
                transform: isLogin ? "rotateY(0deg)" : "rotateY(180deg)",
              }}
              className={` relative ${
                isLogin ? "min-h-[500px]" : "min-h-[700px]"
              }`}
            >
              {/* Login Form - Front Face */}
              <div
                style={{ ...cardFaceStyle, transform: "rotateY(0deg)" }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50 hover:shadow-3xl transition-shadow duration-300"
              >
                {isLogin && <LoginFormNursery toggleForm={toggleForm} />}
              </div>

              {/* Register Form - Back Face */}
              <div
                style={{ ...cardFaceStyle, transform: "rotateY(180deg)" }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50 hover:shadow-3xl transition-shadow duration-300"
              >
                {!isLogin && <RegisterFormNursery toggleForm={toggleForm} />}
              </div>
            </div>
          </div>

          {/* Mobile Header for small screens */}
          <div className="lg:hidden text-center mt-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Little Steps Nursery
            </h1>
            <p className="text-gray-600">Where every child's journey begins</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseryAuthPage;
