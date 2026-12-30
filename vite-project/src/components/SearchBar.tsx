

interface ISearchBar {
    placeholderT : string;
}
export function SearchBar({placeholderT} : ISearchBar){
    return (
        <div style = {{
            height : "32px", borderRadius : "4px", backgroundColor : "#EDF3F8", padding : "4px"}}>
            <input type = "text" placeholder = {placeholderT}/>
        </div>
    )
}