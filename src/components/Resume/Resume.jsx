import React from "react";
import Templates from "./ResumeTemplates/Templates";

const Resume = (props) =>{
    const {saveState,coloredButton} = props;
    console.log("saveState : ",saveState);
    return (
        <div id="carouselExampleControls" className="container-fluid carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                   <Templates.Sydeny saveState={saveState} coloredButton={coloredButton}/>
                </div>
                <div className="carousel-item">
                    <Templates.Majestic/>
                </div>
                <div className="carousel-item">
                    <Templates.Sydeny saveState={saveState} coloredButton={coloredButton}/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}

export default Resume