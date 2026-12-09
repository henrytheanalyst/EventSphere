import { useState } from "react";
import Landing from "./Components/landing.jsx";
import Attendee from "./Pages/Attendee.jsx";
function App(){
  const [isLoggedIn,setIsLoggedIn]=useState(true)
  return(
  <>
  {isLoggedIn ? (
   <Attendee/>
  ):(<Landing 
    isLoggedIn={isLoggedIn}
    setIsLoggedIn={setIsLoggedIn}/>)}
  
  
  
  </>
  )
}
export default App;