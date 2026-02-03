import React from "react";
import "../Layout/ButtonLayoutWrapper.css";

const ButtonLayoutWrapper = (props) =>{
    const {children,handleClick,disabled,...styleProps} = props;
    return(
        <button className="theme-button" onClick={handleClick} {...styleProps} disabled={disabled}>{children}</button>
    )
}

export default ButtonLayoutWrapper