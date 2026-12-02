import './landing.css'
function Landing(){
    return(
        <section className="landing">
           <form action="" className="form">
            <div className="main-btns">
                <button type="button">Sign up</button>
                <button type="button">Log in</button>
            </div>
            <h1>YOUR NEXT CHAPTER STARTS HERE</h1>
            <h2>Come on in</h2>
            <p className="subtitle">
                Good times are better when you're part of them
            </p>
            <div className="form-group">
                <label htmlFor="fullname">Your Name</label>
                <input 
                    type="text"
                     id="fullname"
                     placeholder="John Doe"
                     required 
                />
            </div>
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
                Find my next moment <i className="ri-arrow-right-line"></i>
            </button>
           </form>
        </section>
    );
}
export default Landing;