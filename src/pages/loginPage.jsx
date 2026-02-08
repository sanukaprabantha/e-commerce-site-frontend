import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const googleLogin = useGoogleLogin({
    onSuccess:(res)=>{
        axios.post(import.meta.env.VITE_API_URL + "/api/users/googlelogin",{
            token:res.access_token
          }).then(res => {
            localStorage.setItem("token", res.data.token);
            toast.success("Login successful!");
            const user = res.data.user;
            if (user.role == "admin") {
              navigate("/admin");
            } else {
              navigate("/");
            }
          })
    },})


  async function login() {
    try {
      const response = await axios.post(
        import.meta.env.VITE_API_URL + "/api/users/login",
        {
          email: email,
          password: password,
        }
      );

      localStorage.setItem("token", response.data.token);

      const user = response.data.user;
      if (user.role == "admin") {
        navigate("/admin");
        toast.success("Login successful!");
      } else {
        navigate("/");
        toast.success("Login successful!");
      }
    } catch (e) {
      console.error("Login failed:", e);
      toast.error("Login failed. Please check your credentials.");
    }
  }

  return (
    <div className="w-full h-screen bg-[url('/bgimg.jpg')] bg-cover bg-center flex items-center relative">

      {/* LEFT SIDE (UNCHANGED) */}
      <div className="gap-8 flex flex-col bg-secondary/40 w-[50%] h-full justify-center p-20">
        <h1 className="text-5xl font-bold tracking-wide text-primary drop-shadow-xl">
          <span className="text-[#757575]">Crystal</span>{" "}
          <span className="text-accent">Beauty</span>{" "}
          <span className="text-[#757575]">Clear</span>
        </h1>

        <p className="text-primary/90 mt-4 text-lg leading-relaxed">
          Crystal Beauty Clear celebrates the art of self-care and modern beauty.
          We believe every person deserves to feel confident, radiant, and uniquely
          themselves. Our collection of cosmetics and skincare is crafted to enhance
          natural charm with gentle ingredients, elegant textures, and timeless style.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%] h-full bg-secondary/40 flex items-center justify-end relative">

        {/* 🔽 ONLY THIS DIV IS CHANGED */}
        <div className="w-full max-w-md mr-20 p-10 bg-white/2 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 flex flex-col items-center gap-6 absolute right-[100px]">

          {/* Logo */}
          <img
            src="/logo.png"
            alt="CBC Logo"
            className="w-28 drop-shadow-2xl"
          />

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-3xl font-semibold tracking-wide text-primary drop-shadow-md">
              Welcome Back
            </h1>
            <p className="text-sm text-primary/70 mt-1">
              Sign in to continue
            </p>
          </div>

          {/* Inputs */}
          <div className="flex flex-col w-full gap-4 mt-2">
            <input
              onChange={(e) => { setEmail(e.target.value) }}
              type="email"
              placeholder="Email Address"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            <input
              onChange={(e) => { setPassword(e.target.value) }}
              type="password"
              placeholder="Password"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-accent hover:text-accent/80 hover:underline transition"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            onClick={login}
            className="w-full h-12 rounded-xl bg-accent text-secondary font-semibold text-lg shadow-lg hover:bg-accent/80 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Login
          </button>

          <button
            onClick={googleLogin}
            className="w-full h-12 rounded-xl bg-accent text-secondary font-semibold text-lg shadow-lg hover:bg-accent/80 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Google Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-xs text-primary/60">OR</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          {/* Sign Up */}
          <div className="text-center text-sm text-primary/70">
            Don’t have an account?{" "}
            <Link to="/register" className="text-accent hover:text-accent/80 hover:underline transition">
                Sign Up
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
