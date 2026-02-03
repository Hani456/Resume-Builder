import React,{useState,useReducer} from "react";
import { Colors, Sections} from "../../constants/constants";
import "../Body/Body.css"
import Editor from "../Editor/Editor";
import ButtonLayoutWrapper from "../Layout/ButtonLayoutWrapper";
import Resume from "../Resume/Resume";

const Body = () =>{
    const initialState = {
        data :{}
    }
    const [saveState,setSaveState] = useState(initialState);
    const [coloredButton,setColoredButton] = useState(Colors?.COLOR_1);

    return (
        <div>
            <h4 className="text-center my-3">Resume Builder</h4>
            <div className="d-flex justify-content-between mb-3">
                <span className="d-flex gap-3">
                    {
                        Object.keys(Colors).map((color)=>{
                        return <button style={{backgroundColor:Colors[color],border: `1px solid ${Colors[color]}`}} key={color} className="colors" onClick={(e)=>{setColoredButton(Colors[color])}}></button>
                   })
                    }
                </span>
                <ButtonLayoutWrapper>Download</ButtonLayoutWrapper>
            </div>
            <Editor sections = {Sections}  saveState={saveState} setSaveState={setSaveState}/>
            <Resume saveState={saveState} coloredButton={coloredButton}/>
        </div>
    )
}

export default Body