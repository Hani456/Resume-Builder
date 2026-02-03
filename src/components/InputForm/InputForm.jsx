import React from "react";

const InputForm = (props) =>{
    const {label,...attributes} = props;
    return (
        <div className="d-flex flex-column" key={label}>
            {label && <label className="text-capitalize">{label}</label>}
            <input className="form-control" {...attributes}/>
        </div>
    )
}

export default InputForm;