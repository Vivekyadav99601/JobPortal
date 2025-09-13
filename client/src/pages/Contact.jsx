import React, { useState } from "react";
import contactUsImage from "../assets/contactUs.jpg";

const Contact =() =>{
 const [loginData , setLoginData] =useState({
    name:"",
    email:"",
    subject:"",
    message:"",
 });

 const handleChange =(e) =>{
    const  {name, value} = e.target;
    
    setLoginData((prev) =>({...prev , [name]:value}));
 };

 const handleSubmit =(e) =>{
    e.preventDefault();
    console.log(loginData);
    
    setLoginData({
    name:"",
    email:"",
    subject:"",
    message:"",
 });
 }
 

    return(
        <>
       <div className="container flex rounded w-[900px] mx-auto mt-[100px] ">
        <div className="w-1/2"><img src={contactUsImage} className="h-full " /></div>
        <div className="flex flex-col gap-3  text-center  w-1/2 bg-gray-200 ">
           <h2 className="text-xl font-bold m-3  text-center">GET IN TOUCH WITH US </h2>
           <div className="flex gap-3 ">
            <label className="1/4 inline-block " htmlFor="name">Name:</label>
            <input type="text" 
            id="name"
            name="name"
            placeholder="Enter Your Name"
            value={loginData.name}
            onChange={handleChange}
            required 
            className="w-3/4 border px-2 rounded "/>
           </div>
          <div className="flex gap-3 justify-center ">
            <label className="1/4 inline-block" htmlFor="email">Email:</label>
            <input type="text" 
            id="email"
            name="email"
            placeholder="Enter Your Email"
            value={loginData.email}
            onChange={handleChange}
            required 
            className="w-3/4 border px-2 rounded "/>
           </div>
          <div className="flex gap-3 justify-center ">
            <label className="1/4 inline-block" htmlFor="subject">Subject:</label>
            <input type="text" 
            id="subject"
            name="subject"
            placeholder="Write Your subject here..."
            value={loginData.subject}
            onChange={handleChange}
            required 
            className="w-3/4 border px-2 rounded "/>
           </div>
              <div className=" gap-3 justify-center ">
            <label className="1/4 block text-left" htmlFor="message">Message:</label>
           <textarea 
           name="message"
            id="message"
            required
            value={loginData.message}
            onChange={handleChange}
             className="border w-22/25 m-3"></textarea>
           </div>
           <div>
            <button className="bg-blue-400 w-1/3 " onClick={handleSubmit}>submit</button>
           </div>
        </div>
       
       </div>
        </>
    )
}
export default Contact;