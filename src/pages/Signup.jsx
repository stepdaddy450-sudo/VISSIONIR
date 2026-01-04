import React from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="w-full max-w-md bg-neutral-900 p-8 rounded-2xl shadow-lg border border-neutral-700 relative">
        
        {/* Close Button */}
         <button
            onClick={() => navigate('/')}
            aria-label="Back to Home"
            className="absolute right-4 top-4 text-lg bg-neutral-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            ✕
          </button>

        <h2 className="text-3xl font-bold text-center mb-6">
          Create an Account
        </h2>

        <form className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm mb-1">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full px-4 py-2 rounded-md bg-orange-600 text-white hover:bg-orange-500 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-neutral-400 mt-6">
          Already have an account?{" "}
          <a href="/signin" className="text-orange-400 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
