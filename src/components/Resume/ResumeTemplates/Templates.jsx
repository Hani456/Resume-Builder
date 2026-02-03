import React from "react";
import { Sections } from "../../../constants/constants";
import "../ResumeTemplates/Templates.css";

const isEmptyObject = (obj) => {
    return JSON.stringify(obj) === '{}'
}

// Returns month and year when passed string in format mm/dd/yyyy
const monthAndYear = (dateStr) =>{
    let date = new Date(dateStr).toDateString();
    return date.slice(3,7)+(date.slice(10)); 
}

const Templates = {
    Sydeny : (props) => {
        const {saveState,coloredButton} = props;
        const {data} = saveState;
        console.table(saveState);

        return(
            <div className="container card w-50">
                <div className="card-body d-flex justify-content-between">
                   <div>
                        {
                            !isEmptyObject(data[Sections?.BASIC_INFO]?.details) &&
                            <div>
                                <h6 style={{color:coloredButton}}>{data[Sections?.BASIC_INFO]?.details?.Name}</h6>
                                <small>{data[Sections?.BASIC_INFO]?.details['Job Title']}</small>
                            </div>
                        }
                        <br/>
                        {
                            !isEmptyObject(data[Sections?.PROFILE_SUMMARY]?.details) && 
                            <div>
                                <h6 style={{color:coloredButton}}>Profile</h6>
                                <p>{data[Sections?.PROFILE_SUMMARY]?.details?.profile}</p>
                            </div>
                        }
                        {
                            !isEmptyObject(data[Sections?.WORK_EXP]?.details) && 
                            <div>
                                <h6 style={{color:coloredButton}}>Employment History</h6>
                                <p>{data[Sections?.WORK_EXP]?.details?.Position}, {data[Sections?.WORK_EXP]?.details["Company Name"]}, {data[Sections?.WORK_EXP]?.details?.Location}</p>
                                <p className="line-gap">{monthAndYear(data[Sections?.WORK_EXP]?.details["Start Date"])} -{monthAndYear(data[Sections?.WORK_EXP]?.details["End Date"])} </p>
                                <div>
                                    <p>{data[Sections?.PROJECTS]?.details["projectName"]}</p>
                                    <p>{data[Sections?.PROJECTS]?.details["projectDesc"]}</p>
                                </div>
                            </div>
                        }
                        {
                            !isEmptyObject(data[Sections?.EDUCATION]?.details) && 
                            <div>
                                <h6 style={{color:coloredButton}}>Education</h6>
                                <p>{data[Sections?.EDUCATION]?.details?.["College/School Name"]}, {data[Sections?.EDUCATION]?.details?.["Branch"]}</p>
                                <p className="line-gap">{monthAndYear(data[Sections?.EDUCATION]?.details?.["Start Date"])} - {monthAndYear(data[Sections?.EDUCATION]?.details?.["End Date"])}</p>
                            </div>
                        }
                        {
                            !isEmptyObject(data[Sections?.ACHIEVEMENTS]?.details) && 
                            <div>
                                 <h6 style={{color:coloredButton}}>Achievements</h6>
                                {data[Sections?.ACHIEVEMENTS]?.details !== undefined || null ? (Object.keys(data[Sections?.ACHIEVEMENTS]?.details).map((achievement)=>{
                                return <p>{data[Sections?.ACHIEVEMENTS]?.details[achievement]}</p>
                                })) : ''}
                            </div>
                        }
                   </div>
                   <div style={{backgroundColor:coloredButton}} className=" p-3 sydney-right">
                        {
                            !isEmptyObject(data[Sections?.BASIC_INFO]?.details) && 
                            <div>
                                <h6>Details</h6>
                                <p>{data[Sections?.BASIC_INFO]?.details?.['Linkedin']}</p>
                                <p>{data[Sections?.BASIC_INFO]?.details?.['Github']}</p>
                                <p>{data[Sections?.BASIC_INFO]?.details?.['Email']}</p>
                                <p>{data[Sections?.BASIC_INFO]?.details?.['Phone']}</p>
                            </div>
                        }
                        {data[Sections?.KEY_SKILLS]?.details['keyskills'] && 
                            <div>
                                <h6>Key Skills</h6>
                                <p>{data[Sections?.KEY_SKILLS]?.details['keyskills']}</p>
                            </div>
                        }
                        {data[Sections?.OTHER]?.details['Hobbies'] &&
                            <div>
                                <h6>Hobbies</h6>
                                <p>{data[Sections?.OTHER]?.details['Hobbies']}</p>
                            </div>
                        }
                        {
                           data[Sections?.OTHER]?.details['Languages'] &&
                           <div>
                               <h6>Languages</h6>
                               <p>{data[Sections?.OTHER]?.details['Languages']}</p>
                           </div> 
                        }
                   </div>
                </div>
            </div>
        )
    },

    Majestic : () =>{
        return(
        <div className="container card">
            <div className="card-body d-flex">
               <div style={{backgroundColor:'pink'}}>

               </div>
               <div>
                    dsfd
               </div>
            </div>
        </div>
        )
    }
}

export default Templates