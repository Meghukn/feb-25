import {useState, useEffect, useContext} from 'react';
import { AuthContext } from '../context/AuthContext';


function Dashboard () {

  const {user, logout} = useContext(AuthContext);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/data/dashboard", {
        headers: {
          "Authorization" : `Bearer ${token}`
        }
      });
      if(response.status === 401){
        localStorage.removeItem("token")
        window.localStorage.reload();
        return;
      }

      const result = await response.json()
      // setData(result.message);
    };
    fetchDashboard();
  }, [])


  // const handleLogout = () => {
  //   localStorage.removeItem("token");
  //   setIsLoggedIn({
  //     isLoggedIn : false,
  //     token : null
  //   });
  // };
  return (
    <div>
      <h2>Dashboard</h2>
      <p>{user?.email}</p>
      <button onClick={() => {
        if(window.confirm("Are you sure?")) {
          logout();
        }
      }}>Logout</button>
    </div>
  )
}

export default Dashboard;