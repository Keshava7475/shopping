import axios from "axios";
import React from "react";
import {toast} from 'react-toastify'
import { useState } from "react";
import { backendUrl } from "../App";

const Login = ({setToken}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        try {
           e.preventDefault()
           const response = await axios.post(backendUrl+"/api/user/admin", {email, password})
           if (response.data.success) {
                setToken(response.data.token)
                toast.success("Logged in Succesfully")
           } else {
                toast.error(response.data.message)
           }
        } catch (error) {
            console.log(error.message)
            toast.error(error.message)
        }
        
    }
  return (
    <div className="flex items-center justify-center w-full min-h-screen">
      <div className="bg-white shadow-md rounded-lg px-3 py-2 max-w-md">
        <h1 className="text-2xl mb-2 font-bold text-center text-red-500">
          Admin Portal
        </h1>
        <form onSubmit={onSubmitHandler}>
          <div className="mb-2 min-w-72">
            <p className="text-md font-medium mb-2">Email Address</p>
            <input
              className="rounded-2 w-full px-3 py-2 border border-gray-300"
              type="email"
              placeholder="Enter Admin Email"
              onChange={(e)=>setEmail(e.target.value)}
              value={email}
              required
            />
          </div>
          <div className="mb-2 min-w-72">
            <p className="text-md font-medium mb-2">Password</p>
            <input
              className="rounded-2 w-full px-4 py-2 border border-gray-300"
              type="password"
              placeholder="Enter Your Password"
              onChange={(e)=>setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
          <div className="flex items-center justify-center mb-2 mt-4">
            <button
              className="bg-blue-400 text-white px-3 py-2 rounded-lg cursor-pointer"
              type="submit"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
