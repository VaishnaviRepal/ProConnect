

interface ISearchBar {
    placeholderT : string;
}
export function SearchBar({placeholderT} : ISearchBar){
    return (
        <div>
            <input type = "text" placeholder = {placeholderT}/>
        </div>
    )
}