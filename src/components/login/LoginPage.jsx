// LoginPage.jsx
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../context/AuthContext";
import LoginGif from "../../assets/Computer login (2).gif";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const handleLogin = async (values) => {
    setErrorMessage("");
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auths/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const text = await response.text();
        setErrorMessage(text || "Invalid credentials or server error.");
        setIsLoading(false);
        return;
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      if (setAuth) setAuth({ token: data.token, user: data.user });

      if (data.user.roles?.includes("ROLE_ADMIN")) navigate("/admin");
      else navigate("/");
    } catch (err) {
      console.error(err);
      setErrorMessage("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert("Google login clicked!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 sm:px-6">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Left Form Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-2 text-center font-suwannaphum">
            Login
          </h2>
          <p className="mb-6 text-gray-600 font-suwannaphum text-center text-sm sm:text-base">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline font-suwannaphum"
            >
              Register
            </Link>
          </p>

          {errorMessage && (
            <p className="text-red-500 text-sm mb-4 text-center">
              {errorMessage}
            </p>
          )}

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
          >
            {() => (
              <Form className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-suwannaphum">
                    Email
                  </label>
                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="mt-1 font-suwannaphum block w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Password */}
                {/* Password */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 font-suwannaphum">
                    Password
                  </label>
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    className="mt-1 block font-suwannaphum w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  {/* Eye Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-7 mt-[2px] flex items-center justify-center w-8 h-8 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition"
                  >
                    {showPassword ? (
                      <AiFillEyeInvisible size={20} />
                    ) : (
                      <AiFillEye size={20} />
                    )}
                  </button>

                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Remember & Forgot */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 text-sm font-suwannaphum">
                  <label className="flex items-center gap-2 font-suwannaphum">
                    <Field
                      type="checkbox"
                      name="remember"
                      className="w-4 h-4"
                    />{" "}
                    Remember me
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-blue-600 hover:underline font-suwannaphum"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>

                {/* Google Login */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full font-suwannaphum flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 font-semibold hover:bg-gray-100 transition"
                >
                  <FcGoogle size={24} /> Login with Google
                </button>
              </Form>
            )}
          </Formik>
        </div>

        {/* Right Image Section */}
        <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-4 sm:p-8">
          <img
            src={LoginGif}
            alt="Login Illustration"
            className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full max-h-72 sm:max-h-96 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
