
interface ITopBarElement {
    title : string;
    icon : string;
}

export function TopBarElement({ title, icon }: ITopBarElement){
    return (
        <div>
            <div>
                <img src={icon} alt={title + "Icon"} height = {30} />
            </div>
            <div>
                <span>{title}</span>
            </div>
        </div>
    )
}