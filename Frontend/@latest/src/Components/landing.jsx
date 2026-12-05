import { useState } from 'react';
import './landing.css'
function Landing(){
    const [mode,setMode]=useState('signup')
    return(
        <section className="landing">
           <form action="" className="form" onSubmit={handleSubmit}>
            <div className="main-btns">
                <button type="button" onClick={()=>setMode('signup')}>Sign up</button>
                <button type="button" onClick={()=>setMode('login')}>Log in</button>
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
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                    type="password"
                    id="password"
                    placeholder="Create a Password"
                    required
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