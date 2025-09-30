import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className="description">
                <p>
                    Plan and organize your events effortlessly with Event Planner.From
                    birthdays to corporate events, we`ve got you covered.
                </p>
                <button className="get-started-button">Get Started</button>

            </section>
                <section className="events_categories">
                    <ul>
                        <h2>Social Events:</h2>
                        <li>Birthday parties</li>
                        <li>Aniversary celebrations</li>
                        <li>Weding receptions</li>
                        <li>Baby showers</li>
                        <li>Graduation parties</li>
                        <li>Family reunions</li>
                    </ul>

                    <ul>
                        <h2>Entertainment Events:</h2>
                        <li>Concerts</li>
                        <li>Music</li>
                        <li>Film screenings</li>
                        <li>comedy</li>
                        <li>art Exibition</li>
                        <li>cultural events</li>

                        </ul>

                        <ul>
                            <h2>Community Events </h2>
                            <li>Fundraisers</li>
                            <li>Charity galas</li>
                            <li>Volunter drives</li>
                            <li>Neighborhood block parties</li>
                            <li>Community festivals</li>
                            <li>Cultural celebration</li>

                    
                        </ul>

                </section>
                <section className= "features">

                    <h2>features</h2>
                    <ul>
                        <li>Easy event creation and management</li>
                        <li>Cstomizable event templates</li>
                        <li>Guest list management</li>
                        <li>Real-time collaboration</li>
                        <li>Reminder and notifications</li>
                    </ul>

                </section>
                <section className="testimonials">
                    <h2>testimonials</h2>
                    <div className="testimonial">
                        
                        <p>Event Planner made organizing my wedding a breeze.Highly recomended! </p>
                        <p className ="author">- Emily Johnson</p>
                        </div>

                        <div className="testimonial">
                            <p>I use Event Planner for all my corporate events. it save me so much time and effort!</p>
                            <p className="author"> - John Smith</p>
                        </div>

                </section>
                <section className="contact">
                    <h2>Contact Us</h2>
                    <form>
                        <input type="text" placeholder=" Name"  />
                        <input type="email" placeholder="Email"  />
                        <textarea placeholder="Message"></textarea>
                        <button type="submit-button">Send</button> 


                    </form>

                </section>

        </div>

    );
};

export default EventPlanner;
