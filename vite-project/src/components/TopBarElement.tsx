
import React from "react";


interface ITopBarElement {
    title : string;
    icon : React.ReactNode;
    selected : boolean;
}

export function TopBarElement({ title, icon, selected }: ITopBarElement){
    return (
        <div style = {{color : selected ? "black" : "gray"}}>
            <div className = "topBarElement" style = {{ 
                padding : "4px", 
                margin:"4px", 
                minWidth : "75",
                borderBottom : selected ? "1.5px solid black" : "",
                cursor : "pointer"}}>
                <div>
                    {icon}
                </div>
                <div>
                    <span>{title}</span>
                </div>
            </div>
        </div>

        
    )
}