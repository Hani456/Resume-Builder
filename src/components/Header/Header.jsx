import React from "react";
import resumesvg from "../../assets/resume.svg";
import "../Header/Header.css";

const Header = () =>{
    return (
        <div className="d-flex justify-content-around background">
            <div className="text-center pt-4 pb-4">
                <p> A <span>Resume</span> that stands out!</p>
                <p>Make your own resume. <span>It's free</span></p>
            </div>
            <img src={resumesvg} alt="resume" className="img-fluid resumeimg"/>
        </div>
    )
}

export default Header