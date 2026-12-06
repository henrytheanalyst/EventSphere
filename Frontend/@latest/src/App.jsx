import { useState } from "react";
import Landing from "./Components/landing.jsx";
function App(){
  const [isLoggedIn,setIsLoggedIn]=useState(false)
  return(
  <>
  {isLoggedIn ? (
    <h1>Welcome to EventSphere Dashboard</h1>
  ):(<Landing 
    isLoggedIn={isLoggedIn}
    setIsLoggedIn={setIsLoggedIn}/>)}
  
  
  
  </>
  )
}
export default App;