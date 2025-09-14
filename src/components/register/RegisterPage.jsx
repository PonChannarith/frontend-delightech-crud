import React, { useState, useContext } from "react";
import { AiFillEye, AiFillEyeInvisible, AiOutlineMail } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const EyeToggle = ({ visible, onClick }) => (
  <span
    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition"
    onClick={onClick}
  >
    {visible ? <AiFillEyeInvisible size={22} /> : <AiFillEye size={22} />}
  </span>
);

const RegisterPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "ROLE_USER",
      acceptTerms: false,
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/,
          "Password must contain uppercase, lowercase, number, and special character"
        )
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
      acceptTerms: Yup.bool().oneOf([true], "You must accept the terms"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setMessage("");
      const payload = {
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        roles: [values.role],
      };
      try {
        const { data } = await axios.post(`${API_BASE_URL}/auths/register`, payload);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        if (setAuth) setAuth({ token: data.token, user: data.user });
        setMessage("✅ Registration successful! Redirecting...");
        setTimeout(() => {
          if (data.user.roles.includes("ROLE_ADMIN")) navigate("/admin");
          else navigate("/home");
        }, 1500);
      } catch (error) {
        setMessage(
          "❌ " +
            (error.response?.data?.message || error.message || "Registration failed")
        );
        console.error(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50 p-6 font-sans">
      <div className="grid lg:grid-cols-2 gap-10 max-w-6xl w-full shadow-2xl rounded-3xl overflow-hidden">
        {/* Form Card */}
        <div className="bg-white p-10 lg:p-14 rounded-3xl flex flex-col justify-center shadow-xl">
          <h2 className="text-3xl font-extrabold text-blue-600 mb-8 text-center font-suwannaphum">
            Create Account
          </h2>

          <form className="space-y-5" onSubmit={formik.handleSubmit}>
            {/* Full Name */}
            <div className="relative">
              <input
                name="fullName"
                type="text"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Full Name"
                className="peer w-full font-suwannaphum  px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <p className="text-red-600 text-sm mt-1">{formik.errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <AiOutlineMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Email"
                className="peer font-suwannaphum w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-600 text-sm mt-1">{formik.errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Password"
                className="w-full font-suwannaphum px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition pr-10"
              />
              <EyeToggle visible={showPassword} onClick={() => setShowPassword(!showPassword)} />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-600 text-sm mt-1">{formik.errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Confirm Password"
                className="w-full font-suwannaphum px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition pr-10"
              />
              <EyeToggle
                visible={showConfirmPassword}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="text-red-600 text-sm mt-1">{formik.errors.confirmPassword}</p>
              )}
            </div>

            {/* Role */}
            <select
              name="role"
              value={formik.values.role}
              onChange={formik.handleChange}
              className="w-full font-suwannaphum px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
            >
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>

            {/* Terms */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formik.values.acceptTerms}
                onChange={formik.handleChange}
                className="h-5 w-5 text-blue-600 rounded border-gray-300"
              />
              <span className="text-gray-700 text-sm font-suwannaphum">
                I accept the{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  terms and conditions
                </a>
              </span>
            </div>
            {formik.touched.acceptTerms && formik.errors.acceptTerms && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.acceptTerms}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full font-suwannaphum py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition disabled:opacity-60"
            >
              {formik.isSubmitting ? "Registering..." : "Register"}
            </button>

            {/* Message */}
            {message && <p className="text-center text-sm mt-3">{message}</p>}
          </form>
        </div>

        {/* Illustration */}
        <div className="hidden lg:block">
          <img
            src="../src/assets/Sign up.gif"
            alt="Register Illustration"
            className="w-full h-full object-cover rounded-3xl shadow-xl animate-fadeIn"
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
