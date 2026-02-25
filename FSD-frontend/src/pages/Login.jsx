import { useState, useContext } from "react";
import axios from "axios";
import {AuthContext} from "../context/AuthContext"

function Login() {
  const {login} = useContext(AuthContext)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [message, setMessage] = useState("");
  // const [loading,setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      // setLoading(true);
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify({email,password})
      });
      
      const data = await res.json();
      if(!res.ok) {
        throw new Error(data.message);
      }

      // setMessage("Login successful");
      login(data.token, {email});
      // localStorage.setItem("token", data.token) 

      // setIsLoggedIn({
      //   isLoggedIn : true,
      //   token : data.token
      // })
      console.log("Success",data);
      // setLoading(false);

    } catch(error) {
      // setMessage(error.message);
      console.log("Error:", error.message)
      // setLoading(false)

    }
    
    // console.log(data);
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type = "email"
          placeholder="Enter Email"
          value = {email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value = {password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type = "submit">
          Login
        </button>
      </form>

      {/* <p>{message}</p> */}
    </div>
  );
}

export default Login;