import { useState } from "react";
import React from "react";


const Register =()=>{

const [RegisterData, setRegisterData] = useState({
    email: "",
    password: ""
});

const handleChange =(e)=>{
    const {name,value} = e.target;
    setLoginData((previousData) =>({...previousData,[name]:value}));

};

const handleSubmit =(e)=>{
e.preventDefault();
setLoginData({
    email:"",
    password:""
});
}
return (
   <>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <form className="bg-white p-8 rounded shadow-md w-full max-w-sm" onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 mb-2">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleChange}
                    placeholder="You@123gmail.com"
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div className="mb-6">
                <label htmlFor="password" className="block text-gray-700 mb-2">Password:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleChange}
                    placeholder="********"
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
                Login
            </button>
        </form>
    </div>
   </>
)
}
export default Register;