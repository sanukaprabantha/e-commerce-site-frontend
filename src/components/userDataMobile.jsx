import axios from "axios";
import { useEffect, useState } from "react";
import { Loader } from "./loader";

export default function UserDataMobile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token != null) {
      axios
        .get(import.meta.env.VITE_API_URL + "/api/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setUser(res.data);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-w-[150px]">
      {
        isLogoutConfirmOpen && (
            <div className="fixed z-[120px] w-full h-screen top-0 left-0 bg-black/30 ">   
                <div className="w-[300px] h-[150px] bg-primary rounded-lg p-4 flex flex-col justify-between items-center absolute  top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                    <span className="text-secondary text-center">Are you sure you want to logout?</span>
                    <div className="w-full flex justify-around">
                      <button className="bg-accent text-white px-4 py-2 rounded hover:bg-secondary"
                        onClick={() => {
                          localStorage.removeItem("token");
                          window.location.href = "/login";
                        }}
                      >Yes</button>
                      <button className="bg-accent text-white px-4 py-2 rounded hover:bg-secondary"
                        onClick={() => setIsLogoutConfirmOpen(false)}
                      >No</button>
                    </div>
                </div>        
            </div>
        )
      }
      {/* Loader */}
      {loading && (
        <div className="w-[28px] h-[28px] border-2 border-white border-b-transparent rounded-full animate-spin" />
      )}

      {/* User */}
      {user && !loading && (
        <div className="flex items-center gap-3 bg-primary/40 px-3 py-2 rounded-full border border-white/60 shadow-sm">
          <img
            src={user.image}
            alt="user"
            className="w-[38px] h-[38px] rounded-full object-cover border-2 border-white"
          />

          <span className="text-secondary font-medium text-sm">
            {user.firstName}
          </span>

          <select onChange={
            (e)=>{
                if(e.target.value=="logout"){
                    setIsLogoutConfirmOpen(true);
                }
            }
          }
            className="bg-transparent text-secondary text-sm outline-none cursor-pointer"
          >
            <option value=""></option>
            <option>Account Settings</option>
            <option>Orders</option>
            <option className="text-red-500" value={"logout"} onClick={() => setIsLogoutConfirmOpen(true)}>Logout</option>
          </select>
        </div>
      )}

      {/* Login Button */}
      {!loading && user === null && (
        <a
          href="/login"
          className="px-5 py-2 rounded-full border border-white text-white text-sm font-medium hover:bg-white hover:text-secondary transition-all duration-200 shadow-sm"
        >
          Login
        </a>
      )}
    </div>
  );
}
