import { useState,useEffect } from 'react';
import axios from 'axios';
import './Attendee.css'
function Attendee({setIsLoggedIn}){
    const [events,setEvents]=useState([]);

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
                    <article>
                        <div className="image-area">
                              <img src="https://img.magnific.com/free-vector/technology-conference-flyer-template_1361-1613.jpg?semt=ais_hybrid&w=740&q=80" alt="tech conference" />
                        </div>
                      
                        <h2 className="event-name">
                            Tech Conference 2027
                        </h2>
                        <h3 className="event-date">
                            <i className="ri-calendar-line"></i>
                            March 15,2027
                        </h3>
                        <p className="event-description">
                            Join us for an exciting featuring discussions on innovation and software development
                        </p>
                    </article>

                    <article>
                        <div className="image-area">
                              <img src="https://img.magnific.com/free-vector/technology-conference-flyer-template_1361-1613.jpg?semt=ais_hybrid&w=740&q=80" alt="tech conference" />
                        </div>
                      
                        <h2 className="event-name">
                            Tech Conference 2027
                        </h2>
                        <h3 className="event-date">
                            <i className="ri-calendar-line"></i>
                            March 15,2027
                        </h3>
                        <p className="event-description">
                            Join us for an exciting featuring discussions on innovation and software development
                        </p>
                    </article>

                    <article>
                        <div className="image-area">
                              <img src="https://img.magnific.com/free-vector/technology-conference-flyer-template_1361-1613.jpg?semt=ais_hybrid&w=740&q=80" alt="tech conference" />
                        </div>
                      
                        <h2 className="event-name">
                            Tech Conference 2027
                        </h2>
                        <h3 className="event-date">
                            <i className="ri-calendar-line"></i>
                            March 15,2027
                        </h3>
                        <p className="event-description">
                            Join us for an exciting featuring discussions on innovation and software development
                        </p>
                    </article>

                    <article>
                        <div className="image-area">
                              <img src="https://img.magnific.com/free-vector/technology-conference-flyer-template_1361-1613.jpg?semt=ais_hybrid&w=740&q=80" alt="tech conference" />
                        </div>
                      
                        <h2 className="event-name">
                            Tech Conference 2027
                        </h2>
                        <h3 className="event-date">
                            <i className="ri-calendar-line"></i>
                            March 15,2027
                        </h3>
                        <p className="event-description">
                            Join us for an exciting featuring discussions on innovation and software development
                        </p>
                    </article>

                      
                </div>
                
            
              
        </main>


        </section>
        
    );
}
export default Attendee;