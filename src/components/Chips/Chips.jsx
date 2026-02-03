import React from "react";

const Chips = (props) =>{
    const {chipName} = props;
    return (
        <span className="d-inline-flex border rounded-pill px-3 mt-2 align-content-center">
            <span>{chipName}</span>
            <button className="border-0">X</button>
        </span>
    )
}

export default Chips