
import {SearchBar} from "./SearchBar";
import {TopBarElement} from "./TopBarElement";
import {TopBarElementWithDropDown} from "./TopBarElementWithDropDown";



{/* Includes all the topbar elements- logo, searchbar, tabs-home, jobs, msg, notif, usiness, prf*/}
export function TopBar(){
    return (
        <div style = {
            {
                display:"flex",
                justifyContent: "space-between",
                alignItems : "center",
                marginLeft : "80px",
                marginRight : "80px",
                padding : "4px"
            }
        }>
            {/* Main Left */}
           <div style = {{display : "flex" , padding : "4px", alignItems : "center" ,  gap : "8px"}}>
                <div>
                    <img height = {30} src = {"https://cdn-icons-png.flaticon.com/512/2496/2496097.png"} alt = "App Logo" />
                </div>
                
                <div>
                    <SearchBar placeholderT = {"Search"} />
                 {/* //Kept here in the same div ; as they are placed near and to the left on linkedin  */}
                </div>
                
            </div>

            {/* Main Right */}
            {/* //The next div containss the tabs(their)components) of topbar , which are placed to the right */}
            {/* Added flex: 1, justifyContent: "space-between", and marginLeft so the tabs sit near the center and Me/Business stay on the far right */}
            <div style = {{display : "flex", flex: 1, justifyContent: "space-between", marginLeft: "100px", padding : "4px", alignItems : "center"}}>
            
                <div style = {{display: "flex", gap:"20px", alignItems : "center", padding : "2px"}}>
                    <TopBarElement title = {"Home"} icon = {"https://img.magnific.com/premium-vector/3d-home-homepage-base-main-page-house-icon-emblem-symbol-sign-push-button-ui-website_659151-1808.jpg"} />
                    <TopBarElement title = {"My Network"} icon = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaV_thb0tV-NKTORW7UrW66Pg49xBxJENTH6ts4LKYA&s=10"} />
                    <TopBarElement title = {"Jobs"} icon = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgRo0Jbsju3ilcG6rR5_OCOQ-klE6pAh6zQMk19rUAGA&s=10"} />
                    <TopBarElement title = {"Messages"} icon = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa3S0tIPQiCLyO9t5WSHD0ZQKwonIB1gziJNpWCBRahw&s=10"} />
                    <TopBarElement title = {"Notifications"} icon = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOyNOozDVpYkDw95cG99JQSsCyNwY8nfMfEf6kDfJDkw&s=10"} />
                </div>

                <div style = {{display: "flex", gap:"20px", alignItems : "center", padding : "2px"}}>
                    <TopBarElementWithDropDown title = {"Me"} icon = {"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ1vtKKje5DC5pQwfjgEtIaSTMmGjW8LbZRB-aqj3zcQ&s=10"} />

                    <TopBarElementWithDropDown title = {"Business"} icon = {"https://www.shutterstock.com/image-vector/grid-icon-logo-isolated-sign-260nw-2185726773.jpg"} />
                </div>


                
            </div>
        </div>
    )
}