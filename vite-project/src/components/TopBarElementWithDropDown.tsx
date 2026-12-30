
import React from "react";

interface ITopBarElement {
    title : string;
    icon : React.ReactNode;
    selected : boolean;
}

export function TopBarElementWithDropDown({ title, icon, selected }: ITopBarElement){
    return (
        <div style = {{color : selected ? "black" : "gray"}}>
            <div style = {{ 
                padding : "4px", 
                margin:"4px", 
                minWidth : "75",
                borderBottom : selected ? "1.5px solid black" : "",
                cursor : "pointer"}}>
                <div>
                    {icon}
                    {/* arrow image (below)*/}
                    <img src = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK4v2KACu5qogrp6-RYccSu9wMaLsxziiblshA-V4MSA&s=10"} width = {8.5} />
                </div>
                
                <div>
                    <span>{title}</span>
                </div>
            </div>
        </div>
    )
}