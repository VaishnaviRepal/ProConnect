
interface ITopBarElement {
    title : string;
    icon : string;
}

export function TopBarElementWithDropDown({ title, icon }: ITopBarElement){
    return (
        <div>
            <div>
                <img src={icon} alt={title + "Icon"} height = {30} />
                <img src = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK4v2KACu5qogrp6-RYccSu9wMaLsxziiblshA-V4MSA&s=10"} width = {8.5} />
            </div>
            <div>
                <span>{title}</span>
            </div>
            

        </div>
    )
}