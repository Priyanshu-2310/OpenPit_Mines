import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

const Sign = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  // Watch password for confirm password validation
  const password = watch("password");

  const onSubmit = async (data) => {
    setLoading(true);
    setApiError("");
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        data
      );
      console.log("✅ User Registered:", response.data);

      reset(); // Reset form
      console.log(response.data);
      const data2 = response.data;
      navigate(`/dashboard/${data2._id}`);
    } catch (error) {
      console.error("❌ Registration Error:", error);
      if (error.response && error.response.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen ">
      <div className="flex w-[1000px]  h-[80vh] bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Left Section */}
        <div className="relative w-1/2 px-10 bg-gradient-to-br from-orange-400 via-green-600 to-blue-800 flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
          <div className="bg-black/40 rounded-2xl p-8 text-white z-10">
            <p className="uppercase text-sm font-bold tracking-wide">Draco</p>
            <h2 className="mt-4 text-2xl font-semibold">
              Our AI-powered system predicts rockfalls in open-pit mines with
              high accuracy
            </h2>
            <p className="mt-2 text-sm opacity-90">
              It collects data from sensors (inclinometers, piezometers, GNSS,
              weather data, and DEM models), analyzes slope stability in real
              time, and generates early warnings.
              <br />
              This helps mine operators reduce risks, protect workers, and
              prevent costly accidents by acting before a rockfall occurs.
            </p>
            <p className="mt-6 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 p-10 overflow-y-auto">
          <h2 className="text-2xl font-bold mb-6">Sign up</h2>

          {apiError && (
            <p className="mb-4 text-red-500 font-medium">{apiError}</p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* First & Last Name */}
            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="text-sm font-medium">First Name</label>
                <input
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                  type="text"
                  placeholder="Enter first name"
                  className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="w-1/2">
                <label className="text-sm font-medium">Last Name</label>
                <input
                  {...register("lastName", {
                    required: "Last name is required",
                  })}
                  type="text"
                  placeholder="Enter last name"
                  className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email address</label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Enter a valid email",
                  },
                })}
                type="email"
                placeholder="Enter your email"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 chars",
                  },
                })}
                type="password"
                placeholder="Enter password"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-medium">Confirm Password</label>
              <input
                {...register("confirmPassword", {
                  required: "Confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                type="password"
                placeholder="Re-enter password"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="text-sm font-medium">Role</label>
              <select
                {...register("role", { required: "Select a role" })}
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="">Select role</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
              </select>
              {errors.role && (
                <p className="text-red-500 text-sm">{errors.role.message}</p>
              )}
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Signing up..." : "Sign up →"}
            </button>

            {/* Divider */}
            <div className="flex items-center my-4">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="px-2 text-sm text-gray-500">or</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>

            {/* Google Button */}
            <button
              type="button"
              className="w-full flex items-center justify-center border py-3 rounded-lg hover:bg-gray-50"
            >
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google"
                className="w-5 h-5 mr-2"
              />
              Continue with Google
            </button>

            {/* Sign In link */}
            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-green-600 font-semibold">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Sign;
