import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import './Reading.css';
import story1Img from '../assets/img/story1/frontImg.PNG';
import story2Img from '../assets/img/story2/frontPage.PNG';
import story3Img from '../assets/img/story3/frontImg.PNG';
import story4Img from '../assets/img/story4/frontImg.PNG';
import story5Img from '../assets/img/story5/frontImg.PNG';


function Reading() {
    return (
        <div>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/reading">Reading</Link></li>
                    <li><Link to="/flashcards">Flashcards</Link></li>
                    <li><Link to="/test">Test</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                </ul>
            </nav>

            <div className="content">
                <div className="text-container">
                <h1>Reading</h1>
                <p>
                    In this section, there are lots of different level stories that you can
                    start one by one and practice the Swedish language in the form of a
                    story. Later, you can see and practice vocabulary as a next level.
                </p>
                </div>

                <div className="story-container">
                    <Link to="/story1" className="story-box">
                        <img src={story1Img} alt="Story 1" />
                        <h3>Mystery in Apartment 13<br />Kapitel 1</h3>
                        <h3>Sökandet och Upptäckten</h3>
                    </Link>

                    <Link to="/story2" className="story-box">
                        <img src={story2Img} alt="Story 2" />
                        <h3>Mystery in Apartment 13 <br />Kapitel 2</h3>
                        <h3>Märkliga Saker Börjar Hända</h3>
                    </Link>

                    <Link to="/story3" className="story-box">
                        <img src={story3Img} alt="Story 3" />
                        <h3>Mystery in Apartment 13<br />Kapitel 3</h3>
                        <h3>En Märklig Upptäckt</h3>
                    </Link>

                    <Link to="/story4" className="story-box">
                        <img src={story4Img} alt="Story 4" />
                        <h3>Mystery in Apartment 13 - Kapitel 4</h3>
                        <h3>Löser Mysteriet</h3>
                    </Link>

                    <Link to="/story5" className="story-box">
                        <img src={story5Img} alt="Story 5" />
                        <h3>Mystery in Apartment 13<br />Kapitel 5</h3>
                        <h3>Säsongens Final—Sanning eller Myt</h3>
                    </Link>
                </div>
            </div>

            <footer>
                <p>Page created by Mahsa Abbasian. All rights reserved © 2024</p>
                <div className="footer-links">
                    <a href="mailto:mahsa.abbasian@outlook.com">Contact Email</a> |
                    <a href="https://www.linkedin.com/in/mahsa-abbasian-a893b44b/">LinkedIn Account</a> |
                    <a href="https://github.com/MahsaAbbasian">GitHub Account</a>
                </div>
                <div className="footer-links">
                    <a href="/privacy">Privacy Policy</a> |
                    <a href="/terms">Terms of Use</a>
                </div>
            </footer>
        </div>
    );
}

export default Reading;
