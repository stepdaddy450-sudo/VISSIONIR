import { Link, useNavigate } from "react-router-dom";
import React from "react";

const Signin = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-4">
      <div className="w-full max-w-md bg-neutral-900 p-8 rounded-2xl shadow-lg border border-neutral-800 relative">
        
        {/* Close Button */}
        <button
            onClick={() => navigate('/')}
            aria-label="Back to Home"
            className="absolute right-4 top-4 text-lg bg-neutral-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            ✕
          </button>

        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Welcome Back
        </h2>
        <p className="text-center text-neutral-400 mb-6">
          Sign in to your account
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-md bg-neutral-800 text-white border border-neutral-700 focus:border-orange-500 outline-none"
              required
            />
          </div>

          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-orange-500">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-linear-to-r from-orange-500 to-orange-700 rounded-md text-white font-semibold"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-neutral-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-orange-500">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
