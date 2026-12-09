import { useState,useEffect } from 'react';
import axios from 'axios';
import './Attendee.css'
function Attendee({setIsLoggedIn}){
    const [events,setEvents]=useState([]);
    const [loading,setLoading]=useState(true)

    async function fetchEvents(){
       try {
         const token=localStorage.getItem("AuthToken");
        const response=await axios.get(
            "http://localhost:3000/eventsphere/api/getEvents",
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        )
        setEvents(response.data.data)
       } catch (error) {
        console.error("Error fetching events :",error);
        if(error.response?.status === 401){
            localStorage.removeItem("AuthToken");
            setIsLoggedIn(false)
        }
        
       }finally{
        setLoading(false)
       }
    }

    useEffect(()=>{
        fetchEvents();
    },[])
    return(
        <section className="main-area">
            <header>
                <h1>EventSphere</h1>
                <div className="right-side">
                 <button type="button" className='myprofile'>
                    <i className="ri-user-line"></i>
                 </button>
                    <button type="button">Logout</button>
                </div>
            </header>

            <main className="attendee">
                <div className="sub-area">
                    <h2>Discover Events</h2>
                <p>
                    Find your next unforgettable experience
                </p>
                <input 
                    type="text" 
                    placeholder="Search Event Name..."
                />
                </div>
                
                <div className="grid-area">
                    {loading ? (
                        <p>Loading events...</p>
                    ):events.length === 0 ?(
                        <p>No events available yet</p>
                        ):(
                            (
                        events.map((event)=>(
                        <article key={event.id}>
                        <h2 className="event-name">
                            {event.event_title}
                        </h2>
                        <h3 className="event-date">
                            <i className="ri-calendar-line"></i>
                          {new Date(event.event_date).toLocaleDateString()}
                        </h3>
                        <h3 className='event-location'>
                            📍{event.location}
                        </h3>
                        <p className="event-description">
                         {event.description}
                        </p>
                        </article>
                    ))
                    )
                        )}

                      
                </div>
                
            
              
        </main>


        </section>
        
    );
}
export default Attendee;