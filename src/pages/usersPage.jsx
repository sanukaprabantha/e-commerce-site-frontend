import axios from "axios";
import { useEffect, useState } from "react";
import { FaEdit, FaRegPlusSquare, FaRegTrashAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { Loader } from "../components/loader";
import toast from "react-hot-toast";
import { MdOutlineAdminPanelSettings, MdOutlineVerifiedUser } from "react-icons/md";

function UserBlockConfirm(props){
  const email=props.email;
  const close=props.close;
  const refresh=props.refresh;

function BlockUser(){
  axios.delete(
    // import.meta.env.VITE_API_URL + "/api/product/" + productid,
    // {
    //   headers: {
    //     Authorization: "Bearer " + localStorage.getItem("token"),
    //   },
    // }
  )
  .then((response) => {
    console.log("Product deleted successfully");
    close();
    toast.success("Product deleted successfully");
    refresh();
  })
  .catch((error) => {
    console.error("Failed to delete product", error);
  });
}


  return (<div className="fixed left-0 top-0 w-full h-screen bg-[#00000050] z-[100]  flex justify-center items-center">
      <div className="w-[500px] h-[200px] bg-white flex flex-col relative justify-center items-center gap-[40px]"> 
          <button className="w-[40px] h-[40px] bg-red-900 absolute top-[-42px] right-[-42px] text-white font-bold rounded-xl flex justify-center items-center hover:bg-red-800"
            onClick={close}>
                X
          </button>
          <p className="text-xl  font-semibold">Are you sure you want to block the user with email {email}?</p>
          <div className="flex flex-row gap-[100px]">
            <button className="w-[100px] bg-accent"
            onClick={BlockUser}>
              Yes</button>
            <button className="w-[100px] bg-red-700"
            onClick={close}>
              No</button>
          </div>
      </div>
  </div>
  )
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [isBlockConfirmVisible, setIsBlockConfirmVisible] = useState(false);
  const [userToBlock, setUserToBlock] = useState(null);
  const [isLoading,setIsLoading]=useState(true);

  const navigate = useNavigate();


  useEffect(() => {
    
    if (isLoading){
      const token=localStorage.getItem("token");
      if(token==null){
        toast.error("Please login to access admin panel.");
        navigate("/login");
        return;
      }
      axios
      .get(import.meta.env.VITE_API_URL + "/api/users/allusers"
        ,{headers:{
          Authorization:`Bearer ${token}`,
        }})
      
      .then((response) => {
        console.log(response.data);
        setUsers(response.data);
        setIsLoading(false);
      });
    }
   }, [isLoading]);

  return (
    <div className="w-full h-full p-5 bg-primary">
       {
        //prop comes as a close function in call of component
        isBlockConfirmVisible && <UserBlockConfirm refresh={() => setIsLoading(true)} email={userToBlock.email}  close={() => setIsBlockConfirmVisible(false)} />
       }
      
      <div className="w-full bg-white rounded-xl shadow-md border border-accent/30 overflow-hidden">
        <div className="px-6 py-4 bg-secondary text-primary text-lg font-semibold">
          <h1 className="text-lg font-semibold text-secondary">Users</h1>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {users.length} Total Users
          </span>
        </div>
      
        {isLoading?<Loader/>:
        <table className="w-full text-center text-secondary">
          <thead className="bg-accent/40 text-secondary font-semibold">
            <tr>
              <th className="py-3">Image</th>
              <th className="py-3">Email</th>
              <th className="py-3">First Name</th>
              <th className="py-3">Last Name</th>
              <th className="py-3">Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => {
              return (
                <tr
                  key={user.email}
                  className="hover:bg-accent/20 transition-all border-b border-accent/20"
                >
                  <td className="py-3">
                    <img
                      src={user.image}
                      referrerPolicy="no-referref"
                      className={"w-16 h-16 rounded-full object-cover mx-auto shadow border-2" +(user.isBlock ? "border-red-500" : "border-green-500")}
                      alt={user.firstName}
                    />
                  </td>
                  <td className="py-3">
                    {user.email}{user.isEmailVerified&& <MdOutlineVerifiedUser />}
                  </td>
                  <td className="py-3 font-medium">{user.firstName}</td>
                  <td className="py-3 text-sm">{user.lastName}</td>
                  <td className="py-3 text-sm">
                    {user.role === "admin" && <MdOutlineAdminPanelSettings className="mx-auto text-accent" />}
                  </td>

                  <td className="py-3">
                    <div className="flex flex-row gap-6 justify-center items-center">
                      {
                        user.isBlock?<button>Unblock</button>:<button>Block</button>
                      }

                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>}
      </div>
    </div>
  );
}
