import { useState } from 'react';
import axios from 'axios';
import './landing.css'
function Landing(){
    const [mode,setMode]=useState('signup');
    const [fullname,setFullName]=useState("");
    const [email,setEmail]=useState("");
    const [pass,setPass]=useState("");
    const [msg,setMsg]=useState("");
    const [msgType,setMsgType]=useState("")
    async function handleSubmit(e){
        e.preventDefault()       
        setMsg("");
        setMsgType("") 
       
        try {       
        if(mode === 'signup'){
            const response=await axios.post(
                "http://localhost:3000/eventsphere/api/signup",
                {
                    full_name:fullname,
                    email:email,
                    password:pass
                }                
            )
    
             setMsg(response.data.message);
             setMsgType("success");
            setFullName("");
            setPass("");
            setEmail("")
              setMode("login")
        }
        } catch (error) {
            setMsg(error.response?.data?.message || "We are currently experiencing a technical problem");
            console.log(error.response);
            
            setMsgType("error")
            
        }
      
       
        
    }
    return(
        <section className="landing">
            {msg && (
                <div className={`msg ${msgType}`}>
                    {msg}
                </div>
            )}
           <form action="" className="form" onSubmit={handleSubmit}>
            <div className="main-btns">
                <button type="button" onClick={()=>setMode('signup')} className={mode === 'signup'?"active-mode":"btn"}>Sign up</button>
                <button type="button" onClick={()=>setMode('login')} className={mode === 'login'?"active-mode":"btn"}>Log in</button>
            </div>
            <h1>YOUR NEXT CHAPTER STARTS HERE</h1>
            <h2>
                {mode === "signup"?"Come on in":"Welcome Back"}
            </h2>
            <p className="subtitle">
                {mode === "login"?"Your next unforgettable moment is waiting.":" Good times are better when you're part of them"}               
            </p>
            {mode === "signup" &&(
                      <div className="form-group">
                <label htmlFor="fullname">Your Name</label>
                <input 
                    type="text"
                     id="fullname"
                     placeholder="John Doe"
                     required 
                     value={fullname}
                     onChange={(e)=>setFullName(e.target.value)}
                />
            </div>
            )}
          
            <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input 
                    type="email"
                    id="email"
                    required 
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                    type="password"
                    id="password"
                    placeholder="Create a Password"
                    required
                    value={pass}
                    onChange={(e)=>setPass(e.target.value)}
                 />
            </div>
            <button type="submit">
                {mode === "login"?"Lets get you back in":"Find my next moment "}
                <i className="ri-arrow-right-line"></i>
            </button>
           </form>
        </section>
    );
}
export default Landing;