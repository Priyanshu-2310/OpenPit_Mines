import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios  from "axios";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data) => {
    console.log("Form submitted ✅:", data);
    try {
        const response = await axios.post('http://localhost:3000/api/auth/login', data)
        console.log(response.data)
        const data2 = response.data
        navigate(`/dashboard/${data2._id}`)
    } catch (error) {
      alert(error)
    }
  };

  return (
    <div className="flex w-[900px] bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Left Section */}
      <div className="relative w-1/2 bg-gradient-to-br from-orange-400 via-green-600 to-blue-800 flex items-center justify-center">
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
            Already have an account? <Link to="/">Sign In</Link>
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-1/2 p-10">
        <h2 className="text-2xl font-bold mb-6">Sign up</h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium">Set password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
            <div className="flex items-center mt-2 space-x-2">
              <input
                type="checkbox"
                id="showPass"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <label htmlFor="showPass" className="text-sm">
                Show password
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-3 rounded-lg font-semibold hover:opacity-90"
          >
            Sign up →
          </button>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-2 text-sm text-gray-500">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Google Sign In */}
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
        </form>
      </div>
    </div>
  );
};

export default Login;
