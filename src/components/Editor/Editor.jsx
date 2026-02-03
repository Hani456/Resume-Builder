import React,{useState,useReducer} from "react";
import Chips from "../Chips/Chips";
import "../Editor/Editor.css";
import ButtonLayoutWrapper from "../Layout/ButtonLayoutWrapper";
import Sections from "../Sections/Sections";

const Editor = (props) =>{
    const {sections,saveState,setSaveState} = props;
    const [activeSection,setActiveSection] = useState(Object.keys(sections)[0]);
    const [otherSectionName,setOtherSectionName] = useState([]);
    const [buttonState,setButtonState] = useState({hobbyCount: false,langCount:false});

    const generateBody = () =>{
        const param = {
            dispatch,
            state
        }
        switch (sections[activeSection]) {
            case sections?.BASIC_INFO: return <Sections.BasicInfo {...param}/>
            case sections?.WORK_EXP: return <Sections.WorkExperience {...param} />
            case sections?.PROJECTS: return <Sections.Projects {...param}/>
            case sections?.EDUCATION: return <Sections.Education {...param}/>
            case sections?.ACHIEVEMENTS: return <Sections.Achievements {...param}/>
            case sections?.PROFILE_SUMMARY: return <Sections.Summary {...param}/>
            case sections?.KEY_SKILLS: return <Sections.KeySkills {...param}/>
            case sections?.OTHER: return <Sections.Other {...param} otherSectionName={otherSectionName} setOtherSectionName={setOtherSectionName} buttonState={buttonState} setButtonState={setButtonState}/>
            default: return null
        }
    }

    const valueState = {
        [sections?.BASIC_INFO]:{
            id: sections?.BASIC_INFO,
            title: sections?.BASIC_INFO,
            details:{}
        },
        [sections?.WORK_EXP]:{
            id: sections?.WORK_EXP,
            title: sections?.WORK_EXP,
            details:{}
        },
        [sections?.PROJECTS]:{
            id: sections?.PROJECTS,
            title: sections?.PROJECTS,
            details:{}
        },
        [sections?.PROFILE_SUMMARY]:{
            id: sections?.PROFILE_SUMMARY,
            title: sections?.PROFILE_SUMMARY,
            details:{} 
        },
        [sections?.KEY_SKILLS]:{
            id: sections?.KEY_SKILLS,
            title: sections?.KEY_SKILLS,
            details:{
                keyskills:''
            } 
        },
        [sections?.EDUCATION]:{
            id: sections?.EDUCATION,
            title: sections?.EDUCATION,
            details:{} 
        },
        [sections?.ACHIEVEMENTS]:{
            id: sections?.ACHIEVEMENTS,
            title: sections?.ACHIEVEMENTS,
            details:{} 
        },
        [sections?.OTHER]:{
            id: sections?.OTHER,
            title: sections?.OTHER,
            details:{} 
        }
    }

    const reducer = (state,action) =>{
        let modifiedState = '';
        switch(action.type){
            case sections?.BASIC_INFO:
                 modifiedState = state[sections?.BASIC_INFO].details[action.basicKey] = action.basicValue;
            return {...state,modifiedState};
            case sections?.WORK_EXP:
                modifiedState = state[sections?.WORK_EXP].details[action.workKey] = action.workValue;
            return {...state,modifiedState}
            case sections?.PROJECTS:
                modifiedState = state[sections?.PROJECTS].details[action.projectKey] = action.projectValue;
            return {...state,modifiedState}
            case sections?.PROFILE_SUMMARY:
                modifiedState = state[sections?.PROFILE_SUMMARY].details["profile"] = action.summaryValue;
            return {...state,modifiedState}
            case sections?.KEY_SKILLS:
                modifiedState = state[sections?.KEY_SKILLS].details["keyskills"] = action.skillValue;
            return {...state,modifiedState}
            case sections?.EDUCATION:
                modifiedState = state[sections?.EDUCATION].details[action.educationKey] = action.educationValue;
            return {...state,modifiedState}
            case sections?.ACHIEVEMENTS:
                modifiedState = state[sections?.ACHIEVEMENTS].details[action.achievementKey] = action.achievementValue;
            return {...state,modifiedState}
            case sections?.OTHER:
                modifiedState = state[sections?.OTHER].details[action.otherKey] = action.otherValue;
            return {...state,modifiedState}
        }
    }

    const [state,dispatch] = useReducer(reducer,valueState);

    const handleSave = () =>{
        Object.keys(sections).map((singleSection)=>{
            let tabInfo = [sections[singleSection]];
            let displayValue = '';
            if(tabInfo in state){
                displayValue = saveState.data[tabInfo] = state[tabInfo];
                setSaveState({...saveState,displayValue})
            }
        })
    }

    return (
        <div className="container card mb-3">
            <div className="card-header">
                <ul className="nav card-header-tabs">
                    {
                        Object.keys(sections).map((section)=>{
                        return (
                            <li className="nav-item">
                                <button key={section} className={`nav-link ${activeSection === section ? 'active-section':''}`} 
                                        onClick={()=>{setActiveSection(section)}}>{sections[section]}</button>
                            </li>
                        )
                        })
                    }
                </ul>
            </div>
            <div className="card-body">
                <div className="mb-3">
                    <h5>{sections[activeSection]}</h5>
                </div>
                {generateBody()}
                <ButtonLayoutWrapper handleClick={handleSave}>Save</ButtonLayoutWrapper>
            </div>
        </div>
    )
}

export default Editor