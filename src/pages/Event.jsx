
function Event() {
    return (
        <>
            <h1 className="event-heading">Upcoming Events</h1>

            <div className="event-section">

                <div className="event-section1">
                    <div className="event-img">
                        <img src={require("../Images/event1.jpg")} alt="Academic Event" />
                     
                        <span className="event-category">Academic</span>
                    </div>

                    <div className="event-content">
                        <h2>Global Innovation Symposium</h2>
                        <p> 09:00 AM - 05:00 PM</p>
                        <p>West Campus Pavilion</p>
                        <p className="description">
                            Explore new ideas, research and innovations with students and educators.
                        </p>
                       
                    </div>
                </div>

                <div className="event-section1">
                    <div className="event-img">
                        <img src={require("../Images/event2.jpg")} alt="Cultural Event" />
                        
                        <span className="event-category">Cultural</span>
                    </div>

                    <div className="event-content">
                        <h2>Faculty-Student Dialogue Day</h2>
                        <p>01:00 PM - 05:30 PM</p>
                        <p> East Wing Lecture Hall</p>
                        <p className="description">
                            A special gathering where students and teachers share their thoughts.
                        </p>
                       
                    </div>
                </div>

              
                <div className="event-section1">
                    <div className="event-img">
                        <img src={require("../Images/event3.jpg")} alt="Sports Event" />
                       
                        <span className="event-category">Sports</span>
                    </div>

                    <div className="event-content">
                        <h2>Annual Sports Day</h2>
                        <p>09:00 AM - 04:00 PM</p>
                        <p>College Sports Ground</p>
                        <p className="description">
                            Celebrate teamwork and fitness through exciting games and sports activities.
                        </p>
                       
                    </div>
                </div>

               
                <div className="event-section1">
                    <div className="event-img">
                        <img src={require("../Images/event4.jpg")} alt="Workshop" />
                       
                        <span className="event-category">Workshop</span>
                    </div>

                    <div className="event-content">
                        <h2>Creative Learning Workshop</h2>
                        <p>10:00 AM - 02:00 PM</p>
                        <p>Seminar Hall</p>
                        <p className="description">
                            Develop new skills and discover creative ideas through practical learning.
                        </p>
                       
                    </div>
                </div>

               
                <div className="event-section1">
                    <div className="event-img">
                        <img src={require("../Images/event5.jpg")} alt="Technology Event" />
                     
                        <span className="event-category">Technology</span>
                    </div>

                    <div className="event-content">
                        <h2>Technology & Science Exhibition</h2>
                        <p>11:00 AM - 04:00 PM</p>
                        <p>Main College Hall</p>
                        <p className="description">
                            Discover innovative student projects, science models and modern technology.
                        </p>
                       
                    </div>
                </div>

            </div>
        </>
    );
}

export default Event;
