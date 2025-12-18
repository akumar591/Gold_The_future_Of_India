import React, { useState } from "react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[url('https://images.pexels.com/photos/8436971/pexels-photo-8436971.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative px-6">
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CARD */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-full max-w-md shadow-2xl text-white">
        
        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-6">
          {isLogin ? "Welcome Back" : "Create Your Account"}
        </h2>

        {/* SWITCH BUTTON */}
        <p className="text-center text-sm mb-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-yellow-400 font-semibold cursor-pointer ml-1 hover:text-yellow-300"
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>

        {/* FORM */}
        <form className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none placeholder-gray-200"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none placeholder-gray-200"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none placeholder-gray-200"
          />

          {!isLogin && (
            <select className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none">
              <option value="" className="text-black">Select Role</option>
              <option value="Athlete" className="text-black">Athlete</option>
              <option value="Coach" className="text-black">Coach</option>
              <option value="Academy" className="text-black">Academy / Organization</option>
            </select>
          )}

          {isLogin && (
            <p className="text-right text-yellow-400 text-sm cursor-pointer hover:text-yellow-300">
              Forgot Password?
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-bold py-3 rounded-xl hover:bg-yellow-300 transition"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* OR DIVIDER */}
        <div className="flex items-center gap-4 mt-5">
          <div className="flex-1 h-[1px] bg-gray-300/40"></div>
          <span className="text-gray-300 text-sm">OR</span>
          <div className="flex-1 h-[1px] bg-gray-300/40"></div>
        </div>

        {/* GOOGLE BUTTON */}
        <button className="w-full mt-6 bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-300 transition">
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Auth;
