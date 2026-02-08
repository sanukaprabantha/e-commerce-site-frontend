import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  async function register() {
    try {
      const response = await axios.post(
        import.meta.env.VITE_API_URL + "/api/users/register",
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
      <div className="w-[50%] h-full bg-secondary/40 flex items-center justify-center relative b">

        {/* ✅ FIXED REGISTER DIV */}
        <div className="w-full  max-w-md p-10 bg-white/2 backdrop-blur-2xl rounded-3xl shadow-2xl border absolute border-white/20 flex flex-col items-center gap-4">

          <img
            src="/logo.png"
            alt="CBC Logo"
            className="w-28 drop-shadow-2xl"
          />

          <div className="text-center">
            <h1 className="text-3xl font-semibold tracking-wide text-primary drop-shadow-md">
              Welcome
            </h1>
          </div>

          <div className="flex flex-col w-full gap-4 mt-2">
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="Email Address"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            <input
              onChange={(e) => setFirstName(e.target.value)}
              type="text"
              placeholder="First Name"
              autoComplete="given name"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            <input
              onChange={(e) => setLastName(e.target.value)}
              type="text"
              placeholder="Last Name"
              autoComplete="family name"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />

            <input
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm Password"
              className="w-full h-12 px-4 rounded-xl bg-white/80 text-secondary shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-all"
            />
          </div>

          <button
            onClick={register}
            className="w-full h-12 rounded-xl bg-accent text-secondary font-semibold text-lg shadow-lg hover:bg-accent/80 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Register
          </button>

          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-xs text-primary/60">OR</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          <div className="text-center text-sm text-primary/70">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-accent hover:text-accent/80 hover:underline transition"
            >
              Sign In
            </Link>
          </div>

        </div>
      </div>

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
    </div>
  );
}
