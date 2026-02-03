import React,{ useState } from "react";
import InputForm from "../InputForm/InputForm";
import { Sections as sections } from "../../constants/constants";
import ButtonLayoutWrapper from "../Layout/ButtonLayoutWrapper";
import "../Sections/Sections.css";

let isDisplayStyle = {bold:false,italic:false,underline:false};

const Sections = {
    BasicInfo : (props) =>{
        const {state,dispatch} = props;
        const basicLabels = [{
            label: "Name",
            type: "text",
        },
        {
            label: "Job Title",
            type: "text",
        },
        {
            label: "Linkedin",
            type: "text",
        },
        {
            label: "Github",
            type: "text",
        },
        {
            label: "Email",
            type: "email",
        },
        {
            label: "Phone",
            type: "tel",
        },]
        return (
            <div className="row">
                {basicLabels.map((basicLabel)=>{
                    return (
                        <div className="col-sm-1 col-md-6 col-lg-5 mb-3">
                            <InputForm 
                                label={basicLabel?.label}
                                type={basicLabel?.type.toLowerCase()} 
                                name={basicLabel?.label} 
                                value={state[sections?.BASIC_INFO].details[basicLabel?.label]} 
                                onChange={(e)=>dispatch({type:sections?.BASIC_INFO,basicKey:e.target.name,basicValue:e.target.value})}/>
                        </div>
                    )
                })}
            </div>
        )
    },
    WorkExperience: (props) =>{
        const workLabels = [{
            label: "Position",
            type: "text",
        },
        {
            label: "Company Name",
            type: "text",
        },
        {
            label: "Certificate Link",
            type: "text",
        },
        {
            label: "Location",
            type: "text",
        },
        {
            label: "Start Date",
            type: "date",
        },
        {
            label: "End Date",
            type: "date",
        }]
        const {dispatch,state} =props;
        return(
             <div className="row">
                {workLabels.map((workLabel)=>{
                    return (
                        <div className="col-sm-1 col-md-6 col-lg-5 mb-3">
                            <InputForm 
                            label={workLabel?.label}
                            name={workLabel?.label}
                            type = {workLabel?.type}
                            value={state[sections?.WORK_EXP].details[workLabel?.label]}
                            onChange={(e)=>{dispatch({type:sections?.WORK_EXP,workKey:e.target.name,workValue:e.target.value})}}/>
                        </div>
                    )
                })}
            </div> 
        )
    },
    Projects: (props) =>{
        const {state,dispatch} = props;
        return(
            <div>
                <div className="mb-3">
                    <InputForm 
                        type='text' 
                        name='projectName' 
                        label='Project Name'
                        value={state[sections?.PROJECTS].details['projectName']} 
                        onChange={(e)=>{dispatch({type:sections?.PROJECTS,projectKey: e.target.name,projectValue:e.target.value})}}/>
                </div>
                <div className="form-floating mb-3">
                        <textarea 
                            className="form-control h-100 custom-textarea" 
                            placeholder="Leave a comment here" 
                            id="floatingTextarea" 
                            name="projectDesc"
                            value={state[sections?.PROJECTS].details['projectDesc']} 
                            onChange={(e)=>{dispatch({type:sections?.PROJECTS,projectKey: e.target.name,projectValue:e.target.value})}}
                        >
                           </textarea>
                        <label htmlFor="floatingTextarea">Project Description</label>
                </div>
            </div>
        )
    },
    Education: (props) =>{
        const {state,dispatch} = props;
        const educationLabels = [{
            label: "Branch",
            type: "text",
        },
        {
            label: "College/School Name",
            type: "text",
        },
        {
            label: "Start Date",
            type: "date",
        },
        {
            label: "End Date",
            type:"date"
        }]
        return(
            <div className="row">
                {
                    educationLabels.map((educationLabel,index)=>{
                        return index<2 ? ( <div className="col-sm-1 col-md-1 col-md-7 mb-3">
                        <InputForm
                            label={educationLabel.label}
                            type={educationLabel.type}
                            name={educationLabel.label}
                            value={state[sections?.EDUCATION].details[educationLabel.label]}
                            onChange={(e)=>{dispatch({type:sections?.EDUCATION,educationKey:e.target.name,educationValue:e.target.value})}}/>
                        </div>) : (<div className="col-sm-1 col-md-6 col-lg-6 mb-3">
                            <InputForm 
                                label={educationLabel.label}
                                type={educationLabel.type}
                                name={educationLabel.label}
                                value={state[sections?.EDUCATION].details[educationLabel.label]}
                                onChange={(e)=>{dispatch({type:sections?.EDUCATION,educationKey:e.target.name,educationValue:e.target.value})}}
                            />
                        </div>)
                    })
                }
            </div>
        )
    },
    Achievements: (props) =>{
        const {state,dispatch} = props;
        const achievementsLabels = [{
            type: "text",
            placeholder : "Achievement 1"
        },
        {
            type: "text",
            placeholder : "Achievement 2"
        },
        {
            type: "text",
            placeholder : "Achievement 3"
        },
        {
            type: "text",
            placeholder : "Achievement 4"
        },
    ];
        return(
            <div className="row">
                <p className="mt-3">List your Achievments</p>
                {achievementsLabels.map((achievementsLabel)=>{
                    return (
                    <div className="col-sm-1 col-md-6 col-lg-7 mb-3">
                        <InputForm
                            type={achievementsLabel.type}
                            name={achievementsLabel.placeholder}
                            placeholder={achievementsLabel.placeholder}
                            value={state[sections?.ACHIEVEMENTS].details[achievementsLabel.placeholder]}
                            onChange={(e)=>{dispatch({type:sections?.ACHIEVEMENTS,achievementKey:e.target.name,achievementValue:e.target.value})}}/>
                    </div>
                    )
                })}
            </div>
        )
    },
    Summary: (props) =>{
        const {state,dispatch} = props;
        const [displayStyle,setDisplayStyle] = useState({});
       const handleSelect = (styleProp) =>{
            if(window.getSelection){
                if(styleProp === 'B'){
                    isDisplayStyle.bold = !isDisplayStyle.bold
                    return isDisplayStyle.bold ? setDisplayStyle({fontWeight: 'bold'}) : setDisplayStyle({});
                }
                else if(styleProp === 'I'){
                    isDisplayStyle.italic = !isDisplayStyle.italic;
                    return isDisplayStyle.italic ? setDisplayStyle({fontStyle: 'italic'}) : setDisplayStyle({});
                }
                else{
                    isDisplayStyle.underline = !isDisplayStyle.underline;
                    return isDisplayStyle.underline ? setDisplayStyle({textDecoration: 'underline'}) : setDisplayStyle({})
                }
            }
        }

        return(
            <div>
                <p>Featuring a professional summary introduces you to hiring managers.</p>
                <div className="border rounded-0 mb-3">
                    <div className="form-floating mb-3">
                        <textarea 
                            className="form-control h-100 border-0" 
                            placeholder="Leave a comment here" 
                            id="floatingTextarea" 
                            name="profile"
                            style={displayStyle}
                            value={state[sections?.PROFILE_SUMMARY].details['profile']} 
                            onChange={(e)=>{dispatch({type:sections?.PROFILE_SUMMARY,summaryKey: e.target.name,summaryValue:e.target.value})}}></textarea>
                        <label htmlFor="floatingTextarea">Comments</label>
                    </div>
                    <div className="d-flex gap-2 border-top">
                        <ButtonLayoutWrapper className="border border-0 bg-transparent" onClick={()=>handleSelect('B')}>B</ButtonLayoutWrapper>
                        <ButtonLayoutWrapper className="border border-0 bg-transparent fst-italic" onClick={()=>handleSelect('I')}>I</ButtonLayoutWrapper>
                        <ButtonLayoutWrapper className="border border-0 bg-transparent text-decoration-underline" onClick={()=>handleSelect('U')}>U</ButtonLayoutWrapper>
                    </div>
                </div>
            </div>
        )
    },
    KeySkills: (props) =>{
        const {state,dispatch} = props;
        return(
            <div>
                <p>Add relevant professional key skills and proficiencies.</p>
                <div className="form-floating mb-3">
                    <textarea 
                        className="form-control" 
                        placeholder="Leave a comment here" 
                        id="floatingTextarea" 
                        name="keyskills"
                        value={state[sections?.KEY_SKILLS].details["keyskills"]}
                        onChange={(e)=>{dispatch({type:sections?.KEY_SKILLS,skillValue:e.target.value})}}></textarea>
                    <label htmlFor="floatingTextarea">Key Skills</label>
                </div>
            </div>
        )
    },
    Other: (props) =>{
        const {state,dispatch,otherSectionName,setOtherSectionName,buttonState,setButtonState} = props;
        const handleAddSection = (sectionParam) =>{
            setOtherSectionName([...otherSectionName,sectionParam]);
            setButtonState(sectionParam === 'Hobbies'?{...buttonState,hobbyCount:true}:{...buttonState,langCount:true})
        }
        const removeSection = (removeParam) =>{
            dispatch({type:sections?.OTHER,otherKey:removeParam,otherValue: ''})
            setOtherSectionName(otherSectionName.filter((removeSectionName)=>{
                return removeParam !== removeSectionName
            }));
            setButtonState(removeParam === 'Hobbies'?{...buttonState,hobbyCount:false}:{...buttonState,langCount:false})
        }
        return(
            <div className="mb-3">
                    <h6>Add Section</h6>
                    <div className="d-flex gap-2">
                        <ButtonLayoutWrapper handleClick={()=> handleAddSection('Hobbies')} disabled={buttonState.hobbyCount} > Hobbies</ButtonLayoutWrapper>
                        <ButtonLayoutWrapper handleClick = {()=>handleAddSection('Languages')} disabled={buttonState.langCount} >Languages</ButtonLayoutWrapper>
                    </div>
                    {otherSectionName && otherSectionName.map((singleSection)=>{
                        return (
                            <div className="mt-3">
                                <span className="d-flex gap-2">
                                    <h6>{singleSection}</h6>
                                    <lord-icon
                                    src="https://cdn.lordicon.com/jmkrnisz.json"
                                    trigger="hover"
                                    colors="primary:#2b6777"
                                    style={{width:'20px',height:'20px',alignContent:'center'}}
                                    onClick={()=>{removeSection(singleSection)}}>
                                    </lord-icon>
                                </span>
                                <InputForm
                                key = {singleSection}
                                label={singleSection==='Hobbies'? 'What do you like?' : ''}
                                type="text"
                                name={singleSection}
                                value={state[sections?.OTHER]?.details[singleSection]}
                                onChange={(e)=> dispatch({type:sections?.OTHER,otherKey:e.target.name,otherValue: e.target.value})}/>
                            </div>
                        )
                    })
                    }
            </div>
        )
    },

}

export default Sections